# 🐄 Cattle & Buffalo Breed Recognition Backend

This is the **backend** for the Smart India Hackathon project – *Image-based Breed Recognition for Cattle and Buffaloes of India*.  
It provides APIs for **authentication, animal registration, breed identification (via ML FastAPI service), and reports**.

---

## 🚀 Tech Stack
- Node.js + Express (Backend APIs)
- MongoDB + Mongoose (Database)
- Multer (Image Uploads)
- JWT + Refresh Token (Authentication)
- Security Middlewares:
  - Helmet, express-rate-limit, mongo-sanitize, xss-clean, hpp
- Winston + Morgan (Logging)
- FastAPI (Python) – ML model service (future integration)

---

## 📂 Project Structure
cattle_backend/
│── config/ # DB config
│── controllers/ # Controllers (auth, animal, breed, reports)
│── middleware/ # Middleware (auth, audit, error, roles)
│── models/ # Mongoose models (User, Animal, Report, RefreshToken, AuditLog)
│── routes/ # Express routes
│── uploads/ # Uploaded images
│── utils/ # Helpers (logger, token utils)
│── server.js # Main entry
│── .env # Environment variables
│── package.json



---

## ⚙️ Setup Instructions

### 1. Clone Repo & Install
```bash
git clone <repo_url>
cd cattle_backend
npm install
