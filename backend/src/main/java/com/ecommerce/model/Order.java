package com.ecommerce.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/**
 * Order entity — represents a placed order by a user.
 *
 * Fields:
 *   - id          : auto-generated primary key
 *   - user        : the user who placed the order
 *   - items       : JSON string storing the ordered items (product name, qty, price)
 *   - totalPrice  : total amount of the order
 *   - status      : "PENDING", "SHIPPED", "DELIVERED", "CANCELLED"
 *   - orderDate   : when the order was placed
 */
@Entity
@Table(name = "orders")
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** The user who placed this order */
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    /**
     * Stores ordered items as a JSON string for simplicity.
     * Example: [{"productName":"iPhone","quantity":1,"price":999.99}]
     * In a production app, you'd use a separate OrderItem table.
     */
    @Column(columnDefinition = "TEXT")
    private String items;

    @Column(nullable = false)
    private Double totalPrice;

    @Column(nullable = false)
    private String status = "PENDING"; // PENDING → SHIPPED → DELIVERED or CANCELLED

    private LocalDateTime orderDate = LocalDateTime.now();

    // ==================== Constructors ====================

    public Order() {}

    public Order(User user, String items, Double totalPrice, String status) {
        this.user = user;
        this.items = items;
        this.totalPrice = totalPrice;
        this.status = status;
        this.orderDate = LocalDateTime.now();
    }

    // ==================== Getters & Setters ====================

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public String getItems() { return items; }
    public void setItems(String items) { this.items = items; }

    public Double getTotalPrice() { return totalPrice; }
    public void setTotalPrice(Double totalPrice) { this.totalPrice = totalPrice; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getOrderDate() { return orderDate; }
    public void setOrderDate(LocalDateTime orderDate) { this.orderDate = orderDate; }
}
