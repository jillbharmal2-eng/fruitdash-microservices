package com.fruitdash.inventory.repository;

import com.fruitdash.inventory.entity.Fruit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Fruit Repository
 *
 * Spring Data JPA provides all basic CRUD operations automatically.
 * We get findById, findAll, save, delete, etc. for free.
 */
@Repository
public interface FruitRepository extends JpaRepository<Fruit, Long> {
    // No custom queries needed - JpaRepository covers everything we need
}
