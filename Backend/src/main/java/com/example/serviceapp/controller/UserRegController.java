package com.example.serviceapp.controller;

import com.example.serviceapp.model.UserRegister;
import com.example.serviceapp.service.UserRegService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/user")
@CrossOrigin(origins = "http://localhost:4200")
public class UserRegController {

    @Autowired
    private UserRegService userRegService;

    @PostMapping("/register")
    public String registerUser(@RequestBody UserRegister user) {
        if (userRegService.isUserExists(user.getName(), user.getContact())) {
            return "User already registered. Please login.";
        }
        userRegService.registerUser(user);
        return "User registered successfully!";
    }

    @GetMapping("/all")
    public List<UserRegister> getAllUsers() {
        return userRegService.getAllUsers();
    }

    @PostMapping("/login")
    public String loginUser(@RequestBody UserRegister user) {
        if (userRegService.loginUser(user.getName(), user.getContact())) {
            return "Login success";
        }
        return "Invalid credentials";
    }
}
