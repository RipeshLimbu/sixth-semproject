# Hostel Hub - Project Plan

## Overview
A full-stack hostel room booking platform with Admin (Owner) and Student roles.

## Tech Stack

### Backend
- Node.js + Express.js
- MySQL with raw SQL queries (NO ORM)
- JWT for authentication
- bcrypt for password hashing
- multer for file uploads

### Frontend (Future)
- React (Vite)
- Axios for API calls
- React Router
- Tailwind CSS

## Database Schema

### Tables
1. **users** - User accounts (admin/student)
2. **hostels** - Hostel information with policies
3. **amenities** - Hostel amenities (wifi, laundry, etc.)
4. **rooms** - Room details with capacity
5. **room_occupants** - Current room occupants
6. **bookings** - Booking requests and status
7. **documents** - Uploaded verification documents
8. **payments** - Payment tracking
9. **likes** - Student favorites

## User Roles

### Admin (Hostel Owner)
- Login only (no registration via API)
- Add/manage hostel details
- Add/manage rooms
- View/approve/reject booking requests
- Verify documents
- Update payment status

### Student
- Register and Login
- View hostels and rooms
- Request room bookings
- Upload documents after approval
- Track booking status
- Like/save hostels

## API Endpoints

### Auth
- POST /api/auth/register
- POST /api/auth/login

### Hostels
- POST /api/hostels (Admin)
- GET /api/hostels
- GET /api/hostels/:id

### Rooms
- POST /api/rooms (Admin)
- GET /api/rooms/:hostelId

### Bookings
- POST /api/bookings (Student)
- GET /api/bookings (User's bookings)
- GET /api/bookings/hostel/:hostelId (Admin)
- PUT /api/bookings/:id/approve (Admin)
- PUT /api/bookings/:id/reject (Admin)
- POST /api/bookings/:id/documents (Student)

### Payments
- PUT /api/payments/:bookingId (Admin)
- GET /api/payments/:bookingId

### Likes
- POST /api/likes (Student)
- DELETE /api/likes/:hostelId (Student)
- GET /api/likes (Student's liked hostels)

## File Storage
- Using multer for file uploads
- Files stored in backend/uploads/ folder
- Subfolders: documents/, receipts/

## Implementation Order
1. Database setup and configuration
2. Authentication system
3. Hostel management
4. Room management
5. Booking system
6. Document uploads
7. Payment tracking
8. Likes/favorites
9. Seed data
