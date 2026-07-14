package com.example.serviceapp.service;

import com.example.serviceapp.model.UserRegister;
import com.example.serviceapp.repository.UserRegRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserRegService {

    @Autowired
    private UserRegRepository userRegRepository;

    public boolean isUserExists(String name, String contact) {
        return userRegRepository.existsByNameAndContact(name, contact);
    }

    public List<UserRegister> getAllUsers() {
        return userRegRepository.findAll();
    }

    public UserRegister registerUser(UserRegister user) {
        if (isUserExists(user.getName(), user.getContact())) {
            return null; // already registered
        }
        return userRegRepository.save(user);
    }

    public boolean loginUser(String name, String contact) {
        return userRegRepository.existsByNameAndContact(name, contact);
    }
}
