import React from "react";
import BookForm from "../features/forms/BookForm";
import { useNavigate } from "react-router-dom";
import { loadBooks, saveBooks } from "../features/books/BooksService";

function AddBook() {
  const navigate = useNavigate();

  function onSubmit(data) {
    const id =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : Date.now().toString();
    const books = loadBooks();
    const newBooks = [{ id, ...data, read: false }, ...books];
    saveBooks(newBooks);
    navigate("/");
  }

  return (
    <main>
      <h1>Add a Book</h1>
      <BookForm onSubmit={onSubmit} />
    </main>
  );
}

export default AddBook;
