# Assignment 1: Webservice/API using Node.js

This project implements:
- A JSON-based API to store user data in MongoDB with required validations.
- An HTML form page using jQuery/AJAX to save data.
- A read API and an HTML page using jQuery/AJAX to display stored data.

## Fields Implemented
- First name
- Last name
- Mobile no (10 digits validation)
- Email id (email validation)
- Address
  - Street
  - City
  - State
  - Country
- Login id (8 characters alphanumeric)
- Password (6 characters, 1 uppercase, 1 lowercase, 1 special character)
- Creation Time (auto-generated)
- Last Updated On (auto-generated)

## Tech Stack
- Node.js + Express
- MongoDB + Mongoose
- jQuery/AJAX

## Setup
1. Install MongoDB and start it locally on default port 27017.
2. Copy `.env.example` to `.env` and update values if needed.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start server:
   ```bash
   npm start
   ```
5. Open in browser:
   - Save form: http://localhost:3000/index.html
   - View data: http://localhost:3000/view.html

## API Endpoints
- `POST /api/users`
  - Creates user document with validation.
- `GET /api/users`
  - Returns all stored users (latest first).
- `GET /api/health`
  - Health check endpoint.

## Example POST JSON
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "mobileNo": "9876543210",
  "emailId": "john@example.com",
  "address": {
    "street": "21 Baker Street",
    "city": "London",
    "state": "London",
    "country": "UK"
  },
  "loginId": "john1234",
  "password": "Ab@123"
}
```

## Project Structure
- `server.js`: app bootstrap, MongoDB connection, middleware, routes, static hosting
- `src/models/User.js`: Mongoose schema and validations
- `src/routes/userRoutes.js`: Create and Read API routes
- `public/index.html`: Save form + AJAX POST
- `public/view.html`: Data table + AJAX GET
- `public/styles.css`: Shared styling
