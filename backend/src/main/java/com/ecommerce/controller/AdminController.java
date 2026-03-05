package com.ecommerce.controller;

import com.ecommerce.model.Order;
import com.ecommerce.model.User;
import com.ecommerce.service.OrderService;
import com.ecommerce.service.ProductService;
import com.ecommerce.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Admin Controller — endpoints for the admin panel.
 *
 * Endpoints:
 *   GET /api/admin/stats                   — Dashboard stats (users, orders, revenue, products)
 *   GET /api/admin/users                   — List all users
 *   GET /api/admin/orders                  — List all orders
 *   PUT /api/admin/orders/{id}/status      — Update order status
 */
@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private UserService userService;

    @Autowired
    private OrderService orderService;

    @Autowired
    private ProductService productService;

    /**
     * Get dashboard statistics for the admin panel.
     * Returns: { totalUsers, totalOrders, totalRevenue, totalProducts }
     */
    @GetMapping("/stats")
    public Map<String, Object> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalUsers", userService.countUsers());
        stats.put("totalOrders", orderService.countOrders());
        stats.put("totalRevenue", orderService.getTotalRevenue());
        stats.put("totalProducts", productService.countProducts());
        return stats;
    }

    /** Get all registered users */
    @GetMapping("/users")
    public List<User> getAllUsers() {
        // Remove passwords before sending
        List<User> users = userService.getAllUsers();
        users.forEach(u -> u.setPassword(null));
        return users;
    }

    /** Get all orders (admin view) */
    @GetMapping("/orders")
    public List<Order> getAllOrders() {
        return orderService.getAllOrders();
    }

    /**
     * Update order status.
     * Request body: { "status": "SHIPPED" }
     */
    @PutMapping("/orders/{id}/status")
    public ResponseEntity<Order> updateOrderStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {
        String status = request.get("status");
        Order updatedOrder = orderService.updateOrderStatus(id, status);
        return ResponseEntity.ok(updatedOrder);
    }
}
