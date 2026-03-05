package com.ecommerce.model;

import jakarta.persistence.*;

/**
 * CartItem entity — represents one product in a user's shopping cart.
 *
 * Each row links a User to a Product with a quantity.
 * Example: User #1 has 3x "iPhone 15" in their cart.
 *
 * Fields:
 *   - id       : auto-generated primary key
 *   - user     : the user who owns this cart item
 *   - product  : the product added to cart
 *   - quantity : how many of this product
 */
@Entity
@Table(name = "cart_items")
public class CartItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Many cart items belong to one user */
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    /** Many cart items can reference the same product */
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;

    @Column(nullable = false)
    private Integer quantity = 1;

    // ==================== Constructors ====================

    public CartItem() {}

    public CartItem(User user, Product product, Integer quantity) {
        this.user = user;
        this.product = product;
        this.quantity = quantity;
    }

    // ==================== Getters & Setters ====================

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public Product getProduct() { return product; }
    public void setProduct(Product product) { this.product = product; }

    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }
}
