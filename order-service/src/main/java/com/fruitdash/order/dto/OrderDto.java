package com.fruitdash.order.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;

/**
 * Data Transfer Objects for Order Service
 */
public class OrderDto {

    /**
     * Request body to place a new order
     */
    @Data
    public static class OrderRequest {

        @NotNull(message = "Fruit ID is required")
        private Long fruitId;

        @NotNull(message = "Quantity is required")
        @Min(value = 1, message = "Quantity must be at least 1")
        private Integer quantity;
    }

    /**
     * Response body containing order details
     */
    @Data
    public static class OrderResponse {
        private Long id;
        private String customerId;
        private Long fruitId;
        private String fruitName;
        private Integer quantity;
        private Double totalPrice;
        private LocalDateTime orderDate;

        public OrderResponse(Long id, String customerId, Long fruitId, String fruitName,
                             Integer quantity, Double totalPrice, LocalDateTime orderDate) {
            this.id = id;
            this.customerId = customerId;
            this.fruitId = fruitId;
            this.fruitName = fruitName;
            this.quantity = quantity;
            this.totalPrice = totalPrice;
            this.orderDate = orderDate;
        }
    }
}
