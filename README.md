# 🎬 Movie App

> Discover and search millions of movies in real-time, powered by TMDB API with trending analytics tracked by Appwrite.

![Built with React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss)
![Appwrite](https://img.shields.io/badge/Appwrite-22-FD366E?style=for-the-badge&logo=appwrite)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite)

---

## ✨ Features

- 🔍 **Real-Time Search** — Search millions of movies as you type with 700ms debouncing to minimize API calls
- 🎥 **Browse Popular Movies** — Homepage automatically shows the most popular movies when no search is active
- 📊 **Trending Tracker** — Every search is recorded in Appwrite. Movies searched the most bubble up to the Trending section
- 🃏 **Movie Cards** — Each result shows a poster, star rating, language, and release year
- ⚡ **Lightning Fast** — Built with Vite + React 19 for instant hot reloading and blazing-fast performance
- 📱 **Fully Responsive** — Grid layout adapts from mobile (1 column) to desktop (4 columns)

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI Framework |
| **Vite 7** | Build Tool & Dev Server |
| **Tailwind CSS 4** | Styling |
| **TMDB API** | Movie data & poster images |
| **Appwrite** | Backend database for trending analytics |
| **react-use** | `useDebounce` hook for search optimization |

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/raflimulyarahman/Movie-App.git
cd Movie-App
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the **root** of the project:

```env
# TMDB — Get your Read Access Token from https://www.themoviedb.org/settings/api
VITE_TMDB_API_KEY=your_tmdb_read_access_token_here

# Appwrite — Get these from your Appwrite project dashboard
VITE_APPWRITE_PROJECT_ID=your_project_id
VITE_APPWRITE_DATABASE_ID=your_database_id
VITE_APPWRITE_TABLE_ID=your_collection_id
```

> **Note:** The TMDB key must be the **API Read Access Token** (the long JWT-like one), not the short API Key.

### 4. Set up Appwrite Database

In your Appwrite project, create a **Database → Table (Collection)** with the following columns (attributes):

| Column Name | Type | Required |
|---|---|---|
| `search_term` | String (1000) | ✅ |
| `count` | Integer (default: 1) | ✅ |
| `movie_id` | Integer | ✅ |
| `poster_url` | URL | ✅ |

Make sure to set **Permissions** to allow **Any** role to **Create, Read, and Update**.

### 5. Run the app

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Search.jsx       # Search input with controlled state
│   ├── MovieCard.jsx    # Individual movie card (poster, rating, year)
│   └── Spinner.jsx      # Loading spinner animation
├── appwrite.js          # Appwrite SDK integration (search tracking & trending)
├── App.jsx              # Main app logic (state, fetching, layout)
└── index.css            # Global styles & Tailwind design tokens
```

---

## 🔑 Key Concepts Used

- **Controlled Components** — Search input state is managed in React
- **Debouncing** — `useDebounce` delays API calls until the user stops typing
- **Lifting State Up** — `searchTerm` state lives in `App.jsx` and is passed down as props
- **Async/Await** — All API calls use modern async patterns with try/catch/finally
- **Appwrite SDK v22** — Migrated from deprecated Document-based APIs to the modern **Row-based API** (`listRows`, `createRow`, `updateRow`) using object-based arguments.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
