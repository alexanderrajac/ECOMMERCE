package com.ecommerce.service;

import com.ecommerce.model.Product;
import com.ecommerce.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Service layer for Product operations.
 */
@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    /** Get all products */
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    /** Get a single product by ID */
    public Optional<Product> getProductById(Long id) {
        return productRepository.findById(id);
    }

    /** Get products filtered by category */
    public List<Product> getProductsByCategory(Long categoryId) {
        return productRepository.findByCategoryId(categoryId);
    }

    /** Search products by name keyword */
    public List<Product> searchProducts(String keyword) {
        return productRepository.findByNameContainingIgnoreCase(keyword);
    }

    /** Create or update a product */
    public Product saveProduct(Product product) {
        return productRepository.save(product);
    }

    /** Delete a product by ID */
    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }

    /** Count total products (for admin stats) */
    public long countProducts() {
        return productRepository.count();
    }
}
