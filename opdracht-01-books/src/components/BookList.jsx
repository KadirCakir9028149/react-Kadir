import Book from "./Book";
import BookCounter from "./BookCounter";
import { useState } from "react";

const Booklist = () => {
  const [books] = useState([
    {
      id: 1,
      title: "Harry Potter",
      author: "J.K. Rowling",
      image: "/images/book-1.png",
    },
    {
      id: 2,
      title: "Fantasia",
      author: "Geronimo Stilton",
      image: "/images/book-2.png",
    },
    {
      id: 3,
      title: "Hunger Games",
      author: "Suzanne Collins",
      image: "/images/book-3.png",
    },
  ]);

  return (
    <>
      <BookCounter count={books.length} />
      <section className="book-grid" aria-label="Boekencollectie">
        {books.map((book) => (
          <Book
            key={book.id}
            title={book.title}
            author={book.author}
            image={book.image}
          />
        ))}
      </section>
    </>
  );
};

export default Booklist;
