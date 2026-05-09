package com.fruitdash.order.repository;

import com.fruitdash.order.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Order Repository
 *
 * JPA provides CRUD automatically.
 * We add a custom method to find orders by customer (email).
 */
@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    // Find all orders for a specific customer (used for USER's "my orders" view)
    List<Order> findByCustomerId(String customerId);
}
