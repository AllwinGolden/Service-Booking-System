package com.example.serviceapp.repository;

import com.example.serviceapp.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {


    List<Booking> findByServicePersonName(String servicePersonName);


    List<Booking> findByUserName(String userName);


    List<Booking> findByUserNameAndUserContact(String userName, String userContact);

}
