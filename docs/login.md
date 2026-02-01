# Hostel Hub - Login Credentials

This file contains the seeded user credentials for testing the application.

## Admin Users

| Name | Email | Password | Role |
|------|-------|----------|------|
| Admin User | admin@hostelhub.com | admin123 | admin |
| John Admin | john.admin@hostelhub.com | john123 | admin |

## Student Users

| Name | Email | Password | Role | Gender | College |
|------|-------|----------|------|--------|---------|
| Student One | student1@hostelhub.com | student123 | student | Male | ABC University |
| Student Two | student2@hostelhub.com | student123 | student | Female | XYZ College |
| Rahul Kumar | rahul@hostelhub.com | rahul123 | student | Male | Tech Institute |
| Priya Sharma | priya@hostelhub.com | priya123 | student | Female | Engineering College |

## Seeded Hostels

### Sunrise Hostel (Owner: admin@hostelhub.com)
- **Location:** 123 Main Street, City Center
- **Curfew:** 10:00 PM
- **Amenities:** WiFi, Laundry, Food, Study Room
- **Rooms:** 101, 102, 103, 201, 202

### Green Valley Hostel (Owner: john.admin@hostelhub.com)
- **Location:** 456 Park Avenue, Suburb Area
- **Curfew:** 11:00 PM
- **Amenities:** WiFi, Food, Study Room, Parking
- **Rooms:** A1, A2, B1, B2

## How to Seed

Run the following command from the backend directory:

```bash
npm run seed
```

Or directly:

```bash
node src/utils/seed.js
```

## API Login Example

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@hostelhub.com", "password": "admin123"}'
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "role": "admin",
  "user": {
    "id": 1,
    "name": "Admin User",
    "email": "admin@hostelhub.com"
  }
}
```

## Notes

- All passwords are hashed using bcrypt before storing in the database
- JWT tokens expire after 24 hours
- Admin users can manage hostels and approve/reject bookings
- Student users can browse hostels, book rooms, and upload documents
