package com.fruitdash.inventory.service;

import com.fruitdash.inventory.dto.FruitDto.*;
import com.fruitdash.inventory.entity.Fruit;
import com.fruitdash.inventory.repository.FruitRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Inventory Service - Business Logic
 *
 * All fruit CRUD operations live here.
 * Controllers call this service, which talks to the repository (database).
 */
@Service
@RequiredArgsConstructor
public class InventoryService {

    private final FruitRepository fruitRepository;

    /**
     * Get all fruits in the inventory
     */
    public List<FruitResponse> getAllFruits() {
        return fruitRepository.findAll()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * Get a single fruit by ID
     */
    public FruitResponse getFruitById(Long id) {
        Fruit fruit = fruitRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Fruit not found with id: " + id));
        return toResponse(fruit);
    }

    /**
     * Add a new fruit (ADMIN only)
     */
    public FruitResponse addFruit(FruitRequest request) {
        Fruit fruit = Fruit.builder()
                .name(request.getName())
                .price(request.getPrice())
                .quantity(request.getQuantity())
                .imageUrl(request.getImageUrl())
                .build();

        Fruit saved = fruitRepository.save(fruit);
        return toResponse(saved);
    }

    /**
     * Update an existing fruit (ADMIN only)
     */
    public FruitResponse updateFruit(Long id, FruitRequest request) {
        Fruit fruit = fruitRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Fruit not found with id: " + id));

        fruit.setName(request.getName());
        fruit.setPrice(request.getPrice());
        fruit.setQuantity(request.getQuantity());
        fruit.setImageUrl(request.getImageUrl());

        Fruit updated = fruitRepository.save(fruit);
        return toResponse(updated);
    }

    /**
     * Delete a fruit (ADMIN only)
     */
    public void deleteFruit(Long id) {
        if (!fruitRepository.existsById(id)) {
            throw new RuntimeException("Fruit not found with id: " + id);
        }
        fruitRepository.deleteById(id);
    }

    /**
     * Deduct stock when an order is placed
     * Called internally by order-service via OpenFeign
     *
     * @param fruitId          the fruit being ordered
     * @param quantityToDeduct how many units to deduct
     */
    @Transactional  // Ensures atomicity - if anything fails, the DB change is rolled back
    public FruitResponse deductStock(Long fruitId, Integer quantityToDeduct) {
        Fruit fruit = fruitRepository.findById(fruitId)
                .orElseThrow(() -> new RuntimeException("Fruit not found with id: " + fruitId));

        // Check if enough stock is available
        if (fruit.getQuantity() < quantityToDeduct) {
            throw new RuntimeException(
                "Insufficient stock for " + fruit.getName() +
                ". Available: " + fruit.getQuantity() +
                ", Requested: " + quantityToDeduct
            );
        }

        // Deduct the quantity
        fruit.setQuantity(fruit.getQuantity() - quantityToDeduct);
        fruitRepository.save(fruit);

        return toResponse(fruit);
    }

    /**
     * Helper: convert Fruit entity → FruitResponse DTO
     */
    private FruitResponse toResponse(Fruit fruit) {
        return new FruitResponse(
                fruit.getId(),
                fruit.getName(),
                fruit.getPrice(),
                fruit.getQuantity(),
                fruit.getImageUrl()
        );
    }
}
