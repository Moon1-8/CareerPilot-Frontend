# CareerPilot – Smart Career & Job Application Management Platform

CareerPilot is a full-stack web application designed to help job seekers manage their job applications, interviews, resumes, and follow-up reminders in one place.

It provides a centralized platform to organize the job search process and track career progress.

## 🚀 Features

### 1. User Authentication
- User registration and login
- JWT-based authentication
- Secure password encryption using BCrypt
- Protected routes

### 2. Dashboard
- Total job applications
- Application status statistics
- Recent applications overview

### 3. Application Management
- Add new job applications
- View all applications
- Edit application details
- Delete applications
- Search applications by company name or job title
- Filter applications by status
- Track application status history

### 4. Interview Management
- Schedule interviews
- View interview details
- Edit interview information
- Delete interviews
- Track interview dates, times, and modes

### 5. Resume Management
- Upload PDF resumes
- View uploaded resumes
- Download resumes
- Delete resumes
- Maximum upload size: 5 MB

### 6. Reminder Management
- Create follow-up reminders
- View reminders
- Delete reminders
- Track important job application follow-ups

### 7. Settings
- View user profile
- View account information
- Logout functionality

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router DOM
- Lucide React

### Backend
- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- REST APIs
- JWT Authentication
- Maven

### Database
- MySQL

### Tools
- Eclipse / Spring Tools
- Visual Studio Code
- Postman
- MySQL Workbench
- Git & GitHub

## 📸 Screenshots

### Login Page
![Login Page](Screenshots/login.png)

### Dashboard
![Dashboard](Screenshots/dashboard.png)

### Applications Management
![Applications](Screenshots/application.png)

### Interview Management
![Interviews](Screenshots/interviews.png)

### Resume Management
![Resumes](Screenshots/resumes.png)

### Reminder Management
![Reminders](Screenshots/reminder.png)

## 📂 Project Structure

```text
CareerPilot
│
├── careerpilot-frontend
│   ├── public
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── screenshots
│   ├── package.json
│   └── README.md
│
└── CareerPilot-Backend
    └── src
        └── main
            └── java
                └── com.careerpilot
                    ├── config
                    ├── controller
                    ├── dto
                    ├── entity
                    ├── exception
                    ├── repository
                    ├── security
                    └── service
```

## ⚙️ Installation and Setup

### Prerequisites
- Java JDK
- Node.js and npm
- MySQL Server
- Maven

### 1. Clone the Frontend Repository

```bash
git clone https://github.com/Moon1-8/CareerPilot-Frontend.git
```

### 2. Navigate to Frontend Folder

```bash
cd CareerPilot-Frontend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Frontend

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

### 5. Backend Setup

Clone the backend repository:

```bash
git clone https://github.com/Moon1-8/CareerPilot-Backend.git
```

Open the backend project in Eclipse or Spring Tools.

Configure your MySQL database and application properties. Set the required JWT secret environment variable before running the application.

Start the Spring Boot application.

Backend runs at:

```text
http://localhost:8081
```

## 🔗 GitHub Repositories

**Frontend:**

https://github.com/Moon1-8/CareerPilot-Frontend

**Backend:**

https://github.com/Moon1-8/CareerPilot-Backend

## 👩‍💻 Developer

Developed as a Full Stack Java Development portfolio project.

## 📌 Project Status

Core frontend and backend features have been implemented and tested.

CareerPilot – Making job application tracking easier and more organized.