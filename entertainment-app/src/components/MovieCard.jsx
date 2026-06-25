import { useContext } from "react";
import { BookmarkContext } from "../context/BookmarkContext";

function MovieCard({ movie }) {
  const { toggleBookmark, isBookmarked } = useContext(BookmarkContext);

  const saved = isBookmarked(movie.id);

  return (
    <article className="movie-card">
      <div className="movie-image-wrapper">
        <img
          src={movie.thumbnail?.regular?.medium || movie.thumbnail}
          alt={movie.title}
          className="movie-image"
        />

        <button
          className={`bookmark-btn ${saved ? "saved" : ""}`}
          onClick={() => toggleBookmark(movie)}
          aria-label="Save movie"
        >
          {saved ? "★" : "🔖"}
        </button>
      </div>

      <div className="movie-info">
        <div className="movie-meta">
          <span>{movie.year}</span>
          <span>•</span>
          <span>{movie.category}</span>
          <span>•</span>
          <span>{movie.rating}</span>
        </div>

        <h3>{movie.title}</h3>
      </div>
    </article>
  );
}

export default MovieCard;