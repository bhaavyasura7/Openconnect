# Open_Chat 💬

A **fast, secure real-time messaging app** with end-to-end encryption, video calls, and group chats.

---

## ⚡ Quick Start

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- Cloudinary account (for media)

### Setup
```bash
# Clone & install
git clone https://github.com/bhaavyasura7/Open_Chat.git
cd Open_Chat
npm run install:all

# Setup env files
# server/.env
PORT=4000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5174
CLOUDINARY_CLOUD_NAME=your_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret

# client/.env
VITE_API_URL=http://localhost:4000
VITE_GOOGLE_CLIENT_ID=your_google_client_id

# Run
npm run dev
```

---

## ✨ Features

✅ **🔒 End-to-End Encryption** – All 1-on-1 chats encrypted with AES-GCM  
✅ **📞 Video & Audio Calls** – WebRTC peer-to-peer calling  
✅ **⚡ Real-time Messages** – Instant delivery with typing indicators  
✅ **👥 Group Chats** – Create groups, manage admins  
✅ **🟢 Online Status** – See who's active + last seen  
✅ **📸 Media Sharing** – Upload images & files instantly  
✅ **🚫 Block Users** – Privacy control  
✅ **🔍 Search** – Find messages in chats  
✅ **📊 Polls** – Quick group voting  
✅ **🔐 Google OAuth** – Secure login  

---

## 🛠️ Tech Stack

**Frontend:** React, Vite, Socket.io  
**Backend:** Node.js, Express, Socket.io  
**Database:** MongoDB, Redis (optional)  
**Security:** JWT, Web Crypto API, Google OAuth  
**Media:** Cloudinary  

---

## 📂 Project Structure

```
server/src/
├── config/        → Database & external services
├── controllers/   → Business logic
├── models/        → Mongoose schemas
├── routes/        → API endpoints
├── sockets/       → Real-time events & WebRTC
└── middleware/    → Auth & file upload

client/src/
├── api/           → Backend calls
├── components/    → React components
├── context/       → Global state
├── pages/         → Main views
└── utils/         → Helper functions
```

---

## 📜 License
MIT License – Built with ❤️ by [Bhaavya Sura](https://github.com/bhaavyasura7)