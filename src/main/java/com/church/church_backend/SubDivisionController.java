package com.church.church_backend;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/groups")
public class SubDivisionController {

    private final SubDivisionService subDivisionService;
    private final UserRepository userRepository;

    public SubDivisionController(SubDivisionService subDivisionService, UserRepository userRepository) {
        this.subDivisionService = subDivisionService;
        this.userRepository = userRepository;
    }

    @PostMapping("/create")
    public ResponseEntity<?> createSubDivision(@RequestParam String name, Authentication authentication) {
        try {
            if (authentication == null || !authentication.isAuthenticated()) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Authentication required.");
            }

            AppUser admin = userRepository.findByUsername(authentication.getName()).orElse(null);
            if (admin == null) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Authenticated user not found.");
            }

            SubDivision newGroup = subDivisionService.createGroup(name, admin);
            return new ResponseEntity<>(newGroup, HttpStatus.CREATED);
        } catch (IllegalStateException | IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }
}