import React from "react";
import "./Bookcatalog.css";
import Footer from "../Footer/Footer";

const Bookcatalog = () => {
  const catalog = Array.from({ length: 20 }, (_, index) => ({
    title: `Title ${index + 1}`,
    author: `Author ${index + 1}`,
    price: "$24.99",
    image: `Book${index + 1}.webp`,
  }));

  return (
    <>
      <div className="container-fluid" id="BookCatalog">
        <div className="row">
          {catalog.map((book, index) => (
            <div key={index} className="col-6 col-md-3 p-4">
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
          <div className="col-sm-12 col-md-12 p-5 ">
            <div className="container p-0 d-flex justify-content-center align-items-center">
              <div
                aria-label="pagination"
                className="p-0 bg-none custom-pagination"
                id="pagination"
              >
                <ul className="pagination ">
                  <li className="page-item ">
                    <a
                      className="page-link background"
                      href="#"
                      aria-label="Previous"
                    >
                      <span
                        aria-hidden="true"
                        className="bi bi-caret-left-fill text-main "
                      ></span>
                    </a>
                  </li>
                  <li className="page-item">
                    <a className="page-link background" href="#">
                      1
                    </a>
                  </li>
                  <li className="page-item">
                    <a className="page-link background" href="#">
                      2
                    </a>
                  </li>
                  <li className="page-item">
                    <a className="page-link background" href="#">
                      3
                    </a>
                  </li>
                  <li className="page-item">
                    <a className="page-link background" href="#">
                      4
                    </a>
                  </li>
                  <li className="page-item">
                    <a
                      className="page-link background"
                      href="#"
                      aria-label="Next"
                    >
                      <span
                        aria-hidden="true"
                        className="bi bi-caret-right-fill text-main"
                      ></span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Bookcatalog;
