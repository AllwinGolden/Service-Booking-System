package com.example.serviceapp.controller;

import com.example.serviceapp.model.ServicePersonRequest;
import com.example.serviceapp.service.ServiceRegService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/serviceperson")
@CrossOrigin(origins = "http://localhost:4200")
public class ServiceRegController {

    @Autowired
    private ServiceRegService serviceRegService;

    @PostMapping("/register")
    public String registerServicePerson(@RequestBody ServicePersonRequest person) {
        return serviceRegService.requestToJoin(person);
    }

    @PostMapping("/login")
    public String login(@RequestBody ServicePersonRequest person) {
        if (serviceRegService.login(person.getName(), person.getContact())) {
            return "Login success";
        } else {
            return "Invalid service person details";
        }
    }
    @GetMapping("/requests")
    public List<ServicePersonRequest> getAllServiceRequests() {
        return serviceRegService.getAllProviders();
    }
}
