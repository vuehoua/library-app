import React from "react";
import BookCard from "./BookCard";

function BookList({ books, onToggleRead, onUpdateBook, onDelete }) {
  if (!books.length) return <p>No books :(</p>;
  return (
    <section className="book-list">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onToggleRead={onToggleRead}
          onUpdateBook={onUpdateBook}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}

export default BookList;
