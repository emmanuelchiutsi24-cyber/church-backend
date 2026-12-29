package com.church.church_backend;

import java.net.MalformedURLException;
import java.nio.file.Path;
import java.util.List;

import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.MediaTypeFactory;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/gallery")
public class GalleryController {

    private final GalleryService galleryService;
    private final GalleryRepository galleryRepository;
    private final UserRepository userRepository;
    private final ParishRepository parishRepository;

    public GalleryController(GalleryService galleryService,
                            GalleryRepository galleryRepository,
                            UserRepository userRepository,
                            ParishRepository parishRepository) {
        this.galleryService = galleryService;
        this.galleryRepository = galleryRepository;
        this.userRepository = userRepository;
        this.parishRepository = parishRepository;
    }

    // Public global gallery, or parish gallery when parishId is supplied.
    @GetMapping
    public ResponseEntity<List<GalleryImage>> getAllImages(
            @RequestParam(value = "parishId", required = false) Long parishId) {
        if (parishId != null) {
            return ResponseEntity.ok(galleryService.getParishImages(parishId));
        }
        return ResponseEntity.ok(galleryService.getAllImages());
    }

    // Authenticated admin management view.
    @GetMapping("/manage")
    public ResponseEntity<?> manage(Authentication authentication) {
        AppUser user = currentUser(authentication);
        if (user == null) return ResponseEntity.status(401).body("Authentication required.");

        if ("ROLE_SYSTEM_ADMIN".equals(user.getRole())) {
            return ResponseEntity.ok(galleryRepository.findAll());
        }
        if (user.getParishId() == null) {
            return ResponseEntity.ok(List.of());
        }
        return ResponseEntity.ok(galleryService.getParishImages(user.getParishId()));
    }

    // Public / Members: Serve image bytes directly
    @GetMapping("/files/{fileName:.+}")
    public ResponseEntity<Resource> getFile(@PathVariable String fileName) {
        try {
            Path filePath = galleryService.getFilePath(fileName);
            Resource resource = new UrlResource(filePath.toUri());

            if (resource.exists() || resource.isReadable()) {
                return ResponseEntity.ok()
                    .contentType(MediaTypeFactory.getMediaType(resource)
                        .orElse(MediaType.APPLICATION_OCTET_STREAM))
                        .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + resource.getFilename() + "\"")
                        .body(resource);
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (MalformedURLException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // Admins only: Upload an image for their parish, or global as system admin.
    @PostMapping("/upload")
    public ResponseEntity<?> uploadImage(
            @RequestParam("title") String title,
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "parishId", required = false) Long requestedParishId,
            Authentication authentication) {
        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body("File cannot be empty!");
        }

        AppUser user = currentUser(authentication);
        if (user == null) return ResponseEntity.status(401).body("Authentication required.");

        String scope;
        Long parishId = null;
        String parishName = null;

        if ("ROLE_SYSTEM_ADMIN".equals(user.getRole())) {
            scope = "ARCHDIOCESE";
            if (requestedParishId != null) {
                scope = "PARISH";
                parishId = requestedParishId;
                parishName = parishRepository.findById(requestedParishId)
                        .map(Parish::getName).orElse(null);
            }
        } else {
            parishId = user.getParishId();
            if (parishId == null) {
                return ResponseEntity.badRequest().body("This administrator is not assigned to a parish.");
            }
            scope = "PARISH";
            parishName = parishRepository.findById(parishId).map(Parish::getName).orElse(null);
        }

        GalleryImage savedImage = galleryService.uploadImage(
                title, file, scope, parishId, parishName, user.getUsername());
        return ResponseEntity.ok(savedImage);
    }

    // Admins may delete only images in their own parish; system admins may delete any image.
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteImage(@PathVariable Long id, Authentication authentication) {
        AppUser user = currentUser(authentication);
        if (user == null) return ResponseEntity.status(401).body("Authentication required.");

        GalleryImage image = galleryRepository.findById(id).orElse(null);
        if (image == null) return ResponseEntity.status(404).body("Image not found.");

        if (!"ROLE_SYSTEM_ADMIN".equals(user.getRole())
                && (image.getParishId() == null || !image.getParishId().equals(user.getParishId()))) {
            return ResponseEntity.status(403).body("You cannot delete another parish's gallery image.");
        }

        galleryService.deleteImage(id);
        return ResponseEntity.ok("Image deleted successfully.");
    }

    private AppUser currentUser(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) return null;
        return userRepository.findByUsername(authentication.getName()).orElse(null);
    }
}