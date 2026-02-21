import React from "react";
import "./LandingCatalog.css";

const LandingCatalog = () => {
  const books = Array.from({ length: 18 }, (_, index) => ({
    title: `Title ${index + 1}`,
    author: `Author ${index + 1}`,
    price: "$24.99",
    image: `Book${index + 1}.webp`, // Dynamically assign images
  }));

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12 p-2 p-md-4">
          <div className="container p-2 p-md-4 d-flex justify-content-between align-items-center">
            <ul className="list-unstyled">
              <li>
                <p className="lead text-muted">Best Rated &</p>
              </li>
              <li>
                <h3 className="fs-3">Trending</h3>
              </li>
            </ul>
            <a href="#" className="nav-link fs-6 fw-bold">
              View All Books <i className="bi bi-arrow-right fw-bold"></i>
            </a>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">
          {books.map((book, index) => (
            <div
              key={index}
              className="col-6 col-lg-2 p-4 d-flex justify-content-center align-items-center"
            >
              <ul className="list-unstyled text-start">
                <li className="nav-item py-3">
                  <a href="#">
                    <img
                      src={book.image}
                      className="img-fluid"
                      alt={book.title}
                    />
                  </a>
                </li>
                <li className="nav-item">
                  <a href="#" className="nav-link">
                    <span className="fs-5 fw-medium">{book.title}</span>
                  </a>
                </li>
                <li className="nav-item">
                  <a href="#" className="nav-link text-muted">
                    {book.author}
                  </a>
                </li>
                <li className="nav-item">
                  <a href="#" className="nav-link">
                    {book.price}
                  </a>
                </li>
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LandingCatalog;
