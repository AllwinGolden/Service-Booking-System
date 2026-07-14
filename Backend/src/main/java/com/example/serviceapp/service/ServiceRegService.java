package com.example.serviceapp.service;

import com.example.serviceapp.model.ServicePersonRequest;
import com.example.serviceapp.repository.ServiceRegRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ServiceRegService {

    @Autowired
    private ServiceRegRepository serviceRegRepository;

    public String requestToJoin(ServicePersonRequest person) {
        if (serviceRegRepository.existsByNameAndContact(person.getName(), person.getContact())) {
            return "You already requested to join!";
        }
        serviceRegRepository.save(person);
        return "Request submitted to admin for verification!";
    }

    public boolean login(String name, String contact) {
        return serviceRegRepository.existsByNameAndContact(name, contact);
    }

    public List<ServicePersonRequest> getAllProviders() {
        return serviceRegRepository.findAll();
    }

}
