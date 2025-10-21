import React, { useState, useEffect } from "react";

function BookForm({
  initial = { title: "", author: "", genre: "" },
  onSubmit,
}) {
  const [title, setTitle] = useState(initial.title || "");
  const [author, setAuthor] = useState(initial.author || "");
  const [genre, setGenre] = useState(initial.genre || "");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!error) return;
    const timer = setTimeout(() => setError(""), 3000);
    return () => clearTimeout(timer);
  }, [error]);

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !author.trim()) {
      setError("Please enter both a title and an author.");
      return;
    }

    onSubmit({
      title: title.trim(),
      author: author.trim(),
      genre: genre.trim(),
    });

    if (!initial.id) {
      setTitle("");
      setAuthor("");
      setGenre("");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="book-form">
      <label>
        Title
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </label>

      <label>
        Author
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />
      </label>

      <label>
        Genre
        <input
          type="text"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        />
      </label>

      {error && (
        <div className="error" role="alert">
          {error}
        </div>
      )}

      <button type="submit">{initial.id ? "Update Book" : "Add Book"}</button>
    </form>
  );
}

export default BookForm;
