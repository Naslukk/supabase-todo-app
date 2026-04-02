# React + Supabase Todo App

A beautiful, modern, and minimalist Todo application built with React, Vite, TypeScript, and Supabase.

## Features

- **User Authentication**: Secure sign-up, login, and protected routes using Supabase Auth.
- **Task Management**: Create, read, update, and delete (CRUD) tasks efficiently.
- **Real-time Sync**: Fetch and manage tasks securely tied to your individual user profile.
- **Modern UI**: Designed with a sleek dark mode theme, using neon green accents (`#00FF82`) for a premium look and feel.
- **Responsive Design**: Fully responsive and tailored for different screen sizes.

## Tech Stack

- **Frontend Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS (v4) + Vanilla CSS
- **UI Components:** Ant Design, React Icons
- **Backend & Auth:** Supabase
- **Routing:** React Router v6

## Getting Started

### Prerequisites

- Node.js (v18+)
- pnpm / npm / yarn
- A [Supabase](https://supabase.com/) project to use for backend logic

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd Todo_app
   ```

2. **Install dependencies:**
   Using pnpm (recommended for this project):
   ```bash
   pnpm install
   ```

3. **Environment Setup:**
   Create a `.env` file in the root of your project (`Todo_app/.env`) and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Start the development server:**
   ```bash
   pnpm run dev
   ```

5. **Open your browser:**
   Navigate to `http://localhost:5173`.

## Folder Structure

- `/src/components`: Reusable UI components like `Navbar`, `AddTodo`, `EditTodoModal`.
- `/src/pages`: Application views such as `Home` (Dashboard/Hero view), `Tasks`, `Login`, and `Signup`.
- `/src/routes`: Route configurations and navigational guards (`AppRoutes`, `ProtectedRoute`, `PublicRoute`).
- `/src/context`: React Context providers (e.g., `AuthContext` for tracking user sessions).
- `/src/lib`: Utilities and client initializers (e.g., `supabaseClient.ts`).

## Available Scripts

- `pnpm run dev`: Starts the development server.
- `pnpm run build`: Compiles TypeScript and builds the app for production.
- `pnpm run lint`: Runs ESLint to check for code quality issues.
- `pnpm run preview`: Locally preview the production build.
