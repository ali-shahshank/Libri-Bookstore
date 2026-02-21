import React from "react";
import "./Arrivals.css";

const Arrivals = () => {
  return (
    <>
      <div className="container-fluid light-grey">
        <div className="row">
          <div className="col-sm-12 col-md-12 p-0 py-4 p-md-5  d-flex flex-column flex-md-row">
            <div className="col-sm-12 col-md-4 p-2 py-2 p-md-4 d-flex justify-content-center align-items-center ">
              <div className="container p-2 ">
                <div
                  className="card text-start d-flex justify-content-center align-items-center primary p-4"
                  id="card"
                >
                  <div
                    id="carouselId"
                    className="carousel slide px-5"
                    data-bs-ride="carousel"
                  >
                    <div
                      className="carousel-inner"
                      role="listbox"
                      style={{ width: "180px" }}
                    >
                      <div className="carousel-item active">
                        <img
                          src="Book10.webp"
                          className="img-fluid d-block"
                          alt="First slide"
                          style={{
                            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                          }}
                        />
                      </div>
                      <div className="carousel-item">
                        <img
                          src="Book6.webp"
                          className="img-fluid d-block"
                          alt="First slide"
                          style={{
                            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                          }}
                        />
                      </div>
                      <div className="carousel-item">
                        <img
                          src="Book7.webp"
                          className="img-fluid d-block"
                          alt="First slide"
                          style={{
                            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                          }}
                        />
                      </div>
                      <div className="carousel-item">
                        <img
                          src="Book8.webp"
                          className="img-fluid d-block"
                          alt="First slide"
                          style={{
                            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                          }}
                        />
                      </div>
                      <div className="carousel-item">
                        <img
                          src="Book9.webp"
                          className="img-fluid d-block"
                          alt="First slide"
                          style={{
                            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                          }}
                        />
                      </div>
                      <div className="carousel-item">
                        <img
                          src="Book10.webp"
                          className="img-fluid d-block"
                          alt="First slide"
                          style={{
                            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                          }}
                        />
                      </div>
                      <div className="carousel-item">
                        <img
                          src="Book11.webp"
                          className="img-fluid d-block"
                          alt="First slide"
                          style={{
                            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                          }}
                        />
                      </div>
                      <div className="carousel-item">
                        <img
                          src="Book12.webp"
                          className="img-fluid d-block"
                          alt="First slide"
                          style={{
                            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                          }}
                        />
                      </div>
                      <div className="carousel-item">
                        <img
                          src="Book13.webp"
                          className="img-fluid d-block"
                          alt="First slide"
                          style={{
                            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                          }}
                        />
                      </div>
                      <div className="carousel-item">
                        <img
                          src="Book14.webp"
                          className="img-fluid d-block"
                          alt="First slide"
                          style={{
                            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                          }}
                        />
                      </div>
                    </div>
                    <button
                      className="carousel-control-prev"
                      type="button"
                      data-bs-target="#carouselId"
                      data-bs-slide="prev"
                    >
                      <span
                        className="carousel-control-prev-icon"
                        aria-hidden="true"
                      ></span>
                      <span className="visually-hidden">Previous</span>
                    </button>
                    <button
                      className="carousel-control-next"
                      type="button"
                      data-bs-target="#carouselId"
                      data-bs-slide="next"
                    >
                      <span
                        className="carousel-control-next-icon"
                        aria-hidden="true"
                      ></span>
                      <span className="visually-hidden">Next</span>
                    </button>
                  </div>

                  <div className="card-body text-center">
                    <h4 className="card-title text-light">New Arrivals</h4>
                    <p className="card-text text-background">
                      Top 10 this week and more!
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-sm-12 col-md-8 p-2 py-2 p-md-4 d-flex justify-content-center align-items-center ">
              <div className="container p-2 p-md-4 ">
                <a href="" className="nav-link">
                  <div
                    className="card card-reading d-flex justify-content-end p-4 text-light"
                    id="card"
                  >
                    <h4 className="card-title">For You!</h4>
                    <p className="card-text">Carefully Curated Collections.</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Arrivals;
