# ◈ CineFind — Movie Search App

A sleek, cinematic movie search application built with React, Vite, and the OMDb API. Search millions of movies, series, and episodes with full pagination, detailed movie pages, and a refined dark UI.

![CineFind Preview](https://via.placeholder.com/1200x600/0a0a0f/e8b86d?text=CineFind+Movie+Search)

---

## ✨ Features

- 🔍 **Live Movie Search** — Search the entire OMDb database by title
- 🎬 **Type Filtering** — Filter results by Movies, Series, or Episodes
- 📄 **Pagination** — Navigate through all results (10 per page)
- 🎞️ **Movie Detail Page** — Full info: plot, cast, ratings (IMDb / RT / Metacritic), box office, awards
- ⚡ **Loading Skeletons** — Smooth skeleton UI while fetching data
- ❌ **Error Handling** — Clear, graceful error messages with retry
- 📱 **Fully Responsive** — Works beautifully on mobile, tablet, and desktop
- 🌙 **Cinematic Dark Theme** — Custom design with ambient backdrop blur on detail pages
- 🎯 **React Router v6** — Client-side routing with nested layouts
- 🔄 **Stale Request Cancellation** — Prevents race conditions on rapid searches

---

## 📁 Project Structure

```
movie-search-app/
├── public/
├── src/
│   ├── components/
│   │   ├── Layout.jsx           # App shell with header & footer
│   │   ├── Layout.module.css
│   │   ├── SearchBar.jsx        # Search input + type filter chips
│   │   ├── SearchBar.module.css
│   │   ├── MovieCard.jsx        # Grid card with poster & hover overlay
│   │   ├── MovieCard.module.css
│   │   ├── Pagination.jsx       # Smart page navigation with ellipsis
│   │   ├── Pagination.module.css
│   │   ├── SkeletonGrid.jsx     # Loading skeleton grid
│   │   ├── SkeletonGrid.module.css
│   │   ├── ErrorMessage.jsx     # Error display with retry
│   │   └── ErrorMessage.module.css
│   ├── hooks/
│   │   └── useMovieSearch.js    # Custom hook: search state, pagination, cancellation
│   ├── pages/
│   │   ├── SearchPage.jsx       # Home / search results page
│   │   ├── SearchPage.module.css
│   │   ├── MovieDetailPage.jsx  # Full movie detail page
│   │   ├── MovieDetailPage.module.css
│   │   ├── NotFoundPage.jsx     # 404 page
│   │   └── NotFoundPage.module.css
│   ├── utils/
│   │   └── omdb.js              # OMDb API functions
│   ├── styles/
│   │   └── global.css           # CSS variables, resets, animations
│   ├── App.jsx                  # Route definitions
│   └── main.jsx                 # Entry point
├── .env.example                 # Environment variable template
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- A free **OMDb API key** — [get one here](https://www.omdbapi.com/apikey.aspx)

---

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/movie-search-app.git
cd movie-search-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Add Your API Key

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Open `.env` and replace the placeholder with your actual key:

```env
VITE_OMDB_API_KEY=your_actual_api_key_here
```

> **How to get a free OMDb API key:**
> 1. Go to [https://www.omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx)
> 2. Select the **FREE** tier (1,000 requests/day)
> 3. Enter your email and submit
> 4. Check your email and **activate** the key
> 5. Copy the key into your `.env` file

> ⚠️ **Never commit your `.env` file.** It is already listed in `.gitignore`.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📦 Build for Production

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## 🎮 Usage

1. **Search** — Type any movie, series, or episode title into the search bar and press Search or hit Enter
2. **Filter** — Use the All / Movies / Series / Episodes chips to narrow results
3. **Browse** — Navigate pages using the pagination controls at the bottom
4. **Details** — Click any card to view the full movie detail page
5. **Quick searches** — Click the suggested titles on the home screen to get started

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI library |
| Vite 5 | Build tool & dev server |
| React Router v6 | Client-side routing |
| CSS Modules | Scoped component styles |
| OMDb API | Movie database |

No external UI libraries — custom-built components throughout.

---

## 🔮 Future Improvements

- [ ] **Favorites / Watchlist** — Save movies to localStorage with a heart button
- [ ] **Search History** — Remember recent queries across sessions
- [ ] **Advanced Filters** — Filter by year range, IMDb rating, genre
- [ ] **Debounced Live Search** — Show results as the user types
- [ ] **Infinite Scroll** — Alternative to pagination
- [ ] **Dark/Light Mode Toggle** — User preference with system detection
- [ ] **Share URLs** — Encode search query and page in the URL for shareable links
- [ ] **PWA Support** — Installable app with offline caching
- [ ] **Trailer Integration** — Embed YouTube trailers via YouTube API
- [ ] **Similar Movies** — Recommend related titles using genre/actor matching
- [ ] **Unit Tests** — Jest + React Testing Library for components and hooks
- [ ] **i18n** — Multi-language support

---

## 📄 License

MIT © 2024 — free to use, modify, and distribute.

---

> Movie data provided by [OMDb API](https://www.omdbapi.com). Ratings data from IMDb, Rotten Tomatoes, and Metacritic.
