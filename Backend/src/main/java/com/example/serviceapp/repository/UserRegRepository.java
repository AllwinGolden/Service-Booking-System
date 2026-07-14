package com.example.serviceapp.repository;

import com.example.serviceapp.model.UserRegister;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRegRepository extends JpaRepository<UserRegister, Long> {
    boolean existsByNameAndContact(String name, String contact);
    UserRegister findByNameAndContact(String name, String contact);
}
