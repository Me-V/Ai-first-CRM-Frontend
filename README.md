# AI-First CRM - Frontend

A modern AI-powered Healthcare Professional (HCP) Customer Relationship Management (CRM) frontend built using Next.js.

## Features

- Log HCP interactions using a structured form
- AI-powered conversational interface
- Responsive UI with Tailwind CSS
- Redux Toolkit for state management
- Integration with FastAPI backend
- Real-time communication with LangGraph AI Agent
- Loading states and user-friendly notifications

---

## Tech Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Redux Toolkit
- Axios

---

## Project Structure

```
src/
│
├── app/
├── components/
├── services/
├── store/
├── types/
└── styles/
```

---

## Getting Started

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

The application will run at:

```
http://localhost:3000
```

---

## Backend Requirement

The frontend expects the FastAPI backend to be running at:

```
http://127.0.0.1:8000
```

---

## Main Features

- HCP Interaction Form
- AI CRM Assistant
- Save Interaction
- Chat-based Interaction
- Responsive Layout
- API Integration
- Loading Indicators
- Toast Notifications

---

## AI Workflow

```
User
   ↓
Next.js Frontend
   ↓
FastAPI Backend
   ↓
LangGraph Agent
   ↓
Groq LLM
   ↓
Selected Tool
   ↓
PostgreSQL
```

---

## Author

**Vasu Sharma**
