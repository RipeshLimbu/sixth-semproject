# Hostel Hub - API Documentation

Base URL: `http://localhost:5000/api`

## Authentication
All protected routes require JWT token in Authorization header:
```
Authorization: Bearer <token>
```

---

## Auth APIs

### Register
- **POST** `/auth/register`
- **Access:** Public
- **Request Body:**
```json
{
    "name": "string",
    "email": "string",
    "password": "string",
    "role": "admin|student",
    "gender": "string (optional)",
    "college": "string (optional)"
}
```
- **Response:**
```json
{
    "success": true,
    "message": "User registered successfully"
}
```

### Login
- **POST** `/auth/login`
- **Access:** Public
- **Request Body:**
```json
{
    "email": "string",
    "password": "string"
}
```
- **Response:**
```json
{
    "token": "jwt_token",
    "role": "admin|student",
    "user": {
        "id": 1,
        "name": "string",
        "email": "string"
    }
}
```

### Get Profile
- **GET** `/auth/profile`
- **Access:** Protected
- **Response:**
```json
{
    "id": 1,
    "name": "string",
    "email": "string",
    "role": "admin|student",
    "gender": "string",
    "college": "string"
}
```

---

## Hostel APIs

### Create Hostel
- **POST** `/hostels`
- **Access:** Admin only
- **Request Body:**
```json
{
    "name": "string",
    "location": "string",
    "description": "string",
    "curfew_time": "string",
    "visitor_rules": "string",
    "food_policy": "string",
    "refund_policy": "string",
    "amenities": {
        "wifi": true,
        "laundry": false,
        "food": true,
        "study_room": false,
        "parking": true
    }
}
```
- **Response:**
```json
{
    "hostelId": 1,
    "message": "Hostel created successfully"
}
```

### Get All Hostels
- **GET** `/hostels`
- **Access:** Public
- **Query Params:** `wifi`, `laundry`, `food`, `study_room`, `parking` (boolean filters)
- **Response:**
```json
[
    {
        "id": 1,
        "name": "string",
        "location": "string",
        "description": "string",
        "amenities": {
            "wifi": true,
            "laundry": false
        }
    }
]
```

### Get Hostel by ID
- **GET** `/hostels/:id`
- **Access:** Public
- **Response:**
```json
{
    "id": 1,
    "name": "string",
    "location": "string",
    "description": "string",
    "curfew_time": "string",
    "visitor_rules": "string",
    "food_policy": "string",
    "refund_policy": "string",
    "amenities": {
        "wifi": true,
        "laundry": false,
        "food": true,
        "study_room": false,
        "parking": true
    }
}
```

### Update Hostel
- **PUT** `/hostels/:id`
- **Access:** Admin (owner only)
- **Request Body:** Same as create
- **Response:**
```json
{
    "message": "Hostel updated successfully"
}
```

---

## Room APIs

### Add Room
- **POST** `/rooms`
- **Access:** Admin only
- **Request Body:**
```json
{
    "hostelId": 1,
    "roomNumber": "string",
    "price": 5000,
    "capacity": 2
}
```
- **Response:**
```json
{
    "roomId": 1,
    "message": "Room added successfully"
}
```

### Get Rooms by Hostel
- **GET** `/rooms/:hostelId`
- **Access:** Public
- **Response:**
```json
[
    {
        "id": 1,
        "roomNumber": "101",
        "price": 5000,
        "capacity": 2,
        "occupiedCount": 1,
        "available": true,
        "roommates": [
            {
                "name": "string",
                "gender": "string",
                "college": "string"
            }
        ]
    }
]
```

### Update Room
- **PUT** `/rooms/:id`
- **Access:** Admin only
- **Request Body:**
```json
{
    "price": 6000,
    "capacity": 3,
    "is_available": true
}
```
- **Response:**
```json
{
    "message": "Room updated successfully"
}
```

---

## Booking APIs

### Request Booking
- **POST** `/bookings`
- **Access:** Student only
- **Request Body:**
```json
{
    "roomId": 1,
    "startDate": "2024-01-01",
    "endDate": "2024-06-30",
    "durationType": "3_months|6_months|custom"
}
```
- **Response:**
```json
{
    "bookingId": 1,
    "status": "pending",
    "message": "Booking request submitted"
}
```

### Get My Bookings
- **GET** `/bookings`
- **Access:** Student only
- **Response:**
```json
[
    {
        "id": 1,
        "roomNumber": "101",
        "hostelName": "string",
        "startDate": "2024-01-01",
        "endDate": "2024-06-30",
        "status": "pending|approved|rejected",
        "rejectionReason": "string|null",
        "durationType": "string"
    }
]
```

### Get Hostel Bookings
- **GET** `/bookings/hostel/:hostelId`
- **Access:** Admin (owner only)
- **Response:**
```json
[
    {
        "id": 1,
        "studentName": "string",
        "studentEmail": "string",
        "roomNumber": "101",
        "startDate": "2024-01-01",
        "endDate": "2024-06-30",
        "status": "pending",
        "durationType": "string"
    }
]
```

### Approve Booking
- **PUT** `/bookings/:id/approve`
- **Access:** Admin only
- **Response:**
```json
{
    "status": "approved",
    "message": "Booking approved successfully"
}
```

### Reject Booking
- **PUT** `/bookings/:id/reject`
- **Access:** Admin only
- **Request Body:**
```json
{
    "reason": "string"
}
```
- **Response:**
```json
{
    "status": "rejected",
    "reason": "string",
    "message": "Booking rejected"
}
```

### Upload Documents
- **POST** `/bookings/:id/documents`
- **Access:** Student only
- **Content-Type:** multipart/form-data
- **Request Body:**
```
type: "id_proof|college_id|address_proof"
file: <file>
```
- **Response:**
```json
{
    "success": true,
    "documentId": 1,
    "fileUrl": "/uploads/documents/filename.pdf"
}
```

### Get Booking Documents
- **GET** `/bookings/:id/documents`
- **Access:** Admin/Student (owner)
- **Response:**
```json
[
    {
        "id": 1,
        "type": "id_proof",
        "fileUrl": "/uploads/documents/filename.pdf",
        "verified": false
    }
]
```

### Verify Document
- **PUT** `/documents/:id/verify`
- **Access:** Admin only
- **Response:**
```json
{
    "message": "Document verified successfully"
}
```

---

## Payment APIs

### Update Payment Status
- **PUT** `/payments/:bookingId`
- **Access:** Admin only
- **Content-Type:** multipart/form-data
- **Request Body:**
```
status: "pending|paid"
receipt: <file> (optional)
```
- **Response:**
```json
{
    "status": "paid",
    "message": "Payment status updated"
}
```

### Get Payment Status
- **GET** `/payments/:bookingId`
- **Access:** Admin/Student (owner)
- **Response:**
```json
{
    "bookingId": 1,
    "status": "pending|paid",
    "receiptUrl": "/uploads/receipts/filename.pdf"
}
```

---

## Likes APIs

### Like Hostel
- **POST** `/likes`
- **Access:** Student only
- **Request Body:**
```json
{
    "hostelId": 1
}
```
- **Response:**
```json
{
    "success": true,
    "message": "Hostel liked"
}
```

### Unlike Hostel
- **DELETE** `/likes/:hostelId`
- **Access:** Student only
- **Response:**
```json
{
    "success": true,
    "message": "Hostel unliked"
}
```

### Get Liked Hostels
- **GET** `/likes`
- **Access:** Student only
- **Response:**
```json
[
    {
        "id": 1,
        "name": "string",
        "location": "string"
    }
]
```

---

## Error Responses

All errors follow this format:
```json
{
    "error": true,
    "message": "Error description"
}
```

### Common Status Codes
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Server Error
