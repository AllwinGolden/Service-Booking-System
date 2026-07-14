package com.example.serviceapp.repository;

import com.example.serviceapp.model.ServicePersonRequest;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ServiceRegRepository extends JpaRepository<ServicePersonRequest, Long> {
    boolean existsByNameAndContact(String name, String contact);
}
