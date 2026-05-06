# NexusNode

A real-time community application to connect people worldwide through shared interests — built with Next.js, Prisma, Socket.IO, and Tailwind CSS.

## Features

- **User Authentication** — Sign up, login, profile management with NextAuth.js
- **Community Servers** — Create and join servers organized around topics
- **Channels** — Text, Voice, and Video channel types within each server
- **Real-Time Messaging** — Instant messaging powered by Socket.IO
- **Friend System** — Send/accept friend requests, manage friends list
- **Direct Messages** — 1:1 conversations between users
- **Member Management** — Role-based permissions (Admin, Moderator, Guest)
- **Invite System** — Unique invite links to join servers
- **Responsive Design** — Works across desktop, tablet, and mobile
- **Dark/Light Mode** — Automatic theme based on system preference

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16, React, TypeScript |
| Styling | Tailwind CSS |
| Database | SQLite + Prisma ORM |
| Auth | NextAuth.js (Credentials) |
| Real-Time | Socket.IO |
| State | Zustand |
| HTTP | Axios |

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repo
git clone https://github.com/Hashir8486/nexus-node.git
cd nexus-node

# Install dependencies
npm install

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# Start the development server
npm run dev
```

### Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"
```

### Running the Socket.IO Server

```bash
npx tsx socket-server.ts
```

The Next.js app runs on `http://localhost:3000` and the Socket.IO server on `http://localhost:3001`.

## Project Structure

```
src/
├── app/
│   ├── (auth)/           # Login & Register pages
│   ├── (main)/           # Main app (servers, channels, friends)
│   ├── api/              # API routes
│   └── invite/           # Invite code handler
├── components/
│   ├── chat/             # Chat messages, input, header
│   ├── modals/           # Create server, invite, channel modals
│   ├── navigation/       # Server list sidebar
│   ├── providers/        # Auth, Socket, Modal providers
│   ├── server/           # Server sidebar, channels, members
│   └── ui/               # Reusable UI components
├── hooks/                # Custom React hooks
├── lib/                  # Database, auth, utilities
└── types/                # TypeScript type definitions
```

## Team

- **Peeyush Madaan** — Frontend design, UI/UX, React components
- **Mohd Hashir Siddiqui** — Full-stack development, UI/UX, user experience

## License

This project is part of a B.Tech Minor Project at JECRC University, Jaipur.
