package com.fruitdash.order.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * Order Entity - represents the 'orders' table in fruitdash_orders database
 *
 * Note: We store customerId (email) and fruitId, not the actual User/Fruit objects.
 * Services are decoupled - order-service doesn't access auth or inventory databases.
 */
@Entity
@Table(name = "orders")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String customerId;    // Stores the user's email from JWT token

    @Column(nullable = false)
    private Long fruitId;         // References a fruit in inventory-service

    @Column(nullable = false)
    private String fruitName;     // Cached for display (avoids cross-service lookup)

    @Column(nullable = false)
    private Integer quantity;

    @Column(nullable = false)
    private Double totalPrice;    // quantity * price at time of order

    @Column(nullable = false)
    private LocalDateTime orderDate;
}
