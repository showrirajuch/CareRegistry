# CareRegistry - Next-Gen Customer Support Hub

CareRegistry is a production-ready, feature-rich **Customer Care Registry** web application built on the MERN (MongoDB, Express, React, Node) stack. It streamlines the customer ticketing lifecycle—allowing clients to raise tickets with attachments, tracking resolutions through visual timelines, enabling agent logs, and compiling administrative analytics.

---

## Key Features

- **Multi-Role Security & Identity**: Structured role-based authorization supporting **Customer**, **Agent**, and **Admin** panels with secure JWT Cookie authentication and Bcrypt hashing.
- **Tailwind CSS v4 Dark & Light Theme System**: Features custom `@variant` configurations in Tailwind CSS v4, supporting synchronized class-based theme toggles across all landing pages and dashboards.
- **Offline DB Auto-Fallback**: Integrated resilience layer that instantly detects if the local MongoDB daemon is offline, automatically routing all transactions (auth, ticket creation, comments, files) to a persistent JSON-file database (`Server/uploads/mock_db.json`) with populated model emulations.
- **Interactive Ticket Timelines**: A visually rich timeline showcasing the lifecycles of complaints (Pending ➜ Assigned ➜ In Progress ➜ Resolved ➜ Closed).
- **Communication Logs**: Discussion channels allowing clients and resolving agents to message directly on the ticket.
- **Attachment Processing**: Supports multiple file uploads (images, PDFs, documents, or ZIP files up to 5MB) via a structured `multer` engine.

---

## Technology Stack

### Frontend
- **React 19 (Vite)**
- **Tailwind CSS v4** (Custom class variants)
- **React Router DOM** (Conditional layout wrapping)
- **React Hook Form** (Form validation state)
- **Axios** (With interceptors and token caching)
- **React Icons** (Heroicons outline sets)

### Backend
- **Node.js & Express.js**
- **MongoDB & Mongoose**
- **JWT & bcryptjs**
- **Multer** (Multipart attachment streams)
- **Express Validator** (Server-side validation)

---

## Directory Structure

```text
Customer-Care/
│
├── Client/                      # React Frontend (Vite)
│   ├── src/
│   │   ├── components/          # Reusable layouts: Navbar, Footer, Sidebar
│   │   ├── context/             # Global Theme & Auth Context Provider states
│   │   ├── hooks/               # Custom hooks (useTheme, useAuth)
│   │   ├── layouts/             # Responsive panel shell layouts per role
│   │   ├── pages/               # Views: Authentication, Customer, Agent, Admin
│   │   └── services/            # Axios API config with interceptor guards
│   └── package.json
│
└── Server/                      # Express Backend
    ├── src/
    │   ├── config/              # MongoDB connection hooks
    │   ├── controllers/         # MVC Controller handlers
    │   ├── middleware/          # JWT, Role Guards, Multer, Error Handlers
    │   ├── models/              # Mongoose Data Schemas
    │   ├── routes/              # Express REST Endpoints
    │   ├── services/            # Local JSON mock db fallbacks
    │   └── utils/               # Token generators
    ├── uploads/                 # Local uploads storage directory
    └── package.json
```

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+ recommended)
- [MongoDB](https://www.mongodb.com/) *(Optional: CareRegistry automatically launches mock JSON database file-handling if MongoDB is offline)*

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/showrirajuch/CareRegistry.git
   cd CareRegistry
   ```

2. **Frontend Setup:**
   ```bash
   cd Client
   npm install
   npm run dev
   ```

3. **Backend Setup:**
   ```bash
   cd ../Server
   npm install
   # Create a .env file containing:
   # PORT=5000
   # MONGO_URI=mongodb://127.0.0.1:27017/careregistry
   # JWT_SECRET=your_super_jwt_secret_key
   # JWT_EXPIRE=30d
   npm start
   ```

4. **Access the application:**
   Open [http://localhost:5173/](http://localhost:5173/) in your web browser.
