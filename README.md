# 🎬 Movie Review & Rating Platform

A web-based platform to **search movies, rate them, and write reviews**.  
It fetches movie details using the **OMDb API** and stores user reviews & ratings locally using **LocalStorage**.

---

## 🚀 Features
- 🔍 **Search Movies** – Find movies by title (e.g., *RRR, Dune, Inception*).
- 🖼️ **Detailed Movie Info** – Poster, year, runtime, genre, director, cast, awards, IMDb rating, and box office.
- ⭐ **Rate Movies** – Interactive 1–5 star rating system.
- 📝 **Write & Save Reviews** – Stored locally in the browser.
- 💾 **Persistent Storage** – Reviews & ratings remain after page reload (via LocalStorage).
- 📌 **Recent Movies Section** – Preloaded popular movies displayed on the homepage.
- 🎥 **Telugu Movies Section** – Highlighting popular Telugu films (*RRR, Baahubali, Pushpa*).
- 📑 **Saved Reviews Sidebar** – Quick access to previously reviewed movies.
- 🕒 **Timestamps on Reviews** – Know when reviews were posted.

---

## 🛠️ Tech Stack
- **Frontend**: HTML, CSS, JavaScript  
- **API**: [OMDb API](https://www.omdbapi.com/)  
- **Storage**: Browser LocalStorage  

---

## 📂 Project Structure
movie-review-platform/
│── index.html # Main app page
│── style.css # Styling for layout and UI
│── script.js # Handles API calls, reviews, ratings, LocalStorage
│── README.md # Project documentation


---

## 🔧 Setup & Usage
1. **Clone the repository**  
   ```bash
   git clone https://github.com/yourusername/movie-review-platform.git
   cd movie-review-platform
Open the app
Just open index.html in your browser (no server needed).
Search for movies
Enter a movie title (e.g., RRR, Inception, Dune) in the search bar.
Rate & Review
Click a movie card to open details.
Add a star rating & write a review.
Reviews are saved automatically in LocalStorage.

🔑 API Key Setup
This app uses the OMDb API.
It already has a demo key in script.js, but you can use your own key:
Get a free API key from OMDb API.
Replace the existing key in script.js:

**const APIKEY = "your_api_key_here";**
📌 Future Enhancements
🎭 Categorize by Bollywood, Tollywood, Hollywood, Kollywood, etc.

🌍 Location-based movie suggestions (like BookMyShow).

📅 Upcoming movies (2026 & beyond).

🔗 Backend integration for global review sharing.

🎨 Improved UI with filters (by genre, year, language).

📜 License
This project is licensed under the MIT License.
Feel free to use, modify, and share!
