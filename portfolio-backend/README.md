# Portfolio Backend

This repository contains the backend for a personal portfolio website. It provides RESTful APIs to manage portfolio data, including projects, experience, education, contact information, and more.

## Related Projects

- **Frontend:** [kavin-2-5/portfolio-frontend](https://github.com/kavin-2-5/portfolio-frontend)

## Features

- **User Authentication:** Secure login and registration using JWT or session-based authentication.
- **Project Management:** Endpoints to create, update, delete, and fetch personal projects.
- **Experience & Education:** APIs to manage professional experiences and educational background.
- **Skills & Achievements:** Maintain lists of skills, certifications, and achievements.
- **Contact Form Handling:** Process and store contact form submissions.
- **Admin Panel Support:** Easily integrate with an admin interface for managing content.

## Tech Stack

- **Backend Framework:** Node.js + Express
- **Database:** MongoDB
- **Authentication:** JWT

## Getting Started

### Prerequisites

- [npm](https://www.npmjs.com/) (for Node.js)
- Database (MongoDB)

### Installation

```bash
# Clone the repository
git clone https://github.com/kavin-2-5/portfolio-backend.git
cd portfolio-backend

# Install dependencies
npm install
```

### Setup Environment Variables

Create a `.env` file in the root directory:

```
PORT=5000
DB_URI=your_database_uri
JWT_SECRET=your_jwt_secret
```

### Running the Server

```bash
npm start
```

## API Endpoints

| Method | Endpoint                | Description                                  |
|--------|-------------------------|----------------------------------------------|
| POST   | /api/auth/register      | Register a new user                          |
| POST   | /api/auth/login         | User login                                   |
| GET    | /api/auth/profile       | Get current user profile (protected)         |
| GET    | /api/projects           | Fetch all projects                           |
| POST   | /api/projects           | Create a new project                         |
| GET    | /api/projects/:id       | Fetch a single project by ID                 |
| PUT    | /api/projects/:id       | Update an existing project                   |
| DELETE | /api/projects/:id       | Delete a project                             |
| GET    | /api/experience         | Fetch all experiences                        |
| POST   | /api/experience         | Add new experience                           |
| PUT    | /api/experience/:id     | Update an experience                         |
| DELETE | /api/experience/:id     | Delete an experience                         |
| GET    | /api/education          | Fetch all education entries                  |
| POST   | /api/education          | Add new education entry                      |
| PUT    | /api/education/:id      | Update education entry                       |
| DELETE | /api/education/:id      | Delete an education entry                    |
| GET    | /api/skills             | Fetch all skills                             |
| POST   | /api/skills             | Add new skill                                |
| PUT    | /api/skills/:id         | Update a skill                               |
| DELETE | /api/skills/:id         | Delete a skill                               |
| GET    | /api/achievements       | Fetch all achievements                       |
| POST   | /api/achievements       | Add achievement                              |
| PUT    | /api/achievements/:id   | Update achievement                           |
| DELETE | /api/achievements/:id   | Delete achievement                           |
| POST   | /api/contact            | Submit contact form                          |
| GET    | /api/contact            | Get all contact submissions (admin)          |

## Deployment

Deployment can be done using platforms like Heroku, Vercel, or AWS. Ensure that environment variables are updated and the database is configured properly.
## Author


(GitHub: kavin-2-5)
## License

No license specified. All rights reserved by the repository owner unless otherwise indicated.
