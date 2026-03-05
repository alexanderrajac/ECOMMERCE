package com.ecommerce.model;

import jakarta.persistence.*;

/**
 * Category entity — groups products into categories (e.g., Electronics, Clothing).
 *
 * Fields:
 *   - id          : auto-generated primary key
 *   - name        : category name (unique)
 *   - description : short description of the category
 */
@Entity
@Table(name = "categories")
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    private String description;

    // ==================== Constructors ====================

    public Category() {}

    public Category(String name, String description) {
        this.name = name;
        this.description = description;
    }

    // ==================== Getters & Setters ====================

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
