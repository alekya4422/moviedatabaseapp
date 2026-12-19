# movieDB — React & Redux Movie Explorer

A responsive movie discovery web application built with React, Redux Toolkit, React Router, and the TMDB API.

## Features

- **Global Navbar**: Brand title `movieDB`, navigation links for **Popular** (`/`), **Top Rated** (`/top-rated`), and **Upcoming** (`/upcoming`), plus a movie search bar and search button.
- **Movie Catalog Pages**: Responsive multi-row, multi-column grids for Popular, Top Rated, and Upcoming movies with pagination, poster image, title, rating, and **View Details** button.
- **Single Movie Details Page** (`/movie/:id`):
  - **Movie Details Section**: Title, poster, backdrop, rating, duration, genres, release date, and overview.
  - **Cast Details Section**: Responsive grid of cast members displaying profile image, original name, and character name.
- **Searched Movies Page** (`/search`): Displayed when a search is initiated from the navbar, complete with pagination and empty-state handling.
- **State Management**: Powered by Redux Toolkit (`@reduxjs/toolkit` & `react-redux`).

## Setup & TMDB API Key

1. Generate a free v3 API key at [TMDB API Settings](https://www.themoviedb.org/settings/api).
2. Copy `.env.example` to `.env` and set your key:
   ```env
   VITE_TMDB_API_KEY=your_actual_tmdb_api_key
   ```
   *(Alternatively, if `.env` is not configured—such as in a fresh CodeSandbox preview—you can paste your TMDB API key directly into the in-app prompt, which saves it to `localStorage`.)*
3. Install dependencies and run:
   ```bash
   npm install
   npm run dev
   ```

## Production Build

```bash
npm run build
```

