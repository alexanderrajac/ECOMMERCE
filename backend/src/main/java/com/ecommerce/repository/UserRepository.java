package com.ecommerce.repository;

import com.ecommerce.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repository for User entity.
 * JpaRepository provides CRUD methods automatically (save, findById, findAll, delete, etc.)
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    /** Find a user by email — used for login */
    Optional<User> findByEmail(String email);

    /** Check if an email is already registered */
    boolean existsByEmail(String email);
}
