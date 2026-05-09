package com.fruitdash.order.feign;

import lombok.Data;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

/**
 * Inventory Feign Client
 *
 * OpenFeign lets us call inventory-service REST APIs as if they were
 * local Java method calls. No need to write HTTP boilerplate!
 *
 * "inventory-service" is the Eureka registered name of the service.
 * Feign + Eureka will automatically find the right host:port.
 */
@FeignClient(name = "inventory-service")
public interface InventoryClient {

    /**
     * Get a fruit by ID from inventory-service
     * Calls: GET http://inventory-service/inventory/{id}
     */
    @GetMapping("/inventory/{id}")
    FruitResponse getFruitById(
            @PathVariable Long id,
            @RequestHeader("Authorization") String authorizationHeader
    );

    /**
     * Deduct stock in inventory-service after an order is placed
     * Calls: PUT http://inventory-service/inventory/internal/deduct/{fruitId}
     */
    @PutMapping("/inventory/internal/deduct/{fruitId}")
    FruitResponse deductStock(
            @PathVariable Long fruitId,
            @RequestBody StockUpdateRequest request,
            @RequestHeader("Authorization") String authorizationHeader
    );

    // ─── Inner DTOs matching inventory-service responses ──────────────────────

    /**
     * Matches FruitDto.FruitResponse in inventory-service
     */
    @Data
    class FruitResponse {
        private Long id;
        private String name;
        private Double price;
        private Integer quantity;
        private String imageUrl;
    }

    /**
     * Matches FruitDto.StockUpdateRequest in inventory-service
     */
    @Data
    class StockUpdateRequest {
        private Integer quantityToDeduct;

        public StockUpdateRequest(Integer quantityToDeduct) {
            this.quantityToDeduct = quantityToDeduct;
        }
    }
}
