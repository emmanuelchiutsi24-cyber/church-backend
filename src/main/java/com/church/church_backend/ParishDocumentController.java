package com.church.church_backend;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;

import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/documents")
public class ParishDocumentController {

    private static final long MAX_DOCUMENT_SIZE = 20L * 1024 * 1024;
    private static final Set<String> ALLOWED_EXTENSIONS = Set.of("pdf", "doc", "docx");

    private final ParishDocumentRepository documentRepository;
    private final UserRepository userRepository;
    private final ParishRepository parishRepository;
    private final Path documentDirectory = Paths.get("uploads", "documents").toAbsolutePath().normalize();

    public ParishDocumentController(ParishDocumentRepository documentRepository,
                                    UserRepository userRepository,
                                    ParishRepository parishRepository) {
        this.documentRepository = documentRepository;
        this.userRepository = userRepository;
        this.parishRepository = parishRepository;
        try {
            Files.createDirectories(documentDirectory);
        } catch (IOException ex) {
            throw new IllegalStateException("Could not create document storage directory.", ex);
        }
    }

    /** Public parish archive: documents belonging to the requested parish only. */
    @GetMapping("/parish/{parishId}")
    public ResponseEntity<List<ParishDocument>> getParishDocuments(@PathVariable Long parishId) {
        if (!parishRepository.existsById(parishId)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Parish not found.");
        }
        return ResponseEntity.ok(documentRepository.findByParishIdOrderByPublishedAtDesc(parishId));
    }

    /** Parish admin document list: derives the parish from the signed-in user. */
    @GetMapping("/mine")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<List<ParishDocument>> getMyParishDocuments() {
        Parish parish = getAssignedParish();
        return ResponseEntity.ok(documentRepository.findByParishIdOrderByPublishedAtDesc(parish.getId()));
    }

    /** Upload document; parish ownership is always taken from the authenticated admin. */
    @PostMapping("/upload")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<?> uploadDocument(
            @RequestParam("title") String title,
            @RequestParam("category") String category,
            @RequestParam(value = "description", required = false, defaultValue = "") String description,
            @RequestParam("file") MultipartFile file) {

        if (title == null || title.isBlank()) {
            return ResponseEntity.badRequest().body("Document title is required.");
        }
        if (category == null || category.isBlank()) {
            return ResponseEntity.badRequest().body("Document category is required.");
        }
        if (file == null || file.isEmpty()) {
            return ResponseEntity.badRequest().body("Please select a document to upload.");
        }
        if (file.getSize() > MAX_DOCUMENT_SIZE) {
            return ResponseEntity.badRequest().body("Document must be 20 MB or smaller.");
        }

        String originalName = Paths.get(file.getOriginalFilename() == null ? "document" : file.getOriginalFilename())
                .getFileName().toString();
        int extensionIndex = originalName.lastIndexOf('.');
        if (extensionIndex < 0 || extensionIndex == originalName.length() - 1) {
            return ResponseEntity.badRequest().body("Only PDF, DOC, and DOCX documents are allowed.");
        }

        String extension = originalName.substring(extensionIndex + 1).toLowerCase(Locale.ROOT);
        if (!ALLOWED_EXTENSIONS.contains(extension)) {
            return ResponseEntity.badRequest().body("Only PDF, DOC, and DOCX documents are allowed.");
        }

        Parish parish = getAssignedParish();
        String storedName = UUID.randomUUID() + "." + extension;
        Path target = documentDirectory.resolve(storedName).normalize();
        if (!target.startsWith(documentDirectory)) {
            return ResponseEntity.badRequest().body("Invalid document file name.");
        }

        try {
            Files.copy(file.getInputStream(), target);

            ParishDocument document = new ParishDocument();
            document.setTitle(title.trim());
            document.setCategory(category.trim());
            document.setDescription(description.trim());
            document.setDocumentName(originalName);
            document.setDocumentUrl("/api/documents/files/" + storedName);
            document.setFileType(extension);
            document.setParishId(parish.getId());
            document.setParishName(parish.getName());

            return ResponseEntity.status(HttpStatus.CREATED).body(documentRepository.save(document));
        } catch (IOException ex) {
            try {
                Files.deleteIfExists(target);
            } catch (IOException cleanupError) {
                ex.addSuppressed(cleanupError);
            }
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Document upload failed while saving the file.");
        }
    }

    /** Publicly downloadable attachment referenced by a parish archive entry. */
    @GetMapping("/files/{fileName:.+}")
    public ResponseEntity<Resource> getDocumentFile(@PathVariable String fileName) {
        ParishDocument document = documentRepository.findByDocumentUrl("/api/documents/files/" + fileName)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Document not found."));
        Path filePath = documentDirectory.resolve(fileName).normalize();
        if (!filePath.startsWith(documentDirectory)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid document path.");
        }

        try {
            Resource resource = new UrlResource(filePath.toUri());
            if (!resource.exists() || !resource.isReadable()) {
                return ResponseEntity.notFound().build();
            }
            MediaType contentType = "pdf".equalsIgnoreCase(document.getFileType())
                    ? MediaType.APPLICATION_PDF
                    : MediaType.APPLICATION_OCTET_STREAM;
            return ResponseEntity.ok()
                    .contentType(contentType)
                        .header(HttpHeaders.CONTENT_DISPOSITION, ContentDisposition.attachment()
                            .filename(document.getDocumentName(), StandardCharsets.UTF_8).build().toString())
                    .body(resource);
        } catch (IOException ex) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Could not read document file.", ex);
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<?> deleteDocument(@PathVariable Long id) {
        ParishDocument document = documentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Document not found."));
        Parish parish = getAssignedParish();
        if (!parish.getId().equals(document.getParishId())) {
            throw new AccessDeniedException("You can only delete documents belonging to your parish.");
        }

        Path filePath = documentDirectory.resolve(Paths.get(document.getDocumentUrl()).getFileName()).normalize();
        try {
            Files.deleteIfExists(filePath);
        } catch (IOException ex) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Could not remove document file.", ex);
        }
        documentRepository.delete(document);
        return ResponseEntity.ok("Document deleted successfully.");
    }

    private Parish getAssignedParish() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated()
                || "anonymousUser".equals(authentication.getPrincipal())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Authentication required.");
        }

        AppUser user = userRepository.findByUsername(authentication.getName())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not found."));
        if (user.getParishId() == null) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Your account has no assigned parish.");
        }

        return parishRepository.findById(user.getParishId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.FORBIDDEN,
                        "Your assigned parish could not be found."));
    }
}