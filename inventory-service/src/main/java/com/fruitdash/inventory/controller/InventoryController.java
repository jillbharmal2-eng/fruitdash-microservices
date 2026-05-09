package com.fruitdash.inventory.controller;

import com.fruitdash.inventory.dto.FruitDto.*;
import com.fruitdash.inventory.service.InventoryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Inventory Controller - REST API Endpoints
 *
 * GET    /inventory          → Get all fruits (ADMIN + USER)
 * GET    /inventory/{id}     → Get fruit by ID (ADMIN + USER)
 * POST   /inventory          → Add new fruit (ADMIN only)
 * PUT    /inventory/{id}     → Update fruit (ADMIN only)
 * DELETE /inventory/{id}     → Delete fruit (ADMIN only)
 * PUT    /inventory/internal/deduct/{id}  → Deduct stock (called by order-service)
 */
@RestController
@RequestMapping("/inventory")
@RequiredArgsConstructor
public class InventoryController {

    private final InventoryService inventoryService;

    /**
     * Get all fruits
     * Available to all authenticated users
     */
    @GetMapping
    public ResponseEntity<List<FruitResponse>> getAllFruits() {
        return ResponseEntity.ok(inventoryService.getAllFruits());
    }

    /**
     * Get a single fruit by ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<FruitResponse> getFruitById(@PathVariable Long id) {
        return ResponseEntity.ok(inventoryService.getFruitById(id));
    }

    /**
     * Add a new fruit
     * ADMIN only - enforced by SecurityConfig
     *
     * Request body example:
     * {
     *   "name": "Mango",
     *   "price": 2.99,
     *   "quantity": 100,
     *   "imageUrl": "https://example.com/mango.jpg"
     * }
     */
    @PostMapping
    public ResponseEntity<FruitResponse> addFruit(@Valid @RequestBody FruitRequest request) {
        FruitResponse response = inventoryService.addFruit(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    /**
     * Update an existing fruit
     * ADMIN only - enforced by SecurityConfig
     */
    @PutMapping("/{id}")
    public ResponseEntity<FruitResponse> updateFruit(
            @PathVariable Long id,
            @Valid @RequestBody FruitRequest request) {
        return ResponseEntity.ok(inventoryService.updateFruit(id, request));
    }

    /**
     * Delete a fruit
     * ADMIN only - enforced by SecurityConfig
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFruit(@PathVariable Long id) {
        inventoryService.deleteFruit(id);
        return ResponseEntity.noContent().build();
    }

    /**
     * Internal endpoint: deduct stock when an order is placed
     * Called by order-service via OpenFeign (not directly by frontend)
     */
    @PutMapping("/internal/deduct/{fruitId}")
    public ResponseEntity<FruitResponse> deductStock(
            @PathVariable Long fruitId,
            @RequestBody StockUpdateRequest request) {
        return ResponseEntity.ok(inventoryService.deductStock(fruitId, request.getQuantityToDeduct()));
    }
}
