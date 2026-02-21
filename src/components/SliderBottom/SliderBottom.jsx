import React, { useState, useRef } from "react";
import "./SliderBottom.css"; // Import custom CSS for SliderBottom

const SliderBottom = () => {
  const [isPaused, setIsPaused] = useState(false);
  const sliderBottomRef = useRef(null);

  const books = [
    { id: 1, image: "Book1.webp" },
    { id: 2, image: "Book2.webp" },
    { id: 3, image: "Book3.webp" },
    { id: 4, image: "Book4.webp" },
    { id: 5, image: "Book5.webp" },
    { id: 6, image: "Book6.webp" },
    { id: 7, image: "Book7.webp" },
    { id: 8, image: "Book8.webp" },
    { id: 9, image: "Book9.webp" },
    { id: 10, image: "Book10.webp" },
  ];

  const extendedBooks = [...books, ...books];

  return (
    <div className="container-fluid">
      <div
        className="slider-bottom-container  p-0"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          className={`slider-bottom-track p-0  ${
            isPaused ? "slider-bottom-slow" : ""
          }`}
          ref={sliderBottomRef}
        >
          {extendedBooks.map((book, index) => (
            <div key={index} className="slider-bottom-card">
              <img
                src={book.image}
                alt={`Book ${book.id}`}
                className="img-fluid"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SliderBottom;
