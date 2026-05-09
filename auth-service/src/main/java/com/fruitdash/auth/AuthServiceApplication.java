package com.fruitdash.auth;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

/**
 * Auth Service
 *
 * Handles:
 *  - User registration (POST /auth/register)
 *  - User login (POST /auth/login)
 *  - JWT token generation
 *
 * Runs on port 8081
 */
@SpringBootApplication
@EnableDiscoveryClient  // Register this service with Eureka
public class AuthServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(AuthServiceApplication.class, args);
    }
}
