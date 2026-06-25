import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import MovieGrid from "./components/MovieGrid";

const API_URL =
  "https://raw.githubusercontent.com/lomsadze123/movie-api/refs/heads/main/data.json";

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getMovies() {
      try {
        const response = await axios.get(API_URL);

        const dataWithIds = response.data.map((movie, index) => ({
          ...movie,
          id: movie.id || index + 1,
        }));

        setMovies(dataWithIds);
      } catch (err) {
        setError("ფილმების ჩატვირთვა ვერ მოხერხდა.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    getMovies();
  }, []);

  return (
    <div className="app">
      <Sidebar />

      <main className="content">
        <Header />

        <h1>TV Series</h1>

        {loading && <p className="status">იტვირთება...</p>}

        {error && <p className="status error">{error}</p>}

        {!loading && !error && <MovieGrid movies={movies} />}
      </main>
    </div>
  );
}

export default App;