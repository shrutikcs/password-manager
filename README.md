# PassOP - Your Personal Password Manager

 <!-- It's highly recommended to replace this with a screenshot or GIF of your application! -->

## 📖 Overview

PassOP is a secure and intuitive password manager built with the MERN stack. It provides a user-friendly interface to store, manage, and retrieve your website credentials, ensuring you never have to remember a password again. This project demonstrates a full-stack application with a React frontend, a Node.js/Express backend, and a MongoDB database for persistent storage.

**Live Demo:** [Link to your deployed application] <!-- Add your live demo link here if you have one -->

---

## ✨ Features

- **Secure Credential Storage:** Save website URLs, usernames, and passwords in a secure database.
- **CRUD Functionality:** Full capabilities to **C**reate, **R**ead, **U**pdate, and **D**elete your saved passwords.
- **One-Click Copy:** Easily copy usernames and passwords to the clipboard.
- **Responsive Design:** A clean and modern UI that works seamlessly on both desktop and mobile devices.
- **Toast Notifications:** User-friendly notifications for actions like saving or copying credentials.

---

## 🛠️ Tech Stack

- **Frontend:**
  - [React](https://reactjs.org/)
  - [Vite](https://vitejs.dev/)
  - [Tailwind CSS](https://tailwindcss.com/)
- **Backend:**
  - [Node.js](https://nodejs.org/)
  - [Express](https://expressjs.com/)
  - [MongoDB](https://www.mongodb.com/)
  - [Mongoose](https://mongoosejs.com/)
  - [CORS](https://www.npmjs.com/package/cors)
- **Development:**
  - [Git & GitHub](https://github.com/)
  - [VS Code](https://code.visualstudio.com/)

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/en/download/) (which includes npm)
- [MongoDB](https://www.mongodb.com/try/download/community) installed and running on your local machine.

### Installation

1.  **Clone the repository:**
    ```sh
    git clone <repository-url>
    cd passop
    ```

2.  **Install Frontend Dependencies:**
    ```sh
    npm install
    ```

3.  **Install Backend Dependencies:**
    ```sh
    cd backend
    npm install
    ```

4.  **Create a `.env` file** in the `backend` directory and add your MongoDB connection string:
    ```env
    MONGO_URI=mongodb://localhost:27017/passop
    ```

### Running the Application

1.  **Start the Backend Server:**
    - Navigate to the `backend` directory and run:
    ```sh
    node server.js
    ```
    The server will start on `http://localhost:3000`.

2.  **Start the Frontend Development Server:**
    - In a new terminal, navigate to the root directory and run:
    ```sh
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

---
