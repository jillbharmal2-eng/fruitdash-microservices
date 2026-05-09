package com.fruitdash.auth.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * User Entity - represents the 'users' table in fruitdash_auth database
 */
@Entity
@Table(name = "users")
@Data                   // Lombok: generates getters, setters, equals, hashCode, toString
@Builder                // Lombok: Builder pattern (User.builder().name("John").build())
@NoArgsConstructor      // Lombok: no-args constructor (required by JPA)
@AllArgsConstructor     // Lombok: all-args constructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;   // Will be BCrypt hashed

    @Enumerated(EnumType.STRING)  // Store role as string "ADMIN" or "USER"
    @Column(nullable = false)
    private Role role;
}
