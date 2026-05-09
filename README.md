# 🅿️ Full-Stack Smart Parking System

A comprehensive, full-stack Smart Parking Lot management web application built with a modern React frontend and an Express/MongoDB backend. The system features real-time monitoring, pricing policy management, automated billing simulation, and hardware status tracking.

## 🚀 Tech Stack
- **Frontend:** React 19, TypeScript, Tailwind CSS 4, Vite
- **Backend:** Node.js, Express, TypeScript
- **Database:** MongoDB (Mongoose ODMs)
- **Authentication:** JWT (JSON Web Tokens) with bcrypt password hashing

---

## 🛠️ Getting Started (Step-by-Step)

Follow these instructions to get a local copy up and running from a fresh download.

### 1. Prerequisites
- **Node.js**: Make sure you have Node.js (v18+ recommended) installed. You can download it [here](https://nodejs.org/).
- **MongoDB**: You need a MongoDB database. You can either use a local MongoDB instance or set up a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas/database).

### 2. Installation
Clone the repository (or extract the downloaded folder) and install the dependencies:
```bash
# Navigate into the project folder
cd /CNPM_Web

# Install all required npm packages
npm install
```

### 3. Environment Configuration
You need to set up the environment variables for the backend to connect to your database.
Create a new file named `.env` in the root directory of the project, and add the following keys:

```env
# The port the Express server will run on
PORT=5000

# Your MongoDB Connection String
# If using Atlas, it looks like: mongodb+srv://<username>:<password>@cluster0...
# MAKE SURE to URL-encode special characters in your password (e.g., # becomes %23)
MONGO_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net/smart_parking

# A secret key used to sign JWT authentication tokens (can be any random string)
JWT_SECRET=super_secret_jwt_key_12345
```

### 4. Database Seeding (Crucial Step)
Since this is a fresh setup, your database will be empty. We have provided a seed script that will automatically populate your MongoDB with the necessary mock data (users, 200 parking slots, policies, devices, and history logs) and create a default administrator account.

Run the following command to seed the database:
```bash
npm run seed
```
*Wait for the console to output `✅ Database seeded successfully!` before proceeding.*

### 5. Run the Application
Start both the React frontend and the Express backend simultaneously using concurrently:
```bash
npm run dev
```

The application will start, and you can view it in your browser at:
**`http://localhost:3000`**

---

## 🔐 Default Credentials

After seeding the database, you can log in to the web interface using the default administrator account:

- **Email:** `admin@hcmut.edu.vn`
- **Password:** `admin123`

---

## 📁 Project Structure

- `/src/frontend`: Contains the React UI components, pages, state management (`appStore.tsx`), and API communication layer (`api.ts`).
- `/src/backend`: Contains the Express server configuration, Mongoose models, REST controllers, and API routes.
- `/src/shared`: Shared TypeScript definitions used by both the frontend and backend.
- `seed.ts`: The script responsible for initializing the database structure.
