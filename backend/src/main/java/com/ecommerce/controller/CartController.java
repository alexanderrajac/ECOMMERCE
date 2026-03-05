package com.ecommerce.controller;

import com.ecommerce.model.CartItem;
import com.ecommerce.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * Cart Controller
 *
 * Endpoints:
 *   GET    /api/cart/{userId}   — Get all items in user's cart
 *   POST   /api/cart            — Add a product to cart
 *   DELETE /api/cart/{itemId}   — Remove an item from cart
 */
@RestController
@RequestMapping("/api/cart")
public class CartController {

    @Autowired
    private CartService cartService;

    /** Get all items in the user's cart */
    @GetMapping("/{userId}")
    public List<CartItem> getCartItems(@PathVariable Long userId) {
        return cartService.getCartItems(userId);
    }

    /**
     * Add a product to the cart.
     *
     * Request body:
     * { "userId": 1, "productId": 5, "quantity": 2 }
     */
    @PostMapping
    public CartItem addToCart(@RequestBody Map<String, Object> request) {
        Long userId = Long.valueOf(request.get("userId").toString());
        Long productId = Long.valueOf(request.get("productId").toString());
        Integer quantity = Integer.valueOf(request.get("quantity").toString());

        return cartService.addToCart(userId, productId, quantity);
    }

    /** Remove an item from the cart */
    @DeleteMapping("/{itemId}")
    public ResponseEntity<Void> removeFromCart(@PathVariable Long itemId) {
        cartService.removeFromCart(itemId);
        return ResponseEntity.ok().build();
    }
}
