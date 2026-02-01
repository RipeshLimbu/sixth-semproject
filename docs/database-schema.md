# Hostel Hub - Database Schema

## Database Configuration
- **Host:** localhost
- **User:** root
- **Password:** root
- **Database:** hostel_hub

## Tables

### users
```sql
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'student') NOT NULL,
    gender VARCHAR(20),
    college VARCHAR(200),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### hostels
```sql
CREATE TABLE hostels (
    id INT PRIMARY KEY AUTO_INCREMENT,
    admin_id INT NOT NULL,
    name VARCHAR(200) NOT NULL,
    location VARCHAR(300) NOT NULL,
    description TEXT,
    curfew_time VARCHAR(50),
    visitor_rules TEXT,
    food_policy TEXT,
    refund_policy TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (admin_id) REFERENCES users(id)
);
```

### amenities
```sql
CREATE TABLE amenities (
    id INT PRIMARY KEY AUTO_INCREMENT,
    hostel_id INT NOT NULL UNIQUE,
    wifi BOOLEAN DEFAULT FALSE,
    laundry BOOLEAN DEFAULT FALSE,
    food BOOLEAN DEFAULT FALSE,
    study_room BOOLEAN DEFAULT FALSE,
    parking BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (hostel_id) REFERENCES hostels(id) ON DELETE CASCADE
);
```

### rooms
```sql
CREATE TABLE rooms (
    id INT PRIMARY KEY AUTO_INCREMENT,
    hostel_id INT NOT NULL,
    room_number VARCHAR(50) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    capacity INT NOT NULL DEFAULT 1,
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (hostel_id) REFERENCES hostels(id) ON DELETE CASCADE
);
```

### room_occupants
```sql
CREATE TABLE room_occupants (
    id INT PRIMARY KEY AUTO_INCREMENT,
    room_id INT NOT NULL,
    student_id INT NOT NULL,
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE CASCADE,
    FOREIGN KEY (student_id) REFERENCES users(id)
);
```

### bookings
```sql
CREATE TABLE bookings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    room_id INT NOT NULL,
    student_id INT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    rejection_reason TEXT,
    duration_type ENUM('3_months', '6_months', 'custom') DEFAULT 'custom',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (room_id) REFERENCES rooms(id),
    FOREIGN KEY (student_id) REFERENCES users(id)
);
```

### documents
```sql
CREATE TABLE documents (
    id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    booking_id INT NOT NULL,
    type ENUM('id_proof', 'college_id', 'address_proof') NOT NULL,
    file_url VARCHAR(500) NOT NULL,
    verified BOOLEAN DEFAULT FALSE,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES users(id),
    FOREIGN KEY (booking_id) REFERENCES bookings(id)
);
```

### payments
```sql
CREATE TABLE payments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    booking_id INT NOT NULL UNIQUE,
    status ENUM('pending', 'paid') DEFAULT 'pending',
    receipt_url VARCHAR(500),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(id)
);
```

### likes
```sql
CREATE TABLE likes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    hostel_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES users(id),
    FOREIGN KEY (hostel_id) REFERENCES hostels(id) ON DELETE CASCADE,
    UNIQUE KEY unique_like (student_id, hostel_id)
);
```

## Relationships
- users (1) -> hostels (many) [admin owns hostels]
- hostels (1) -> amenities (1)
- hostels (1) -> rooms (many)
- rooms (1) -> room_occupants (many)
- users (1) -> bookings (many) [student bookings]
- bookings (1) -> documents (many)
- bookings (1) -> payments (1)
- users (1) -> likes (many)
