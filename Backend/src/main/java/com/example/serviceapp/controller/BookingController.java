package com.example.serviceapp.controller;

import com.example.serviceapp.model.Booking;
import com.example.serviceapp.model.ServicePerson;
import com.example.serviceapp.service.BookingService;
import com.example.serviceapp.service.ServicePersonService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:4200")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    @Autowired
    private ServicePersonService servicePersonService;

    // ✅ Book a service
    @PostMapping("/book")
    public Booking createBooking(@RequestBody Booking booking) {
        return bookingService.createBooking(booking);
    }

    // ✅ Get bookings by service person name
    @GetMapping("/provider/{name}")
    public List<Booking> getBookingsByServicePerson(@PathVariable String name) {
        return bookingService.getBookingsByServicePerson(name);
    }


    @GetMapping("/user/{name}")
    public List<Booking> getBookingsByUser(@PathVariable String name) {
        return bookingService.getBookingsByUser(name);
    }


    @PutMapping("/update-status/{id}")
    public Booking updateBookingStatus(@PathVariable Long id, @RequestBody StatusRequest statusRequest) {
        return bookingService.updateBookingStatus(id, statusRequest.getStatus());
    }


    @PutMapping("/cancel/{id}")
    public Booking cancelBooking(@PathVariable Long id) {
        return bookingService.cancelBooking(id);
    }


    @GetMapping("/service-persons/{serviceType}")
    public List<ServicePerson> getServicePersonsByType(@PathVariable String serviceType) {
        return servicePersonService.getByServiceType(serviceType);
    }


    @GetMapping("/user/{name}/{contact}")
    public List<Booking> getBookingsByUserAndContact(@PathVariable String name, @PathVariable String contact) {
        return bookingService.getBookingsByUserAndContact(name, contact);
    }



    static class StatusRequest {
        private String status;
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
    }
}
