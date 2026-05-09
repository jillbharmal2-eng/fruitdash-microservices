package com.fruitdash.gateway;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * API Gateway
 *
 * All frontend requests go through this single entry point (port 8080).
 * The gateway then routes each request to the correct microservice.
 *
 * Routes:
 *   /auth/**       → auth-service (port 8081)
 *   /inventory/**  → inventory-service (port 8082)
 *   /orders/**     → order-service (port 8083)
 */
@SpringBootApplication
public class ApiGatewayApplication {

    public static void main(String[] args) {
        SpringApplication.run(ApiGatewayApplication.class, args);
    }
}
