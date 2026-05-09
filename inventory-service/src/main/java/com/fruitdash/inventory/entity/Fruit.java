package com.fruitdash.inventory.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Fruit Entity - represents a fruit in the inventory
 */
@Entity
@Table(name = "fruits")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Fruit {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private Double price;       // Price per unit

    @Column(nullable = false)
    private Integer quantity;   // Available stock (never goes below 0)

    private String imageUrl;    // Optional: URL to fruit image
}
