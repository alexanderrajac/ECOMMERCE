package com.ecommerce.service;

import com.ecommerce.model.CartItem;
import com.ecommerce.model.Order;
import com.ecommerce.model.User;
import com.ecommerce.repository.OrderRepository;
import com.ecommerce.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Service layer for Order operations.
 *
 * Handles placing orders (converts cart items → order) and status management.
 */
@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CartService cartService;

    /**
     * Place an order from the user's cart.
     * Steps:
     *   1. Get user's cart items
     *   2. Build a JSON string of items
     *   3. Calculate total price
     *   4. Create the Order
     *   5. Clear the user's cart
     */
    public Order placeOrder(Long userId) {
        // 1. Get cart items
        List<CartItem> cartItems = cartService.getCartItems(userId);
        if (cartItems.isEmpty()) {
            throw new RuntimeException("Cart is empty! Add products before placing an order.");
        }

        // 2. Build JSON string of ordered items
        StringBuilder itemsJson = new StringBuilder("[");
        double totalPrice = 0;

        for (int i = 0; i < cartItems.size(); i++) {
            CartItem item = cartItems.get(i);
            double itemTotal = item.getProduct().getPrice() * item.getQuantity();
            totalPrice += itemTotal;

            itemsJson.append("{")
                    .append("\"productName\":\"").append(item.getProduct().getName()).append("\",")
                    .append("\"productId\":").append(item.getProduct().getId()).append(",")
                    .append("\"quantity\":").append(item.getQuantity()).append(",")
                    .append("\"price\":").append(item.getProduct().getPrice()).append(",")
                    .append("\"total\":").append(itemTotal)
                    .append("}");

            if (i < cartItems.size() - 1) itemsJson.append(",");
        }
        itemsJson.append("]");

        // 3. Create and save the order
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        Order order = new Order(user, itemsJson.toString(), totalPrice, "PENDING");
        Order savedOrder = orderRepository.save(order);

        // 4. Clear the cart
        cartService.clearCart(userId);

        return savedOrder;
    }

    /** Get all orders for a user */
    public List<Order> getUserOrders(Long userId) {
        return orderRepository.findByUserIdOrderByOrderDateDesc(userId);
    }

    /** Get all orders (for admin) */
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    /** Update order status (for admin — e.g., PENDING → SHIPPED → DELIVERED) */
    public Order updateOrderStatus(Long orderId, String status) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        order.setStatus(status);
        return orderRepository.save(order);
    }

    /** Count total orders (for admin stats) */
    public long countOrders() {
        return orderRepository.count();
    }

    /** Calculate total revenue (for admin stats) */
    public double getTotalRevenue() {
        return orderRepository.findAll().stream()
                .mapToDouble(Order::getTotalPrice)
                .sum();
    }
}
