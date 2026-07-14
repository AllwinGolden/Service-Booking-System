package com.example.serviceapp.service;

import com.example.serviceapp.model.ServicePerson;
import com.example.serviceapp.repository.ServicePersonRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ServicePersonService {

    @Autowired
    private ServicePersonRepository servicePersonRepository;

    public List<ServicePerson> getAllServicePersons() {
        return servicePersonRepository.findAll();
    }

    public List<ServicePerson> getByServiceType(String serviceType) {
        return servicePersonRepository.findByServiceType(serviceType);
    }
}
