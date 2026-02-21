import React from "react";
import "./Bestsellers.css";

const Bestsellers = () => {
  return (
    <>
      <div className="container-fluid bg-light">
        <div className="row ">
          <div className="col-sm-12 col-md-12 p-0 p-md-5 d-flex flex-column flex-md-row background">
            <div className="col-sm-12 col-md-4 p-2 py-2 p-md-4 d-flex justify-content-center align-items-center">
              <div className="container p-2 p-md-2 text-light">
                <h3 className="fs-3 text-main">Bestsellers</h3>
                <p className="lead text-muted">
                  Discover This Week’s Bestsellers.
                </p>
                <button className="btn btn-lg primary text-light fw-light px-4 mt-2 rounded-pill d-none d-md-block">
                  View All Bestsellers
                </button>
              </div>
            </div>
            <div className="col-sm-12 col-md-8 p-2 py-2 p-md-4">
              <div className="container p-2 text-light">
                {/* Bestsellers Carousel */}
                <div
                  id="bestsellerSlider"
                  className="carousel slide "
                  data-bs-ride="carousel"
                >
                  <ul className="carousel-indicators list-unstyled">
                    <li
                      data-bs-target="#bestsellerSlider"
                      data-bs-slide-to="0"
                      className="active"
                      aria-current="true"
                      aria-label="First slide"
                    ></li>
                    <li
                      data-bs-target="#bestsellerSlider"
                      data-bs-slide-to="1"
                      aria-label="Second slide"
                    ></li>
                    <li
                      data-bs-target="#bestsellerSlider"
                      data-bs-slide-to="2"
                      aria-label="Third slide"
                    ></li>
                  </ul>
                  <div className="carousel-inner " role="listbox">
                    {/* Slide 1 */}
                    <div className="carousel-item active ">
                      <div className="d-flex justify-content-around align-items-center">
                        <div className="carousel-image-container">
                          <img
                            src="Book7.webp"
                            className="carousel-image img-fluid"
                            alt="First slide"
                          />
                        </div>
                        <div className="carousel-image-container">
                          <img
                            src="Book2.webp"
                            className="carousel-image img-fluid"
                            alt="Second slide"
                          />
                        </div>
                        <div className="carousel-image-container">
                          <img
                            src="Book13.webp"
                            className="carousel-image img-fluid"
                            alt="Third slide"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Slide 2 */}
                    <div className="carousel-item ">
                      <div className="d-flex justify-content-around align-items-center">
                        <div className="carousel-image-container">
                          <img
                            src="Book4.webp"
                            className="carousel-image img-fluid"
                            alt="Fourth slide"
                          />
                        </div>
                        <div className="carousel-image-container">
                          <img
                            src="Book5.webp"
                            className="carousel-image img-fluid"
                            alt="Fifth slide"
                          />
                        </div>
                        <div className="carousel-image-container">
                          <img
                            src="Book6.webp"
                            className="carousel-image img-fluid"
                            alt="Sixth slide"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Slide 3 */}
                    <div className="carousel-item ">
                      <div className="d-flex justify-content-around align-items-center">
                        <div className="carousel-image-container">
                          <img
                            src="Book21.webp"
                            className="carousel-image img-fluid"
                            alt="Seventh slide"
                          />
                        </div>
                        <div className="carousel-image-container">
                          <img
                            src="Book8.webp"
                            className="carousel-image img-fluid"
                            alt="Eighth slide"
                          />
                        </div>
                        <div className="carousel-image-container">
                          <img
                            src="Book9.webp"
                            className="carousel-image img-fluid"
                            alt="Ninth slide"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-sm-12 col-md-12 p-4  d-flex d-md-none background">
              <div className="container p-2 text-main ">
                <a href="#" className="nav-link fw-semibold ">
                  View All <i className="bi bi-arrow-right mx-2"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Bestsellers;
