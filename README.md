# 🛠 Service Booking System

The *Service Booking System* is a full-stack web application designed to enable users to book essential home services like AC Repair, Plumbing, Electrical services, and more. This system connects users with verified service providers and allows smooth booking, tracking, and status updates. The project is developed using *Angular* for the frontend and *Spring Boot* for the backend, with *MySQL* as the database.

---

## 📌 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Frontend Overview](#frontend-overview)
- [Backend Overview](#backend-overview)
- [Database Design](#database-design)
- [How to Run](#how-to-run)
- [Future Enhancements](#future-enhancements)


---

## ✅ Features

### 👤 User Features:
- Register and log in as a user
- View list of available services
- Book services by selecting a service person
- Fill booking form (name, contact, location)
- View booking history under “My Bookings”
- Check status (Pending / Confirmed / Cancelled)

### 👨‍🔧 Service Person Features:
- Login as service provider
- View bookings assigned to them
- Accept or reject bookings
- View customer contact and location

### 🛡 Admin (Future Scope):
- Add new service categories
- Manage service providers and users
- Track system analytics

---

## 💻 Tech Stack

| Layer           | Technology                  |
|----------------|-----------------------------|
| Frontend        | Angular, Bootstrap, TypeScript |
| Backend         | Spring Boot, Java           |
| Database        | MySQL                       |
| API Protocol    | RESTful APIs                |
| Tools Used      | VS Code, IntelliJ, Postman, MySQL Workbench |

---

## 🖥 Frontend Overview (Angular)

- 6 Main Service Components:
  - AC Repair
  - Plumbing
  - Electrical
  - Home Cleaning
  - Pest Control
- Login/Register page
- My Bookings component
- Service Person Dashboard component
- Booking form is shown on selecting a service person
- Bootstrap-based responsive UI

> ✅ All images stored under assets/image  
> ✅ Reusable booking service (booking.service.ts) for API communication

---

## ⚙ Backend Overview (Spring Boot)

### 📂 Project Structure:

com.servicebooking
├── controller
├── model
├── repository
├── service
└── main Application


### 🔧 API Endpoints:

| Method | Endpoint                      | Description                         |
|--------|-------------------------------|-------------------------------------|
| POST   | /api/user/register            | Register a new user                 |
| POST   | /api/user/login               | User login                          |
| GET    | /api/services                 | Fetch all service types             |
| GET    | /api/providers/{serviceName}  | Get all service persons by service  |
| POST   | /api/bookings                 | Book a service                      |
| GET    | /api/bookings/user/{userId}   | Get user bookings                   |
| GET    | /api/bookings/provider/{id}   | Get provider bookings               |
| PUT    | /api/bookings/status/{id}     | Update booking status               |

---

## 🗃 Database Design (MySQL)

### 🔹 Tables:

- users → id, name, contact, email, password, role
- providers → id, name, serviceType, contact, availableTime
- bookings → id, userId, providerId, serviceType, status, location

### ⚙ Sample Booking Status Flow:
- Pending (default)
- Confirmed (on accept)
- Cancelled (on reject or timeout)

---

## 🚀 How to Run

### ✅ Frontend (Angular)
```bash
cd service-booking-frontend
npm install
ng serve
App runs on http://localhost:4200

### ✅ Backend (Spring Boot)
bash
Copy
Edit
Import project into IntelliJ / Eclipse
Update MySQL DB credentials in application.properties
Run the Spring Boot Application
Backend runs on http://localhost:8080

🔮 Future Enhancements
Admin dashboard

OTP verification during booking

Email/SMS notification system

Rating & feedback system

Auto-cancellation of unaccepted bookings after 24 hours

Google Maps integration for live tracking

👥 Team Member
Kartthika Parthiban — Project Lead, Full Stack Developer
Frontend design, backend integration, service logic & database mapping

Project built as part of academic submission 🎓