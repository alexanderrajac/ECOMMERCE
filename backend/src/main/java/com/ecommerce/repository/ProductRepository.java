package com.ecommerce.repository;

import com.ecommerce.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository for Product entity.
 * Custom query methods use Spring Data's "query derivation" —
 * Spring auto-generates SQL based on the method name!
 */
@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    /** Find all products in a specific category */
    List<Product> findByCategoryId(Long categoryId);

    /** Search products by name (case-insensitive partial match) */
    List<Product> findByNameContainingIgnoreCase(String keyword);
}
