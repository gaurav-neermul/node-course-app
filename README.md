# 🎓 Node Course App (Express)

![Node.js](https://img.shields.io/badge/Node.js-22.x-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-Framework-000000?style=for-the-badge&logo=express)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

A full-stack course management application built with **Node.js**, **Express.js**, **MySQL**, **HTML**, **CSS**, and **Vanilla JavaScript**. The application allows users to manage course records by creating, viewing, updating, and deleting courses through a responsive web interface.

---

# 🚀 Live Demo

> **Coming Soon**

---

# 📖 Overview

The **Node Course App (Express)** is a beginner-friendly full-stack project that demonstrates how an Express.js backend communicates with a MySQL database while serving a responsive frontend.

The application implements complete CRUD functionality, allowing users to create, retrieve, update, and delete course records through RESTful API endpoints.

This project strengthens practical understanding of backend development, SQL databases, REST APIs, and frontend-backend integration.

---

# ✨ Features

## 📚 Course Management

- View all available courses
- Add new courses
- Update existing courses
- Delete courses
- Responsive course listing

## 🌐 Backend

- Express.js server
- RESTful API
- MySQL database integration
- JSON responses
- Static file serving

## 💻 Frontend

- Responsive interface
- Dynamic page updates
- Fetch API communication
- Client-side validation

---

# 🛠 Technologies Used

## Backend

- Node.js
- Express.js
- MySQL
- MySQL2

## Frontend

- HTML5
- CSS3
- JavaScript (ES6)

---

# 📂 Project Structure

```text
node-course-app-express/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── Pictures/
│   ├── Landing 1.png
│   ├── Load.png
│   └── updt del.png
│
├── sql/
│   └── *.sql
│
├── server.js
├── db.js
├── package.json
├── package-lock.json
├── .env
├── .gitignore
└── README.md
```

---

# 🚀 Installation

## Clone the repository

```bash
git clone https://github.com/Gaurav-neermul/node-course-app-express.git
```

Navigate into the project.

```bash
cd node-course-app-express
```

Install the required dependencies.

```bash
npm install
```

---

# ⚙️ Database Setup

1. Open **MySQL Workbench** or **phpMyAdmin**.
2. Create a new database.
3. Import the SQL file located inside the `sql` folder.
4. Configure your database connection in the `.env` file.

Example:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=node_course_app
```

---

# ▶ Running the Application

Start the server.

```bash
npm start
```

or

```bash
node server.js
```

Open your browser and navigate to:

```
http://localhost:3000
```

---

# 💻 How to Use

### View Courses

The home page displays every course currently stored in the database.

---

### Add a Course

Enter the required course information and submit the form.

The course is saved to the database and immediately appears in the course list.

---

### Update a Course

Select an existing course, modify its information, and save the changes.

---

### Delete a Course

Choose a course and remove it from the database.

---

# 🌐 API Overview

The backend provides RESTful API endpoints that perform CRUD operations.

Supported operations include:

- Retrieve all courses
- Add a course
- Update a course
- Delete a course

Responses are returned in JSON format.

---

# 📸 Application Screenshots

## 🏠 Home Page

Displays the landing page of the application.

![Landing](Pictures/Landing%201.png)

---

## 📚 Load Courses

Displays all course records retrieved from the database.

![Load Courses](Pictures/Load.png)

---

## ✏️ Update & Delete Courses

Manage existing courses by editing or deleting records.

![Update Delete](Pictures/updt%20del.png)

---

# 🧠 Concepts Demonstrated

## Frontend

- HTML5
- CSS3
- Responsive Design
- DOM Manipulation
- Event Handling
- Fetch API
- Form Validation
- Dynamic Rendering

## Backend

- Node.js
- Express.js
- REST APIs
- CRUD Operations
- Routing
- Middleware
- MySQL Integration
- SQL Queries
- JSON Responses

---

# 🎯 Learning Outcomes

This project demonstrates practical experience with:

- Full-stack web development
- Express.js
- RESTful API development
- CRUD operations
- Client-server architecture
- SQL databases
- MySQL integration
- Asynchronous JavaScript
- Fetch API
- Responsive web design

---

# 🔮 Future Improvements

Potential enhancements include:

- 🔍 Search courses
- 📂 Filter by category
- 👤 User authentication
- 🔐 Role-based access control
- 📊 Dashboard analytics
- ⭐ Favorite courses
- 📄 Pagination
- 🌙 Dark mode
- 📱 Progressive Web App (PWA)
- ☁️ Deployment on Render
- 🐳 Docker support

---

# 📦 Deployment

This project uses **Node.js** and **Express.js**, so it **cannot be deployed on GitHub Pages**.

Recommended deployment platforms include:

- Render
- Railway
- Fly.io
- Koyeb

Typical deployment steps:

1. Push the repository to GitHub.
2. Create a new Web Service.
3. Connect the GitHub repository.
4. Build Command:

```bash
npm install
```

5. Start Command:

```bash
npm start
```

6. Add your environment variables (`DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, etc.).
7. Deploy the application.

---


Contributions are welcome.

1. Fork this repository.

2. Create a feature branch.

```bash
git checkout -b feature-name
```

3. Commit your changes.

```bash
git commit -m "Add new feature"
```

4. Push your branch.

```bash
git push origin feature-name
```

5. Open a Pull Request.

---

# 📄 License

This project is licensed under the **MIT License**.

---

# 👨‍💻 Author

**Gaurav Neermul**

- **GitHub:** https://github.com/gaurav-neermul
- **LinkedIn:** https://www.linkedin.com/in/gaurav-neermul-ng/

---

# ⭐ Support

If you found this project useful or learned something new, consider giving it a **⭐ Star** on GitHub. Your support helps others discover the project and encourages future development.