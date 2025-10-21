import React, { useState, useEffect, useCallback } from "react";
import BookList from "../features/books/BookList";
import { loadBooks, saveBooks } from "../features/books/BooksService";

function Home() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const handleStorage = () => setBooks(loadBooks());
    handleStorage();
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const addBookInline = useCallback((bookData) => {
    const id =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : Date.now().toString();
    setBooks((prev) => [{ id, ...bookData, read: false }, ...prev]);
  }, []);

  const toggleRead = useCallback((id) => {
    setBooks((prev) => {
      const newBooks = prev.map((b) =>
        b.id === id ? { ...b, read: !b.read } : b
      );
      saveBooks(newBooks);
      return newBooks;
    });
  }, []);

  const deleteBook = useCallback((id) => {
    setBooks((prev) => {
      const newBooks = prev.filter((b) => b.id !== id);
      saveBooks(newBooks);
      return newBooks;
    });
  }, []);

  const updateBook = useCallback((updatedBook) => {
    setBooks((prev) => {
      const newBooks = prev.map((b) =>
        b.id === updatedBook.id ? updatedBook : b
      );
      saveBooks(newBooks);
      return newBooks;
    });
  }, []);

  return (
    <main>
      <h1>My Library</h1>
      <BookList
        books={books}
        onToggleRead={toggleRead}
        onUpdateBook={updateBook}
        onDelete={deleteBook}
      />
    </main>
  );
}

export default Home;
