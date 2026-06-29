# Employee Access Management System

## Project Overview

Employee Access Management System is a web application that allows organizations to manage users, roles, resources, and resource assignments.

The application supports Role-Based Access Control (RBAC) with the following roles:

- ADMIN
- MANAGER
- EMPLOYEE

## Features

### Authentication
- Google Login
- Microsoft Login
- JWT Authentication
- Role-Based Authorization

### User Management
- View Users
- Manage Roles
- Update User Roles

### Resource Management
- Create Resource
- Update Resource
- Delete Resource
- View Resources

### Resource Assignment
- Assign Resources to Employees
- View Assigned Resources
- Track Assignments

## Tech Stack

### Backend
- Java 17
- Spring Boot
- Spring Security
- Spring Data JPA
- MySQL
- JWT

### Frontend
- Angular
- TypeScript
- HTML
- CSS

### Database
- MySQL

## Project Structure

```text
employee-access-management/
│
├── backend/
│   ├── src/
│   ├── pom.xml
│
├── frontend/
│   ├── src/
│   ├── package.json
│
└── README.md
```

## Database Configuration

Update the following values in:

```properties
backend/src/main/resources/application.properties
```

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/employee_access_db
spring.datasource.username=root
spring.datasource.password=your_password
```

## Backend Setup

### 1. Clone Repository

```bash
git clone <repository-url>
```

### 2. Navigate to Backend

```bash
cd backend
```

### 3. Install Dependencies

```bash
mvn clean install
```

### 4. Run Application

```bash
mvn spring-boot:run
```

Backend runs on:

```text
http://localhost:8080
```

## Frontend Setup

### 1. Navigate to Frontend

```bash
cd frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Angular Application

```bash
ng serve
```

Frontend runs on:

```text
http://localhost:4200
```

## API Endpoints

### User APIs

| Method | Endpoint |
|----------|----------|
| GET | /api/users |
| PUT | /api/users/{id}/role |

### Resource APIs

| Method | Endpoint |
|----------|----------|
| POST | /api/resources |
| GET | /api/resources |
| GET | /api/resources/{id} |
| PUT | /api/resources/{id} |
| DELETE | /api/resources/{id} |

### Assignment APIs

| Method | Endpoint |
|----------|----------|
| POST | /api/assignments |
| GET | /api/assignments |

## RBAC Rules

### ADMIN
- Manage Users
- Manage Roles
- Manage Resources
- Assign Resources

### MANAGER
- Manage Resources
- Assign Resources

### EMPLOYEE
- View Assigned Resources Only

## Screenshots

Add screenshots here.

Example:

### Login Page

## Authentication

The application uses Google OAuth 2.0 for authentication.

### Login Flow

1. User clicks "Login with Google".
2. User authenticates using their Google account.
3. Spring Boot receives the authenticated user details.
4. JWT token is generated and returned.
5. Angular stores the token and redirects the user to the dashboard.
6. User permissions are controlled based on their assigned role.

### Dashboard

![Dashboard](screenshots/dashboard.png)

## Future Enhancements

- Email Notifications
- Audit Logs
- Resource Search
- Pagination
- Reports

## Author

Devashinde

