package com.ecommerce.service;

import com.ecommerce.model.User;
import com.ecommerce.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Service layer for User operations.
 * Contains the business logic; controllers call these methods.
 */
@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    /** Register a new user. Returns null if email is already taken. */
    public User register(User user) {
        if (userRepository.existsByEmail(user.getEmail())) {
            return null; // Email already exists
        }
        user.setRole(user.getRole() != null ? user.getRole() : "USER");
        return userRepository.save(user);
    }

    /** Login — find user by email and verify password. Returns null if credentials are wrong. */
    public User login(String email, String password) {
        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isPresent() && userOpt.get().getPassword().equals(password)) {
            return userOpt.get();
        }
        return null; // Invalid credentials
    }

    /** Get all registered users (for admin panel) */
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    /** Get user by ID */
    public Optional<User> getUserById(Long id) {
        return userRepository.findById(id);
    }

    /** Count total users (for admin dashboard stats) */
    public long countUsers() {
        return userRepository.count();
    }
}
