import { useState } from "react";

const Book = ({ title, author }) => {
  const [timesRead, setTimesRead] = useState(0);

  const incrementReadCount = () => {
    setTimesRead((previousTimesRead) => previousTimesRead + 1);
  };

  return (
    <article className="book-card">
      <h2>{title}</h2>
      <h3>{author}</h3>
      <button onClick={incrementReadCount}>Keer gelezen: {timesRead}</button>
    </article>
  );
};

export default Book;
