# OpenConnect 🚀

OpenConnect is a premium, high-performance real-time messaging platform built for security and seamless communication. It features End-to-End Encryption (E2EE) for private chats, high-quality WebRTC voice/video calls, and a sleek, modern UI.

![NeuroChat Preview](https://github.com/DevLikhith5/OpenConnect/raw/main/client/public/favicon.svg)

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or above)
- **MongoDB** (Local or Atlas)
- **Redis** (Optional, for horizontal scaling)
- **Cloudinary Account** (For media storage)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/bhaavyasura7/Open_Chat.git
   cd Open_Chat
   ```

2. **Install dependencies:**
   ```bash
   npm run install:all
   ```

3. **Environment Setup:**
   Create a `.env` file in the `server` directory and `client` directory.

   **Server `.env`:**
   ```env
   PORT=4000
   MONGODB_URI=your_mongodb_uri
   JWT_SECRET=your_jwt_secret
   CLIENT_URL=http://localhost:5174
   # Optional: Cloudinary Config
   CLOUDINARY_CLOUD_NAME=your_name
   CLOUDINARY_API_KEY=your_key
   CLOUDINARY_API_SECRET=your_secret
   ```

   **Client `.env`:**
   ```env
   VITE_API_URL=http://localhost:4000
   VITE_GOOGLE_CLIENT_ID=your_google_client_id
   ```

4. **Run the application:**
   ```bash
   npm run dev
   ```

---

## ✨ Key Features

OpenConnect is packed with advanced features designed for modern communication needs:

*   **🔒 End-to-End Encryption (E2EE):** All 1-on-1 private chats are secured using the AES-GCM algorithm. Encryption keys are generated locally in the browser and never leave your device, ensuring total privacy.
*   **📞 WebRTC Video & Audio Calls:** Experience crystal-clear, low-latency voice and video calls. The platform uses WebRTC for direct peer-to-peer media streaming.
*   **⚡ Real-time Messaging:** Powered by Socket.io, messages are delivered instantly. Includes modern chat essentials like typing indicators, delivery receipts, and "seen" ticks.
*   **👥 Dynamic Group Chats:** Create and manage group conversations effortlessly. Promote members to Admins, customize group avatars, and collaborate at scale.
*   **🛡️ Secure Authentication:** Seamless and secure login experience with Google OAuth 2.0 integration and JWT-based session management.
*   **📸 Rich Media Sharing:** Share images, documents, and files instantly. Features integrated Cloudinary support for high-speed media delivery.
*   **🟢 Presence & Last Seen:** Stay informed about your contacts' availability with real-time "Online" status and precise "Last Seen" timestamps.
*   **🚫 Privacy Controls:** Take control of your interactions by blocking or unblocking users as needed.
*   **🔍 Advanced In-Chat Search:** Quickly find specific information using the full-text search feature available within every conversation.
*   **📊 Interactive Polls:** Facilitate group decision-making with the built-in polling feature.

---

## 🛠️ Technical Architecture

The architecture of OpenConnect is designed for low latency and high security. It follows a decoupled full-stack pattern with a persistent real-time connection.

### System Flowchart

```mermaid
graph TD
    subgraph Client_Side [Frontend: React & Vite]
        UI[User Interface]
        Crypto[Web Crypto API: E2EE]
        SIO_C[Socket.io Client]
    end

    subgraph External_Services [Third-Party APIs]
        G_OAuth[Google OAuth 2.0]
        Cloud[Cloudinary: Media Hosting]
    end

    subgraph Server_Side [Backend: Node.js & Express]
        API[RESTful API]
        SIO_S[Socket.io Server]
        Auth_M[JWT Auth Middleware]
        Signaling[WebRTC Signaling]
    end

    subgraph Data_Layer [Storage & Persistence]
        MDB[(MongoDB: User & Chat Data)]
        Redis[(Redis: Optional Scalability)]
    end

    %% Flow Connections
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

## 📂 Project Structure

### Backend (`server/src/`)
*   **`config/`**: External service (Cloudinary, Redis) and database configurations.
*   **`controllers/`**: Business logic for Auth, Chats, Messages, and Calls.
*   **`middleware/`**: JWT authentication and file upload (Multer) logic.
*   **`models/`**: Mongoose schemas for User, Chat, Message, and Call.
*   **`routes/`**: API endpoint definitions.
*   **`sockets/`**: Real-time event handling and WebRTC signaling.
*   **`index.js`**: Main server entry point.

### Frontend (`client/src/`)
*   **`api/`**: Centralized fetch wrapper for backend communication.
*   **`components/`**: Reusable UI blocks like ChatWindow, Sidebar, and CallView.
*   **`context/`**: Global state management (Auth, Socket, Crypto, Theme).
*   **`pages/`**: Primary application views (Landing, ChatApp, Login).
*   **`utils/`**: Helper functions including E2EE encryption logic.
*   **`App.jsx`**: Main application routing.
*   **`main.jsx`**: Frontend entry point.

---

## 🗄️ Database Design (ER Diagram)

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

---

## 📜 License
This project is licensed under the MIT License.

Built with ❤️ by [Bhaavya Sura](https://github.com/bhaavyasura7)
