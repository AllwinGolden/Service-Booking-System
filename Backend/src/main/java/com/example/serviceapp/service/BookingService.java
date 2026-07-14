package com.example.serviceapp.service;

import com.example.serviceapp.model.Booking;
import com.example.serviceapp.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    public Booking createBooking(Booking booking) {
        booking.setStatus("Pending");
        return bookingRepository.save(booking);
    }

    public List<Booking> getBookingsByServicePerson(String servicePersonName) {
        return bookingRepository.findByServicePersonName(servicePersonName);
    }


    public List<Booking> getBookingsByUserAndContact(String userName, String userContact) {
        return bookingRepository.findByUserNameAndUserContact(userName, userContact);
    }


    public List<Booking> getBookingsByUser(String userName) {
        return bookingRepository.findByUserName(userName);
    }

    public Booking updateBookingStatus(Long bookingId, String status) {
        Booking booking = bookingRepository.findById(bookingId).orElse(null);
        if (booking != null) {
            booking.setStatus(status);
            return bookingRepository.save(booking);
        }
        return null;
    }

    public Booking cancelBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId).orElse(null);
        if (booking != null) {
            booking.setStatus("Cancelled");
            return bookingRepository.save(booking);
        }
        return null;
    }
}
