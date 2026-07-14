package com.example.serviceapp.model;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.beans.factory.annotation.Autowired;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String userName;

    private String userContact;

    private String userLocation;

    private String serviceType;

    private String servicePersonName;

    private String servicePersonContact;

    private String bookingDate;

    private String bookingTime;

    private String status;

    private String description;
}
