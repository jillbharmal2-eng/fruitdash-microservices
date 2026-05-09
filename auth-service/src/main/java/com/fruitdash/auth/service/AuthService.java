package com.fruitdash.auth.service;

import com.fruitdash.auth.dto.AuthDto.*;
import com.fruitdash.auth.entity.Role;
import com.fruitdash.auth.entity.User;
import com.fruitdash.auth.repository.UserRepository;
import com.fruitdash.auth.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

/**
 * Auth Service - Business Logic Layer
 *
 * Contains the actual logic for:
 * - Registering a new user
 * - Logging in a user
 */
@Service
@RequiredArgsConstructor  // Lombok: generates constructor with all final fields
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;  // BCrypt
    private final JwtUtil jwtUtil;

    /**
     * Register a new user
     *
     * Steps:
     * 1. Check if email already exists
     * 2. Hash the password
     * 3. Set role (default: USER)
     * 4. Save user to database
     * 5. Generate and return JWT token
     */
    public AuthResponse register(RegisterRequest request) {
        // Step 1: Check if email is taken
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered: " + request.getEmail());
        }

        // Step 3: Determine role (default to USER if not provided)
        Role role = Role.USER;
        if ("ADMIN".equalsIgnoreCase(request.getRole())) {
            role = Role.ADMIN;
        }

        // Step 2 & 4: Build user and save
        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))  // Hash password!
                .role(role)
                .build();

        userRepository.save(user);

        // Step 5: Generate JWT token
        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name());

        return new AuthResponse(token, user.getEmail(), user.getName(), user.getRole().name());
    }

    /**
     * Login an existing user
     *
     * Steps:
     * 1. Find user by email
     * 2. Check password matches (BCrypt compare)
     * 3. Generate and return JWT token
     */
    public AuthResponse login(LoginRequest request) {
        // Step 1: Find user
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found with email: " + request.getEmail()));

        // Step 2: Verify password
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        // Step 3: Generate JWT token
        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name());

        return new AuthResponse(token, user.getEmail(), user.getName(), user.getRole().name());
    }
}
