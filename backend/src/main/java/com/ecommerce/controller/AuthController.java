package com.ecommerce.controller;

import com.ecommerce.model.User;
import com.ecommerce.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

/**
 * Authentication Controller
 *
 * Endpoints:
 *   POST /api/auth/register  — Register a new user
 *   POST /api/auth/login     — Login with email + password
 */
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserService userService;

    /**
     * Register a new user.
     *
     * Request body example:
     * {
     *   "name": "John Doe",
     *   "email": "john@example.com",
     *   "password": "password123"
     * }
     */
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        User registeredUser = userService.register(user);

        if (registeredUser == null) {
            // Email already taken
            return ResponseEntity.badRequest().body(Map.of("error", "Email is already registered!"));
        }

        // Don't send password back to the client
        registeredUser.setPassword(null);
        return ResponseEntity.ok(registeredUser);
    }

    /**
     * Login with email and password.
     *
     * Request body example:
     * {
     *   "email": "john@example.com",
     *   "password": "password123"
     * }
     */
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");

        User user = userService.login(email, password);

        if (user == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid email or password!"));
        }

        // Return user info (without password) — in production, return a JWT token here
        Map<String, Object> response = new HashMap<>();
        response.put("id", user.getId());
        response.put("name", user.getName());
        response.put("email", user.getEmail());
        response.put("role", user.getRole());

        return ResponseEntity.ok(response);
    }
}
