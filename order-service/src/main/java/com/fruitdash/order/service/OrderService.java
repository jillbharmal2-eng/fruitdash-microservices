package com.fruitdash.order.service;

import com.fruitdash.order.dto.OrderDto.*;
import com.fruitdash.order.entity.Order;
import com.fruitdash.order.feign.InventoryClient;
import com.fruitdash.order.feign.InventoryClient.FruitResponse;
import com.fruitdash.order.feign.InventoryClient.StockUpdateRequest;
import com.fruitdash.order.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Order Service - Business Logic
 *
 * Order Flow:
 * 1. User places order (fruitId + quantity)
 * 2. We call inventory-service to get fruit details (price, available stock)
 * 3. If stock is sufficient, we call inventory-service to deduct stock
 * 4. We save the order in our own database
 * 5. Return the saved order
 *
 * Cross-service communication uses OpenFeign (InventoryClient).
 */
@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final InventoryClient inventoryClient;  // OpenFeign client

    /**
     * Place a new order
     *
     * @param request   contains fruitId and quantity
     * @param email     the logged-in user's email (from JWT)
     * @param authHeader the "Bearer <token>" header (forwarded to inventory-service)
     */
    @Transactional
    public OrderResponse placeOrder(OrderRequest request, String email, String authHeader) {

        // Step 1: Get fruit details from inventory-service via Feign
        // This is a real HTTP call to inventory-service, but looks like a method call!
        FruitResponse fruit = inventoryClient.getFruitById(request.getFruitId(), authHeader);

        // Step 2: Check if enough stock is available
        if (fruit.getQuantity() < request.getQuantity()) {
            throw new RuntimeException(
                "Insufficient stock. Available: " + fruit.getQuantity() +
                ", Requested: " + request.getQuantity()
            );
        }

        // Step 3: Deduct stock in inventory-service via Feign
        inventoryClient.deductStock(
            request.getFruitId(),
            new StockUpdateRequest(request.getQuantity()),
            authHeader
        );

        // Step 4: Calculate total price and save order
        double totalPrice = fruit.getPrice() * request.getQuantity();

        Order order = Order.builder()
                .customerId(email)
                .fruitId(request.getFruitId())
                .fruitName(fruit.getName())   // Cache the name for display
                .quantity(request.getQuantity())
                .totalPrice(totalPrice)
                .orderDate(LocalDateTime.now())
                .build();

        Order saved = orderRepository.save(order);
        return toResponse(saved);
    }

    /**
     * Get the current user's orders
     * USERs can only see their own orders
     */
    public List<OrderResponse> getMyOrders(String email) {
        return orderRepository.findByCustomerId(email)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Get all orders
     * Only ADMIN can call this
     */
    public List<OrderResponse> getAllOrders() {
        return orderRepository.findAll()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Convert Order entity to OrderResponse DTO
     */
    private OrderResponse toResponse(Order order) {
        return new OrderResponse(
                order.getId(),
                order.getCustomerId(),
                order.getFruitId(),
                order.getFruitName(),
                order.getQuantity(),
                order.getTotalPrice(),
                order.getOrderDate()
        );
    }
}
