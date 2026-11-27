import Book from "./Book";
import BookCounter from "./BookCounter";
import { useState } from "react";

const Booklist = () => {
  const [books] = useState([
    { id: 1, title: "Harry Potter", author: "J.K. Rowling" },
    { id: 2, title: "Fantasia", author: "Geronimo Stilton" },
    { id: 3, title: "Hunger Games", author: "Suzanne Collins" },
  ]);

  return (
    <>
      <BookCounter count={books.length} />
      <section className="book-grid" aria-label="Boekencollectie">
        {books.map((book) => (
          <Book key={book.id} title={book.title} author={book.author} />
        ))}
      </section>
    </>
  );
};

export default Booklist;
