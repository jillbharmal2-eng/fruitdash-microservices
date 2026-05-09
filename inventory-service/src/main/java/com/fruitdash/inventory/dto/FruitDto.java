package com.fruitdash.inventory.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

/**
 * Data Transfer Objects for Inventory Service
 */
public class FruitDto {

    /**
     * Request body for creating or updating a fruit
     */
    @Data
    public static class FruitRequest {

        @NotBlank(message = "Fruit name is required")
        private String name;

        @NotNull(message = "Price is required")
        @Min(value = 0, message = "Price cannot be negative")
        private Double price;

        @NotNull(message = "Quantity is required")
        @Min(value = 0, message = "Quantity cannot be negative")
        private Integer quantity;

        private String imageUrl;  // Optional
    }

    /**
     * Response body containing fruit details
     */
    @Data
    public static class FruitResponse {
        private Long id;
        private String name;
        private Double price;
        private Integer quantity;
        private String imageUrl;

        public FruitResponse(Long id, String name, Double price, Integer quantity, String imageUrl) {
            this.id = id;
            this.name = name;
            this.price = price;
            this.quantity = quantity;
            this.imageUrl = imageUrl;
        }
    }

    /**
     * Used by order-service to deduct stock
     */
    @Data
    public static class StockUpdateRequest {
        private Integer quantityToDeduct;
    }
}
