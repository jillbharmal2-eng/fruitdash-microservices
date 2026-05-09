package com.fruitdash.auth.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.security.Key;
import java.util.Date;

/**
 * JWT Utility
 *
 * Handles everything related to JWT tokens:
 *  - Generate a token from user details
 *  - Extract email from a token
 *  - Validate a token
 *
 * JWT Structure:
 *   header.payload.signature
 *
 * Example token:
 *   eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1c2VyQGVtYWlsLmNvbSIsInJvbGUiOiJVU0VSIn0.xxx
 */
@Component
public class JwtUtil {

    // Injected from application.properties
    @Value("${jwt.secret}")
    private String secret;

    @Value("${jwt.expiration}")
    private long expiration;  // In milliseconds (default: 86400000 = 24 hours)

    /**
     * Get the signing key from the secret string
     */
    private Key getSigningKey() {
        return Keys.hmacShaKeyFor(secret.getBytes());
    }

    /**
     * Generate a JWT token for a user
     *
     * @param email the user's email (used as the "subject")
     * @param role  the user's role (ADMIN or USER)
     * @return the JWT token string
     */
    public String generateToken(String email, String role) {
        return Jwts.builder()
                .setSubject(email)                              // Subject = email
                .claim("role", role)                            // Custom claim: role
                .setIssuedAt(new Date())                        // Token creation time
                .setExpiration(new Date(System.currentTimeMillis() + expiration))  // Expiry
                .signWith(getSigningKey(), SignatureAlgorithm.HS256)  // Sign with our secret
                .compact();
    }

    /**
     * Extract the email (subject) from a token
     */
    public String extractEmail(String token) {
        return getClaims(token).getSubject();
    }

    /**
     * Extract the role from a token
     */
    public String extractRole(String token) {
        return getClaims(token).get("role", String.class);
    }

    /**
     * Check if a token is valid (not expired, signature matches)
     */
    public boolean isTokenValid(String token) {
        try {
            getClaims(token);  // This throws if token is invalid or expired
            return true;
        } catch (JwtException | IllegalArgumentException e) {
            return false;
        }
    }

    /**
     * Parse and return all claims from the token
     */
    private Claims getClaims(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(getSigningKey())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }
}
