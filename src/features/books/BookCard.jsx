import React, { useState } from "react";
import BookForm from "../forms/BookForm";

function BookCard({ book, onToggleRead, onUpdateBook, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);

  function handleUpdate(data) {
    onUpdateBook({ ...book, ...data });
    setIsEditing(false);
  }

  return (
    <article className="book-card" aria-label={`Book ${book.title}`}>
      {isEditing ? (
        <div>
          <BookForm initial={book} onSubmit={handleUpdate} />
          <button type="button" onClick={() => setIsEditing(false)}>
            Cancel
          </button>
        </div>
      ) : (
        <>
          <h3>{book.title}</h3>
          <p>By {book.author}</p>
          <p>Genre: {book.genre || "—"}</p>

          <div className="book-actions">
            <button onClick={() => onToggleRead(book.id)}>
              {book.read ? "Mark Unread" : "Mark Read"}
            </button>

            <button onClick={() => setIsEditing(true)}>Edit</button>

            <button onClick={() => onDelete(book.id)}>Delete</button>
          </div>

          <span className={`status-badge ${book.read ? "read" : "unread"}`}>
            {book.read ? "Read" : "Unread"}
          </span>
        </>
      )}
    </article>
  );
}

export default BookCard;
