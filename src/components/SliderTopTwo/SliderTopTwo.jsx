import React, { useState, useRef } from "react";
import "./SliderTopTwo.css"; // Import custom CSS for SliderTop

const SliderTopTwo = () => {
  const [isPaused, setIsPaused] = useState(false);
  const sliderTopTwoRef = useRef(null);

  const books = [
    { id: 1, image: "Book20.webp" },
    { id: 2, image: "Book21.webp" },
    { id: 3, image: "Book16.webp" },
    { id: 4, image: "Book1.webp" },
    { id: 5, image: "Book2.webp" },
    { id: 6, image: "Book3.webp" },
    { id: 7, image: "Book4.webp" },
    { id: 8, image: "Book5.webp" },
    { id: 9, image: "Book6.webp" },
    { id: 10, image: "Book7.webp" },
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
            className={`col-12 slider-top-track p-0   ${
              isPaused ? "slider-top-slow" : ""
            }`}
            ref={sliderTopTwoRef}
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

export default SliderTopTwo;
