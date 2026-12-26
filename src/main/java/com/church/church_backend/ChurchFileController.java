package com.church.church_backend;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.security.Principal;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/files")
public class ChurchFileController {

    private final FileStorageService fileStorageService;
    private final ChurchFileRepository churchFileRepository;
    private final SubDivisionRepository subDivisionRepository;

    public ChurchFileController(FileStorageService fileStorageService,
                                ChurchFileRepository churchFileRepository,
                                SubDivisionRepository subDivisionRepository) {
        this.fileStorageService = fileStorageService;
        this.churchFileRepository = churchFileRepository;
        this.subDivisionRepository = subDivisionRepository;
    }

    @PostMapping("/upload")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_SYSTEM_ADMIN')")
    public ResponseEntity<?> uploadFile(
            @RequestParam("file") MultipartFile file,
            @RequestParam("category") String category,
            @RequestParam("subDivisionId") Long subDivisionId,
            Principal principal) {

        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body("Please select a file to upload.");
        }

        SubDivision subDivision = subDivisionRepository.findById(subDivisionId).orElse(null);
        if (subDivision == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Subdivision not found.");
        }

        boolean isSystemAdmin = org.springframework.security.core.context.SecurityContextHolder
                .getContext().getAuthentication().getAuthorities().stream()
                .anyMatch(authority -> "ROLE_SYSTEM_ADMIN".equals(authority.getAuthority()));

        if (!isSystemAdmin && (subDivision.getAdmin() == null
                || !subDivision.getAdmin().getUsername().equals(principal.getName()))) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("Access Denied: You do not manage this subdivision.");
        }

        if (!isAllowedCategory(category)) {
            return ResponseEntity.badRequest().body("Unsupported file category.");
        }

        try {
            String originalFileName = file.getOriginalFilename();
            String safeName = originalFileName == null
                    ? "unnamed"
                    : java.nio.file.Paths.get(originalFileName).getFileName().toString();
            String uniqueFileName = System.currentTimeMillis() + "_" + safeName;

            Path targetLocation = fileStorageService.getFileStorageLocation().resolve(uniqueFileName).normalize();
            if (!targetLocation.startsWith(fileStorageService.getFileStorageLocation())) {
                return ResponseEntity.badRequest().body("Invalid file name.");
            }

            Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);

            ChurchFile churchFile = new ChurchFile(
                    uniqueFileName,
                    file.getContentType(),
                    "/uploads/" + uniqueFileName,
                    category,
                    LocalDateTime.now()
            );

            return ResponseEntity.ok(churchFileRepository.save(churchFile));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("File upload failed.");
        }
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<?> getFilesByCategory(@PathVariable String category) {
        if ("SecurityLog".equalsIgnoreCase(category)) {
            var authentication = org.springframework.security.core.context.SecurityContextHolder
                    .getContext().getAuthentication();
            boolean isSystemAdmin = authentication != null && authentication.getAuthorities().stream()
                    .anyMatch(authority -> "ROLE_SYSTEM_ADMIN".equals(authority.getAuthority()));
            if (!isSystemAdmin) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body("Access Denied: Sensitive system logs are restricted to System Administrators.");
            }
        }

        List<ChurchFile> files = churchFileRepository.findByCategoryIgnoreCase(category);
        return ResponseEntity.ok(files);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_SYSTEM_ADMIN')")
    public ResponseEntity<?> deleteFile(@PathVariable Long id, Principal principal) {
        boolean isDeleted = fileStorageService.deleteFile(id);
        if (isDeleted) {
            return ResponseEntity.ok("File removed completely.");
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("File not found.");
    }

    private boolean isAllowedCategory(String category) {
        if (category == null) {
            return false;
        }
        return List.of("Announcement", "Bulletin", "Sermon", "Document", "Image")
                .stream().anyMatch(value -> value.equalsIgnoreCase(category.trim()));
    }
}