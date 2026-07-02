# 💬 RizzChat — Real-Time Group Chat Application and Photo Uploadind App

A full-stack real-time chat application built with the **MERN stack (MongoDB, Express, React, Node.js)** that lets multiple users chat together instantly using **WebSockets**, with support for **image sharing** via a dedicated media section powered by **Cloudinary**.

**🔗 Live Demo:** rizzchat-48924.web.app

---

## 📑 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [How It Works](#-how-it-works)
- [Project Status](#-project-status)
- [Screenshots](#-screenshots)
- [Getting Started](#️-getting-started)
- [Learning Outcomes](#-learning-outcomes)

---

## 🚀 Features

### 1. Real-Time Group Chat
- Multiple users can join and chat together simultaneously
- Messages delivered instantly using WebSockets (Socket.io)
- Live updates without page refresh

### 2. Photo Sharing
- Dedicated section for uploading and viewing photos
- Images stored and served via Cloudinary

### 3. Authentication
- User login and signup handled via **Firebase Authentication**
- Secure session management without building custom auth from scratch

### 4. Persistent History
- Chat messages are stored in MongoDB, so conversation history persists across sessions
- Users can revisit past conversations and shared images anytime, not just during an active session
---

## 🛠 Tech Stack

| Layer          | Technology                          |
|----------------|-------------------------------------|
| Frontend       | React.js                           |
| Backend        | Node.js, Express.js                |
| Database       | MongoDB                            |
| Real-time      | Socket.io (WebSockets)             |
| Media Storage  | Cloudinary                         |
| Auth           | Firebase Authentication            |

---

## ⚙️ How It Works

- Users connect to the app and join a shared chat room via a WebSocket connection
- Messages are broadcast in real time to all connected clients using Socket.io
- Photos are uploaded to Cloudinary and rendered in a separate gallery/media section, decoupled from the live chat feed
- *(Add any specific architecture detail — e.g. rooms, message persistence in MongoDB, etc.)*

---

## 📸 Screenshots

Click any screenshot to view it full-size.

### Chat Interface
User 1:
<img width="1533" height="718" alt="image" src="https://github.com/user-attachments/assets/8aae1bb8-8ec8-440c-b779-988aebdd753a" />

User 2:
<img width="1536" height="725" alt="image" src="https://github.com/user-attachments/assets/adc2b703-c206-4f8c-aa07-c498131fdeef" />


### Photo Upload Section
User 1:
<img width="1536" height="721" alt="image" src="https://github.com/user-attachments/assets/aa467194-8c2c-4272-ae25-04b62279f442" />

User 2:
<img width="1536" height="732" alt="image" src="https://github.com/user-attachments/assets/1f763f64-c6c2-402d-9ab3-14a22d4182b0" />

### Photo Upload Option Page
<img width="1536" height="733" alt="image" src="https://github.com/user-attachments/assets/00623ea9-0b92-4289-aa94-c70f973bf164" />

### Profile Page
<img width="1536" height="734" alt="image" src="https://github.com/user-attachments/assets/68ab3c5b-b9d0-4b9c-9e80-9fb10ef9d077" />

### Change Password Page
<img width="1536" height="739" alt="image" src="https://github.com/user-attachments/assets/7b51cde0-e899-4628-b8c2-75689403e104" />
<img width="1536" height="736" alt="image" src="https://github.com/user-attachments/assets/85659c0e-29fb-4d7b-8e71-84ede3589954" />

### Delete Account Page
<img width="1536" height="729" alt="image" src="https://github.com/user-attachments/assets/a61cd4e8-5ced-46f2-83c4-f56a0491fe35" />
<img width="1536" height="730" alt="image" src="https://github.com/user-attachments/assets/80463e24-3e20-4da5-8a52-bee3a05637ba" />

---

## 💡 Learning Outcomes

Building this project strengthened my understanding of:
- Real-time bidirectional communication using WebSockets (Socket.io)
- MERN stack architecture and client-server integration
- Cloud-based media storage and handling with Cloudinary
