# Team-Task-Manager-
The Team Task Manager demonstrates strong backend development skills, including API design, authentication mechanisms, database integration, and modular architecture. It reflects practical knowledge of building secure and scalable applications and serves as a solid foundation for developing more advanced enterprise-level task management 


## ⚙️ Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (Authentication)
- bcrypt (Password Hashing)

---

## 🔐 Features
- User Signup & Login
- Secure Authentication using JWT
- Password Hashing with bcrypt
- Role-Based Access (Admin / Member)
- Create, View, and Update Tasks
- Protected Routes using Middleware
- MVC Architecture (Models, Controllers, Routes)

---

## 📁 Project Structure
```

server/
├── config/
│    └── db.js
├── controllers/
│    ├── authController.js
│    └── taskController.js
├── models/
│    ├── User.js
│    └── Task.js
├── routes/
│    ├── authRoutes.js
│    └── taskRoutes.js
├── middleware/
│    └── auth.js
├── server.js
└── .env

````

---

## 🚀 Installation & Setup

### 1. Clone Repository
```bash
git clone https://github.com/your-username/team-task-manager.git
cd team-task-manager/server
````

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Environment Variables

Create a `.env` file in the `server` folder and add:

```env
MONGO_URI=mongodb://127.0.0.1:27017/taskmanager
JWT_SECRET=supersecret
```

### 4. Run Server

```bash
node server.js
```

Server will run on:

```
http://localhost:5000
```

---

## 🧪 API Endpoints

### 🔹 Auth Routes

| Method | Endpoint         | Description   |
| ------ | ---------------- | ------------- |
| POST   | /api/auth/signup | Register user |
| POST   | /api/auth/login  | Login user    |

---

### 🔹 Task Routes

| Method | Endpoint       | Description |
| ------ | -------------- | ----------- |
| POST   | /api/tasks     | Create task |
| GET    | /api/tasks     | Get tasks   |
| PUT    | /api/tasks/:id | Update task |

---

## 🔑 Authentication

* Use JWT token in headers:

```
Authorization: <your_token>
```

---

## 🌐 Live Link

Currently runs locally:

```
http://localhost:5000
```

---

## 📈 Future Enhancements

* Task assignment to multiple users
* Admin dashboard
* Task filtering & search
* Notifications system
* Frontend (React)
* Deployment (Render / Netlify)

---

## 👨‍💻 Author

**Bharath G**

---

## ⭐ Acknowledgement

This project was built for learning full-stack backend development and demonstrates real-world API design and authentication concepts.

````

---

# 🚀 What you do now

1. Create file:
```bash
README.md
````

1.Push to git


