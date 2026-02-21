import React, { useState, useRef } from "react";
import "./SliderTop.css"; // Import custom CSS for SliderTop

const SliderTop = () => {
  const [isPaused, setIsPaused] = useState(false);
  const sliderTopRef = useRef(null);

  const books = [
    { id: 1, image: "Book11.webp" },
    { id: 2, image: "Book12.webp" },
    { id: 3, image: "Book13.webp" },
    { id: 4, image: "Book14.webp" },
    { id: 5, image: "Book15.webp" },
    { id: 6, image: "Book16.webp" },
    { id: 7, image: "Book17.webp" },
    { id: 8, image: "Book18.webp" },
    { id: 9, image: "Book19.webp" },
    { id: 10, image: "Book20.webp" },
  ];

  const extendedBooks = [...books, ...books];

  return (
    <>
      <div className="container-fluid">
        <div
          className=" slider-top-container p-0"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className={`col-12 slider-top-track  p-0  ${
              isPaused ? "slider-top-slow" : ""
            }`}
            ref={sliderTopRef}
          >
            {extendedBooks.map((book, index) => (
              <div key={index} className="slider-top-card p-0">
                <img
                  src={book.image}
                  className="img-fluid"
                  alt={`Book ${book.id}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default SliderTop;
