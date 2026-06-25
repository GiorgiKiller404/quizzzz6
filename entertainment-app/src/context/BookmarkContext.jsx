import { createContext, useEffect, useState } from "react";

export const BookmarkContext = createContext();

export function BookmarkProvider({ children }) {
  const [bookmarks, setBookmarks] = useState(() => {
    const savedMovies = localStorage.getItem("bookmarkedMovies");

    return savedMovies ? JSON.parse(savedMovies) : [];
  });

  useEffect(() => {
    localStorage.setItem("bookmarkedMovies", JSON.stringify(bookmarks));
  }, [bookmarks]);

  function toggleBookmark(movie) {
    const alreadySaved = bookmarks.some((item) => item.id === movie.id);

    if (alreadySaved) {
      setBookmarks(bookmarks.filter((item) => item.id !== movie.id));
    } else {
      setBookmarks([...bookmarks, movie]);
    }
  }

  function isBookmarked(id) {
    return bookmarks.some((item) => item.id === id);
  }

  return (
    <BookmarkContext.Provider
      value={{
        bookmarks,
        toggleBookmark,
        isBookmarked,
      }}
    >
      {children}
    </BookmarkContext.Provider>
  );
}