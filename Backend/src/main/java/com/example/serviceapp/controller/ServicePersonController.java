package com.example.serviceapp.controller;

import com.example.serviceapp.model.ServicePerson;
import com.example.serviceapp.service.ServicePersonService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/service-persons")
@CrossOrigin(origins = "http://localhost:4200")
public class ServicePersonController {

    @Autowired
    private ServicePersonService servicePersonService;


    @GetMapping
    public List<ServicePerson> getAllServicePersons() {
        return servicePersonService.getAllServicePersons();
    }


    @GetMapping("/by-service/{serviceType}")
    public List<ServicePerson> getByServiceType(@PathVariable String serviceType) {
        return servicePersonService.getByServiceType(serviceType);
    }
}
