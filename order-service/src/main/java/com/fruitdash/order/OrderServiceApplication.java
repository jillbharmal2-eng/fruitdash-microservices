package com.fruitdash.order;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;

/**
 * Order Service
 *
 * Handles placing and viewing orders.
 * Communicates with inventory-service using OpenFeign to:
 *   1. Check available stock
 *   2. Deduct stock after an order is placed
 *
 * Runs on port 8083
 */
@SpringBootApplication
@EnableDiscoveryClient
@EnableFeignClients  // Enables OpenFeign clients in this application
public class OrderServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(OrderServiceApplication.class, args);
    }
}
