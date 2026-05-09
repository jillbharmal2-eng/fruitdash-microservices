package com.fruitdash.auth.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

/**
 * Security Configuration for Auth Service
 *
 * The auth service only handles registration and login.
 * These endpoints should be PUBLIC (no authentication required).
 * All other routes are blocked.
 */
@Configuration
@EnableWebSecurity
public class SecurityConfig {

    /**
     * Define security rules for HTTP requests
     */
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            // Disable CSRF (not needed for REST APIs)
            .csrf(AbstractHttpConfigurer::disable)
            // Allow CORS
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            // Define which endpoints are public
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/auth/**").permitAll()  // Auth endpoints are public
                .anyRequest().authenticated()              // Everything else requires auth
            );

        return http.build();
    }

    /**
     * BCrypt password encoder
     * Used to hash passwords before storing them in the database
     */
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    /**
     * CORS configuration - allows requests from the React frontend
     */
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of("http://localhost:5173"));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("*"));
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }
}
