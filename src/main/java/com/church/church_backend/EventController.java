
package com.church.church_backend;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/events")
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class EventController {

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ParishRepository parishRepository;

    private final Path uploadDirectory =
        Paths.get("uploads", "events").toAbsolutePath().normalize();

    // ==========================================
    // GET CURRENT LOGGED-IN USER
    // ==========================================

    private AppUser getCurrentUser() {

        Authentication authentication =
            SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null ||
            !authentication.isAuthenticated() ||
            "anonymousUser".equals(authentication.getPrincipal())) {

            return null;
        }

        return userRepository
            .findByUsername(authentication.getName())
            .orElse(null);
    }

    // ==========================================
    // CHECK EVENT OWNERSHIP
    // ==========================================

    private boolean canManageEvent(AppUser user, Event event) {

        if (user == null || event == null) {
            return false;
        }

        // System Admin controls ALL events
        if ("ROLE_SYSTEM_ADMIN".equals(user.getRole())) {
            return true;
        }

        // Parish Admin controls only their own parish events
        if ("ROLE_ADMIN".equals(user.getRole())) {

            return "PARISH".equals(event.getScope())
                && user.getParishId() != null
                && user.getParishId().equals(event.getParishId());
        }

        return false;
    }

    // ==========================================
    // ASSIGN EVENT OWNERSHIP
    // ==========================================

    private String assignEventOwnership(
        Event event,
        Event submittedEvent,
        AppUser user
    ) {

        if (user == null) {
            return "User authentication failed.";
        }

        // SYSTEM ADMIN
        // Can create or assign events to any scope.
        if ("ROLE_SYSTEM_ADMIN".equals(user.getRole())) {

            String scope = submittedEvent.getScope();

            if (scope == null || scope.isBlank()) {
                scope = "ARCHDIOCESE";
            }

            scope = scope.trim().toUpperCase(Locale.ROOT);

            if ("ARCHDIOCESE".equals(scope)) {

                event.setScope("ARCHDIOCESE");
                event.setParishId(null);
                event.setParishName(null);

                return null;
            }

            if ("PARISH".equals(scope)) {

                Long parishId = submittedEvent.getParishId();

                if (parishId == null) {
                    return "Please select a parish for this event.";
                }

                Optional<Parish> parish =
                    parishRepository.findById(parishId);

                if (parish.isEmpty()) {
                    return "The selected parish could not be found.";
                }

                event.setScope("PARISH");
                event.setParishId(parish.get().getId());
                event.setParishName(parish.get().getName());

                return null;
            }

            return "Invalid event scope.";
        }

        // PARISH ADMIN
        // Their event always belongs to their assigned parish.
        if ("ROLE_ADMIN".equals(user.getRole())) {

            Long parishId = user.getParishId();

            if (parishId == null) {
                return "Your account has no assigned parish.";
            }

            Optional<Parish> parish =
                parishRepository.findById(parishId);

            if (parish.isEmpty()) {
                return "Your assigned parish could not be found.";
            }

            event.setScope("PARISH");
            event.setParishId(parish.get().getId());
            event.setParishName(parish.get().getName());

            return null;
        }

        return "You are not allowed to manage events.";
    }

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
    // PUBLIC: GET ARCHDIOCESE EVENTS
    // ==========================================

    @GetMapping("/archdiocese")
    public ResponseEntity<List<Event>> getArchdioceseEvents() {

        return ResponseEntity.ok(
            eventRepository.findByScopeOrderByEventDateAsc(
                "ARCHDIOCESE"
            )
        );
    }

    // ==========================================
    // PUBLIC: GET ALL PARISH EVENTS
    // ==========================================

    @GetMapping("/parishes")
    public ResponseEntity<List<Event>> getParishEvents() {

        return ResponseEntity.ok(
            eventRepository.findByScopeOrderByEventDateAsc(
                "PARISH"
            )
        );
    }

    // ==========================================
    // PUBLIC: GET EVENTS FOR ONE PARISH
    // ==========================================

    @GetMapping("/parish/{parishId}")
    public ResponseEntity<List<Event>> getEventsByParish(
        @PathVariable Long parishId
    ) {

        return ResponseEntity.ok(
            eventRepository.findByScopeAndParishIdOrderByEventDateAsc(
                "PARISH",
                parishId
            )
        );
    }

    // ==========================================
    // PUBLIC: GET EVENT BY ID
    // ==========================================

    @GetMapping("/{id}")
    public ResponseEntity<Event> getEventById(
        @PathVariable Long id
    ) {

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
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_SYSTEM_ADMIN')")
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

            return ResponseEntity.status(
                HttpStatus.INTERNAL_SERVER_ERROR
            ).body("Failed to upload event image.");
        }
    }

    // ==========================================
    // ADMIN: CREATE EVENT
    // ==========================================

    @PostMapping
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_SYSTEM_ADMIN')")
    public ResponseEntity<?> createEvent(
        @RequestBody Event event
    ) {

        if (event.getTitle() == null ||
            event.getTitle().isBlank() ||
            event.getEventDate() == null) {

            return ResponseEntity.badRequest()
                .body("Event title and event date are required.");
        }

        AppUser user = getCurrentUser();

        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body("User authentication failed.");
        }

        event.setId(null);
        event.setCreatedAt(LocalDateTime.now());

        String ownershipError =
            assignEventOwnership(event, event, user);

        if (ownershipError != null) {
            return ResponseEntity.badRequest()
                .body(ownershipError);
        }

        Event savedEvent = eventRepository.save(event);

        return ResponseEntity.status(HttpStatus.CREATED)
            .body(savedEvent);
    }

    // ==========================================
    // ADMIN: UPDATE EVENT
    // ==========================================

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_SYSTEM_ADMIN')")
    public ResponseEntity<?> updateEvent(
        @PathVariable Long id,
        @RequestBody Event updatedEvent
    ) {

        Optional<Event> existingEvent =
            eventRepository.findById(id);

        if (existingEvent.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        AppUser user = getCurrentUser();

        Event event = existingEvent.get();

        if (!canManageEvent(user, event)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                .body("You cannot manage this event.");
        }

        if (updatedEvent.getTitle() == null ||
            updatedEvent.getTitle().isBlank() ||
            updatedEvent.getEventDate() == null) {

            return ResponseEntity.badRequest()
                .body("Event title and event date are required.");
        }

        // Validate ownership changes before updating the event.
        String ownershipError =
            assignEventOwnership(event, updatedEvent, user);

        if (ownershipError != null) {
            return ResponseEntity.badRequest()
                .body(ownershipError);
        }

        event.setTitle(updatedEvent.getTitle());
        event.setDescription(updatedEvent.getDescription());
        event.setEventDate(updatedEvent.getEventDate());
        event.setLocation(updatedEvent.getLocation());
        event.setImageUrl(updatedEvent.getImageUrl());
        event.setCategory(updatedEvent.getCategory());

        return ResponseEntity.ok(
            eventRepository.save(event)
        );
    }

    // ==========================================
    // ADMIN: DELETE EVENT
    // ==========================================

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_SYSTEM_ADMIN')")
    public ResponseEntity<?> deleteEvent(
        @PathVariable Long id
    ) {

        Optional<Event> existingEvent =
            eventRepository.findById(id);

        if (existingEvent.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        AppUser user = getCurrentUser();

        if (!canManageEvent(user, existingEvent.get())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                .body("You cannot delete this event.");
        }

        eventRepository.delete(existingEvent.get());

        return ResponseEntity.noContent().build();
    }
}
