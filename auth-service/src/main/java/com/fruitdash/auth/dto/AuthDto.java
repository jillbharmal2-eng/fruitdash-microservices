package com.fruitdash.auth.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

/**
 * Data Transfer Objects (DTOs)
 *
 * DTOs are simple classes used to transfer data between layers.
 * We never expose the User entity directly to the API.
 */
public class AuthDto {

    // ─── Request DTOs ────────────────────────────────────────────

    /**
     * Registration request body
     * POST /auth/register
     */
    @Data
    public static class RegisterRequest {

        @NotBlank(message = "Name is required")
        private String name;

        @NotBlank(message = "Email is required")
        @Email(message = "Email must be valid")
        private String email;

        @NotBlank(message = "Password is required")
        @Size(min = 6, message = "Password must be at least 6 characters")
        private String password;

        // Optional: if not provided, defaults to USER role
        private String role;
    }

    /**
     * Login request body
     * POST /auth/login
     */
    @Data
    public static class LoginRequest {

        @NotBlank(message = "Email is required")
        @Email(message = "Email must be valid")
        private String email;

        @NotBlank(message = "Password is required")
        private String password;
    }

    // ─── Response DTOs ───────────────────────────────────────────

    /**
     * Response after successful login or register
     * Contains the JWT token and user info
     */
    @Data
    public static class AuthResponse {
        private String token;
        private String email;
        private String name;
        private String role;

        public AuthResponse(String token, String email, String name, String role) {
            this.token = token;
            this.email = email;
            this.name = name;
            this.role = role;
        }
    }

    /**
     * Generic message response
     */
    @Data
    public static class MessageResponse {
        private String message;

        public MessageResponse(String message) {
            this.message = message;
        }
    }
}
