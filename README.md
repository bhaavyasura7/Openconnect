# OpenConnect

A production-ready, real-time messaging platform engineered for secure communication and high performance. It delivers end-to-end encrypted private chats, peer-to-peer WebRTC voice and video calling, and a responsive modern interface.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [System Architecture](#system-architecture)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Running Locally](#running-locally)
- [Project Structure](#project-structure)
- [Database Design](#database-design)

---

## Features

- **End-to-End Encryption (E2EE):** One-on-one private chats are secured using the AES-GCM algorithm. Encryption keys are generated locally in the browser and never transmitted to the server.
- **WebRTC Video and Audio Calls:** Low-latency, peer-to-peer voice and video calls with integrated signaling.
- **Real-time Messaging:** Instant message delivery via Socket.io, including typing indicators, delivery receipts, and read receipts.
- **Dynamic Group Chats:** Create and manage group conversations with admin roles, custom avatars, and member management.
- **Secure Authentication:** Google OAuth 2.0 integration with JWT-based session management.
- **Rich Media Sharing:** Share images, documents, and files with Cloudinary-backed storage and delivery.
- **Presence and Last Seen:** Real-time online status and precise last-seen timestamps.
- **Privacy Controls:** Block or unblock users to control interactions.
- **In-Chat Search:** Full-text search within conversations for quick information retrieval.
- **Interactive Polls:** Built-in polling support for group decision-making.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite, TailwindCSS, Framer Motion, Socket.io Client |
| Backend | Node.js, Express, Socket.io Server |
| Database | MongoDB (Mongoose ODM) |
| Caching | Redis (optional, for horizontal scaling) |
| Media | Cloudinary |
| Auth | Google OAuth 2.0, JWT |
| Real-time | Socket.io, WebRTC |

---

## System Architecture

```mermaid
graph TD
    subgraph Client_Side [Frontend: React and Vite]
        UI[User Interface]
        Crypto[Web Crypto API: E2EE]
        SIO_C[Socket.io Client]
    end

    subgraph External_Services [Third-Party APIs]
        G_OAuth[Google OAuth 2.0]
        Cloud[Cloudinary: Media Hosting]
    end

    subgraph Server_Side [Backend: Node.js and Express]
        API[RESTful API]
        SIO_S[Socket.io Server]
        Auth_M[JWT Auth Middleware]
        Signaling[WebRTC Signaling]
    end

    subgraph Data_Layer [Storage and Persistence]
        MDB[(MongoDB: User and Chat Data)]
        Redis[(Redis: Optional Scalability)]
    end

    UI <--> Crypto
    UI <--> SIO_C
    SIO_C <--> SIO_S
    UI <--> API
    API <--> Auth_M
    API <--> MDB
    SIO_S <--> MDB
    SIO_S <--> Signaling
    SIO_S <--> Redis
    UI -- Auth Request --> G_OAuth
    UI -- File Upload --> Cloud
    API -- Media URL --> Cloud
```

---

## Getting Started

### Prerequisites

- Node.js 18 or higher
- MongoDB (local instance or MongoDB Atlas)
- Redis (optional, required only for horizontal scaling)
- Cloudinary account (for media storage)
- Google OAuth 2.0 credentials (for authentication)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/bhaavyasura7/Open_Chat.git
   cd Open_Chat
   ```

2. Install dependencies for both server and client:
   ```bash
   npm run install:all
   ```

3. (Optional) Start MongoDB via Docker:
   ```bash
   docker-compose up -d
   ```

### Environment Variables

Create `.env` files in the `server` and `client` directories.

**Server (`server/.env`):**
```env
PORT=4000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5174

# Optional: Cloudinary Config
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

**Client (`client/.env`):**
```env
VITE_API_URL=http://localhost:4000
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

### Running Locally

Start both the server and client in development mode:
```bash
npm run dev
```

Alternatively, start them individually:
```bash
npm run dev:server
npm run dev:client
```

---

## Project Structure

### Backend (`server/src/`)

```
server/src/
├── config/              # External service configurations (Cloudinary, Redis, database)
├── controllers/         # Business logic for authentication, chats, messages, and calls
├── middleware/          # JWT authentication and file upload (Multer) logic
├── models/              # Mongoose schemas for User, Chat, Message, and Call entities
├── routes/              # REST API endpoint definitions
├── sockets/             # Real-time event handlers and WebRTC signaling logic
└── index.js             # Application entry point
```

### Frontend (`client/src/`)

```
client/src/
├── api/                 # Centralized HTTP client for backend communication
├── components/          # Reusable UI components (ChatWindow, Sidebar, CallView, etc.)
├── context/             # Global state management (Auth, Socket, Crypto, Theme)
├── pages/               # Top-level application views (Landing, ChatApp, Login)
├── utils/               # Helper functions, including E2EE encryption logic
├── App.jsx              # Route definitions
└── main.jsx             # Frontend entry point
```

---

## Database Design

```mermaid
erDiagram
    USER }o--o{ CHAT : "participates in"
    CHAT ||--o{ MESSAGE : "contains"
    USER ||--o{ MESSAGE : "sends"

    CHAT ||--o{ CALL : "call_history"
    USER ||--o{ CALL : "initiates (caller)"
    USER ||--o{ CALL : "receives (callee)"

    MESSAGE }o--o{ USER : "delivered_to"
    MESSAGE }o--o{ USER : "read_by"
    MESSAGE }o--o{ USER : "voted_in_poll"
    USER ||--o{ USER : "blocks"

    CHAT ||--o| MESSAGE : "last_message (ref)"
```
