# 🎬 CineVault

CineVault is a responsive movie discovery website. Search any movie by title and explore its poster, rating, plot, cast, genre and more. Movie data comes from the [OMDb API](https://www.omdbapi.com/).

## ✨ Features

- 🔎 Search any movie by title
- 🎞️ Movie cards with poster, title and release year
- 📄 Detail page with plot, rating, runtime, genres, director, writer, actors, language and country
- 🔗 Direct link to the movie on IMDb
- 🌑 Dark, cinematic theme built with Tailwind CSS
- 📱 Fully responsive (mobile, tablet and desktop)
- ℹ️ About and Contact sections with a footer linked across both pages
- ⏳ Loading spinner, error messages and "No Poster" fallback

## 🛠️ Tech Stack

- HTML5
- Tailwind CSS (CDN)
- JavaScript (ES6, Fetch API, async/await)
- OMDb API

## 📁 Project Structure

```
CineVault/
├── index.html          # Home page (search, About, Contact)
├── index.js            # Search logic and movie cards
├── movie-detail.html   # Movie detail page
├── movie-detail.js     # Fetches and shows movie details
├── config.example.js   # Template for your API key
├── config.js           # Your real API key (ignored by Git)
├── index.css           # (optional) legacy styles
└── .gitignore
```

## 🔐 About the API Key

`config.js` is listed in `.gitignore`, so the key is not uploaded to GitHub. Because this is a frontend-only project, the key is still visible in the browser when the site runs. For a production setup, call the API through a serverless function and store the key in environment variables.

## 📸 Screenshots

### Home Page
![screenshots/home.png](screenshots/home.png)

### Movie Detail Page
![!\[CineVault Movie Detail Page\]](screenshots/Movie-detail.png)

## 🔮 Future Improvements

- Pagination for search results
- Favourites / watchlist using localStorage
- Search suggestions while typing
- Serverless proxy to fully hide the API key

## 👤 Author

**Jashan Gakhar**
BCA Student | Web Development Learner

## 📄 License

This project is for learning purposes. Movie data and posters belong to their respective owners and are provided by OMDb.

---

&copy; 2026 CineVault. All rights reserved.