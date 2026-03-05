package com.ecommerce.controller;

import com.ecommerce.model.Product;
import com.ecommerce.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Product Controller
 *
 * Endpoints:
 *   GET    /api/products           — Get all products (or search with ?keyword=)
 *   GET    /api/products/{id}      — Get one product by ID
 *   GET    /api/products/category/{categoryId} — Get products by category
 *   POST   /api/products           — Create a new product (admin)
 *   PUT    /api/products/{id}      — Update a product (admin)
 *   DELETE /api/products/{id}      — Delete a product (admin)
 */
@RestController
@RequestMapping("/api/products")
public class ProductController {

    @Autowired
    private ProductService productService;

    /** Get all products, or search by keyword if ?keyword= is provided */
    @GetMapping
    public List<Product> getAllProducts(@RequestParam(required = false) String keyword) {
        if (keyword != null && !keyword.isEmpty()) {
            return productService.searchProducts(keyword);
        }
        return productService.getAllProducts();
    }

    /** Get a single product by ID */
    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable Long id) {
        return productService.getProductById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /** Get all products in a specific category */
    @GetMapping("/category/{categoryId}")
    public List<Product> getProductsByCategory(@PathVariable Long categoryId) {
        return productService.getProductsByCategory(categoryId);
    }

    /** Create a new product */
    @PostMapping
    public Product createProduct(@RequestBody Product product) {
        return productService.saveProduct(product);
    }

    /** Update an existing product */
    @PutMapping("/{id}")
    public ResponseEntity<Product> updateProduct(@PathVariable Long id, @RequestBody Product product) {
        return productService.getProductById(id)
                .map(existingProduct -> {
                    product.setId(id);
                    return ResponseEntity.ok(productService.saveProduct(product));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    /** Delete a product */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
        return ResponseEntity.ok().build();
    }
}
