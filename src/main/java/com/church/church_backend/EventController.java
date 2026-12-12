
package com.church.church_backend;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/events")
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class EventController {

    @Autowired
    private EventRepository eventRepository;

    private final Path uploadDirectory =
        Paths.get("uploads", "events").toAbsolutePath().normalize();

    // ==========================================
    // PUBLIC: GET ALL EVENTS
    // ==========================================

    @GetMapping
    public ResponseEntity<List<Event>> getAllEvents() {

        return ResponseEntity.ok(
            eventRepository.findAllByOrderByEventDateAsc()
        );
    }

    // ==========================================
    // PUBLIC: GET UPCOMING EVENTS
    // ==========================================

    @GetMapping("/upcoming")
    public ResponseEntity<List<Event>> getUpcomingEvents() {

        return ResponseEntity.ok(
            eventRepository
                .findByEventDateGreaterThanEqualOrderByEventDateAsc(
                    LocalDateTime.now()
                )
        );
    }

    // ==========================================
    // PUBLIC: GET EVENT BY ID
    // ==========================================

    @GetMapping("/{id}")
    public ResponseEntity<Event> getEventById(@PathVariable Long id) {

        Optional<Event> event = eventRepository.findById(id);

        return event.map(ResponseEntity::ok)
            .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // ==========================================
    // ADMIN: UPLOAD EVENT IMAGE
    // ==========================================

    @PostMapping(
        value = "/upload-image",
        consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ADMIN', 'ROLE_SYSTEM_ADMIN', 'SYSTEM_ADMIN')")
    public ResponseEntity<?> uploadEventImage(
        @RequestParam("file") MultipartFile file
    ) {

        try {

            if (file == null || file.isEmpty()) {
                return ResponseEntity.badRequest()
                    .body("Please select an image.");
            }

            if (file.getSize() > 5 * 1024 * 1024) {
                return ResponseEntity.badRequest()
                    .body("Image must not exceed 5MB.");
            }

            String contentType = file.getContentType();

            if (contentType == null ||
                !contentType.toLowerCase().startsWith("image/")) {

                return ResponseEntity.badRequest()
                    .body("Only image files are allowed.");
            }

            String originalName = file.getOriginalFilename();

            if (originalName == null || originalName.isBlank()) {
                return ResponseEntity.badRequest()
                    .body("Invalid image filename.");
            }

            String extension = "";

            int dotIndex = originalName.lastIndexOf(".");

            if (dotIndex >= 0) {
                extension = originalName.substring(dotIndex)
                    .toLowerCase();
            }

            if (!List.of(".jpg", ".jpeg", ".png", ".webp")
                .contains(extension)) {

                return ResponseEntity.badRequest()
                    .body("Allowed formats: JPG, JPEG, PNG and WEBP.");
            }

            Files.createDirectories(uploadDirectory);

            String filename = UUID.randomUUID() + extension;

            Path destination = uploadDirectory
                .resolve(filename)
                .normalize();

            if (!destination.startsWith(uploadDirectory)) {
                return ResponseEntity.badRequest().build();
            }

            file.transferTo(destination);

            String imageUrl = "/uploads/events/" + filename;

            return ResponseEntity.ok(
                Map.of("imageUrl", imageUrl)
            );

        } catch (IOException e) {

            e.printStackTrace();

            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body("Failed to upload event image.");
        }
    }

    // ==========================================
    // ADMIN: CREATE EVENT
    // ==========================================

    @PostMapping
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ADMIN', 'ROLE_SYSTEM_ADMIN', 'SYSTEM_ADMIN')")
    public ResponseEntity<?> createEvent(@RequestBody Event event) {

        if (event.getTitle() == null ||
            event.getTitle().isBlank() ||
            event.getEventDate() == null) {

            return ResponseEntity.badRequest()
                .body("Event title and event date are required.");
        }

        event.setId(null);
        event.setCreatedAt(LocalDateTime.now());

        Event savedEvent = eventRepository.save(event);

        return ResponseEntity.status(HttpStatus.CREATED)
            .body(savedEvent);
    }

    // ==========================================
    // ADMIN: UPDATE EVENT
    // ==========================================

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ADMIN', 'ROLE_SYSTEM_ADMIN', 'SYSTEM_ADMIN')")
    public ResponseEntity<?> updateEvent(
        @PathVariable Long id,
        @RequestBody Event updatedEvent
    ) {

        Optional<Event> existingEvent =
            eventRepository.findById(id);

        if (existingEvent.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        if (updatedEvent.getTitle() == null ||
            updatedEvent.getTitle().isBlank() ||
            updatedEvent.getEventDate() == null) {

            return ResponseEntity.badRequest()
                .body("Event title and event date are required.");
        }

        Event event = existingEvent.get();

        event.setTitle(updatedEvent.getTitle());
        event.setDescription(updatedEvent.getDescription());
        event.setEventDate(updatedEvent.getEventDate());
        event.setLocation(updatedEvent.getLocation());
        event.setImageUrl(updatedEvent.getImageUrl());
        event.setCategory(updatedEvent.getCategory());

        return ResponseEntity.ok(eventRepository.save(event));
    }

    // ==========================================
    // ADMIN: DELETE EVENT
    // ==========================================

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ADMIN', 'ROLE_SYSTEM_ADMIN', 'SYSTEM_ADMIN')")
    public ResponseEntity<Void> deleteEvent(@PathVariable Long id) {

        if (!eventRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        eventRepository.deleteById(id);

        return ResponseEntity.noContent().build();
    }
}
