# Hostel Hub

A full‑stack hostel room booking platform with **Admin (Owner)** and **Student** roles.

This README is written so that **a coding CLI agent can build the entire project end‑to‑end** by following it strictly. The frontend must be buildable **only by reading the API documentation** defined here.

---

## 1. Tech Stack (STRICT)

### Frontend

* React (Vite or CRA)
* Axios (API calls)
* React Router
* Tailwind CSS
* npm (package manager)

### Backend

* Node.js
* Express.js
* MySQL
* Raw SQL queries (NO ORM)
* npm (package manager)

### Database

* MySQL
* **Username:** root
* **Password:** root
* **Database name:** hostel_hub

---

## 2. Core Rules (MUST FOLLOW)

* Use **raw SQL only** (no Sequelize, Prisma, etc.)
* Use **axios** in frontend
* API calls must go through **services files only**
* Strict folder structure (do not change names)
* Modular code only
* Follow **DRY principle** in frontend
* Minimal comments (5–6 words max per comment)
* Backend must expose **clear API docs**
* Frontend should rely **only on API docs**

---

## 3. User Roles

### Admin (Hostel Owner)

* Login
* Add hostel details
* Add rooms
* Set room price
* View booking requests
* Approve / Reject booking
* Provide rejection reason
* Manage availability

### Student

* Register / Login
* View hostels
* View rooms
* Select date‑to‑date duration
* Request room booking
* Track booking status

---

## 4. Major Features

### Student-Focused Core Features

* Date-based room availability
* Live availability toggle
* Admin approval system
* Rejection with reason
* Booking history
* Like / Save hostel
* Secure authentication
* Role-based access

### Sharing & Roommate System

* Rooms can be **shared** or **private**
* Each room has a **max capacity**
* Students see current occupancy
* If room is not full:

  * View existing roommate details
  * Basic info only (name, gender, college)

### Hostel Rules & Policies

Each hostel must define:

* Curfew time
* Visitor rules
* Food policy
* Refund policy

Displayed clearly before booking.

### Amenities & Filters

Amenities stored per hostel:

* WiFi
* Laundry
* Food included
* Study room
* Parking

Students can filter hostels quickly.

### Document Upload & Verification

After booking approval, students upload:

* ID proof
* College ID
* Address proof

Admin verifies documents.

### Offline Payment Tracking

* Payment mode: Offline only
* Payment status:

  * Pending
  * Paid
* Receipt upload
* Payment history per booking

Reduces disputes.

### Semester-Based Booking

Preset booking durations:

* 3 months

* 6 months

* Auto date calculation

* Discounted pricing support

Perfect for students.

---

## 5. Folder Structure (MANDATORY)

### Root

```
hostel-hub/
│
├── backend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── auth.api.js
│   │   │   ├── hostel.api.js
│   │   │   ├── room.api.js
│   │   │   ├── booking.api.js
│   │   │   └── index.js
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── auth.service.js
│   │   │   ├── hostel.service.js
│   │   │   ├── room.service.js
│   │   │   └── booking.service.js
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── tailwind.config.js
│
└── README.md
```

---

## 6. Backend Setup

### Install Dependencies

```
npm install express mysql2 cors dotenv jsonwebtoken bcrypt
```

### Database Config (`db.js`)

* Use mysql2
* Connection pool
* Credentials hardcoded from env

```
HOST=localhost
USER=root
PASSWORD=root
DATABASE=hostel_hub
```

---

## 7. Database Tables

### users

| field    | type                    |
| -------- | ----------------------- |
| id       | int PK                  |
| name     | varchar                 |
| email    | varchar                 |
| password | varchar                 |
| role     | enum('admin','student') |

### hostels

| id | admin_id | name | location | description |
| curfew_time | visitor_rules | food_policy | refund_policy |

### amenities

| id | hostel_id | wifi | laundry | food | study_room | parking |

### rooms

| id | hostel_id | room_number | price | capacity |

### room_occupants

| id | room_id | student_id |

### bookings

| id | room_id | student_id | start_date | end_date |
| status | rejection_reason | duration_type |

### documents

| id | student_id | booking_id | type | file_url |

### payments

| id | booking_id | status | receipt_url |

### likes

| id | student_id | hostel_id |

------|------|
| id | int PK |
| name | varchar |
| email | varchar |
| password | varchar |
| role | enum('admin','student') |

### hostels

| id | admin_id | name | location | description |

### rooms

| id | hostel_id | room_number | price |

### bookings

| id | room_id | student_id | start_date | end_date | status | rejection_reason |

### likes

| id | student_id | hostel_id |

---

## 8. API Documentation (CRITICAL)

All API definitions MUST be placed inside:

```
backend/src/api/
```

Each API file must export:

* endpoint
* method
* request body
* response structure

Frontend must be built **only using this section**.

---

### Auth APIs (`auth.api.js`)

#### Register

* POST `/api/auth/register`

```
Request:
{ name, email, password, role }

Response:
{ success, message }
```

#### Login

* POST `/api/auth/login`

```
Request:
{ email, password }

Response:
{ token, role }
```

---

### Hostel APIs (`hostel.api.js`)

#### Create Hostel (Admin)

* POST `/api/hostels`

```
Request:
{ name, location, description }

Response:
{ hostelId }
```

#### Get All Hostels

* GET `/api/hostels`

```
Response:
[{ id, name, location }]
```

---

### Room APIs (`room.api.js`)

#### Add Room (Admin)

* POST `/api/rooms`

```
Request:
{ hostelId, roomNumber, price, capacity }

Response:
{ roomId }
```

#### Get Rooms by Hostel

* GET `/api/rooms/:hostelId`

```
Response:
[{ 
  id, 
  roomNumber, 
  price, 
  capacity,
  occupiedCount,
  roommates: [{ name, gender, college }],
  available 
}]
```

---

### Booking APIs (`booking.api.js`)

#### Request Booking (Student)

* POST `/api/bookings`

```
Request:
{ roomId, startDate, endDate, durationType }

Response:
{ bookingId, status }
```

#### Approve Booking (Admin)

* PUT `/api/bookings/:id/approve`

```
Response:
{ status }
```

#### Reject Booking (Admin)

* PUT `/api/bookings/:id/reject`

```
Request:
{ reason }

Response:
{ status, reason }
```

#### Upload Documents (Student)

* POST `/api/bookings/:id/documents`

```
Request:
{ type, file }

Response:
{ success }
```

#### Update Payment Status (Admin)

* PUT `/api/payments/:bookingId`

```
Request:
{ status, receipt }

Response:
{ status }
```
