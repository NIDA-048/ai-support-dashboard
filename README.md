# Prodify AI - AI Support Dashboard

An AI-powered productivity and support dashboard built with Next.js, TypeScript, Prisma, PostgreSQL, and Gemini AI.

## Overview

Prodify AI is a modern AI support dashboard that helps users manage tasks, projects, reminders, calendar events, and interact with an AI assistant.

The project focuses on combining productivity tools with an AI chat assistant inside a clean and responsive dashboard interface.

---

# Features

## Authentication

- User registration and login system
- JWT based authentication
- Secure cookie session handling
- User profile fetching

---

## Dashboard

Created a complete dashboard UI inspired by modern SaaS designs.

Dashboard includes:

- Welcome hero section
- Task management cards
- Project overview
- Goals section
- Calendar events
- Reminders
- Notifications

---

## Task Management

Users can:

- Create tasks
- View tasks
- Manage task status
- Track productivity progress

---

## Calendar & Events

Implemented:

- Calendar module
- Create events manually
- Display scheduled events
- Connect events with reminders

---

## Reminders System

Users can:

- Add reminders
- View reminders
- Delete reminders
- Manage notifications

---

# Prodify AI Chat Assistant

Integrated AI-powered chat support.

Features:

- Real-time AI responses
- Quick question suggestions
- Markdown formatted responses
- Chat-style interface
- AI assistant UI

Example:

User asks:

"How can I manage my tasks?"

AI provides structured answers with:

- Headings
- Bullet points
- Numbered lists

---

# Technologies Used

## Frontend

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Shadcn UI
- Lucide Icons

---

## Backend

- Next.js App Router API Routes
- Prisma ORM
- PostgreSQL Database
- JWT Authentication

---

## AI Integration

- Google Gemini API
- AI chat generation
- Markdown response rendering

---

# Project Structure
src
│
├── app
│ ├── dashboard
│ │ ├── chat
│ │ ├── calendar
│ │ └── reminders
│ │
│ ├── api
│ │ ├── auth
│ │ └── chat
│
├── components
│ ├── dashboard
│ ├── chat
│ └── ui
│
├── lib
│
└── prisma
└── schema.prisma


---

# Database Models

Implemented Prisma models:

- User
- Chat
- Message
- Task
- Project
- Event
- Reminder
- Notification

---

# Development Process

## Phase 1 - UI Development

Created dashboard interface:

- Sidebar
- Navbar
- Hero section
- Cards layout
- Responsive design

---

## Phase 2 - Backend Development

Added:

- Database connection
- Prisma schema
- Authentication APIs
- User management

---

## Phase 3 - Productivity Modules

Developed:

- Tasks
- Projects
- Calendar
- Reminders
- Notifications

---

## Phase 4 - AI Assistant

Integrated Gemini AI:

- Created chat API
- Connected frontend with backend
- Added AI response handling
- Added quick prompts
- Added markdown formatting

---

# Installation

Clone repository:

```bash
git clone YOUR_REPOSITORY_URL

Future Improvements
Save AI chat history
Previous conversations
Voice assistant
Team support dashboard
AI task automation


Author

Nida

Full Stack Developer Intern Project