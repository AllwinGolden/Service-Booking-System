package com.example.serviceapp.repository;

import com.example.serviceapp.model.ServicePerson;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ServicePersonRepository extends JpaRepository<ServicePerson, Long> {


    List<ServicePerson> findByServiceType(String serviceType);
}
