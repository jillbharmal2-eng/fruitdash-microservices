package com.fruitdash.order.controller;

import com.fruitdash.order.dto.OrderDto.*;
import com.fruitdash.order.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Order Controller - REST API Endpoints
 *
 * POST /orders       → Place a new order (any authenticated user)
 * GET  /orders/my    → Get my orders (any authenticated user)
 * GET  /orders/all   → Get all orders (ADMIN only)
 */
@RestController
@RequestMapping("/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    /**
     * Place a new order
     *
     * The currently logged-in user's email is extracted from the JWT via Authentication.
     * The Authorization header is forwarded to inventory-service via Feign.
     *
     * Request body:
     * {
     *   "fruitId": 1,
     *   "quantity": 3
     * }
     */
    @PostMapping
    public ResponseEntity<OrderResponse> placeOrder(
            @Valid @RequestBody OrderRequest request,
            Authentication authentication,   // Spring injects this from JWT filter
            @RequestHeader("Authorization") String authHeader) {

        // Authentication.getName() returns the email we set in JwtAuthFilter
        String email = authentication.getName();

        OrderResponse response = orderService.placeOrder(request, email, authHeader);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    /**
     * Get current user's orders
     * Email is extracted from the JWT token automatically
     */
    @GetMapping("/my")
    public ResponseEntity<List<OrderResponse>> getMyOrders(Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(orderService.getMyOrders(email));
    }

    /**
     * Get ALL orders - ADMIN only
     * Enforced by SecurityConfig
     */
    @GetMapping("/all")
    public ResponseEntity<List<OrderResponse>> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }
}
