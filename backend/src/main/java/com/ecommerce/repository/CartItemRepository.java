package com.ecommerce.repository;

import com.ecommerce.model.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Repository for CartItem entity.
 */
@Repository
public interface CartItemRepository extends JpaRepository<CartItem, Long> {

    /** Get all cart items for a specific user */
    List<CartItem> findByUserId(Long userId);

    /** Find a specific product in a user's cart (to update quantity if already added) */
    Optional<CartItem> findByUserIdAndProductId(Long userId, Long productId);

    /** Remove all cart items for a user (after placing an order) */
    void deleteByUserId(Long userId);
}
