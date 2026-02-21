import React from "react";
import { Link } from "react-router-dom";

const Cta = () => {
  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-sm-12 col-md-12 py-md-5 p-0 primary d-flex">
            <div className="col-sm-12 col-md-8 p-2 py-5 py-md-5  p-md-5 primary ">
              <div className="container p-2 p-md-4 py-md-5 text-light ">
                <h3 className="fs-3 fw-light pb-2">
                  Discover A Wide Selection Of Books!
                </h3>
                <p className="fs-5 pb-2">
                  Dive into a world of endless stories and knowledge with our
                  carefully curated collection of books across every genre. From
                  timeless classics to modern bestsellers, discover captivating
                  reads that educate, entertain, and inspire.
                </p>
                <div className="container px-0 py-2">
                  <button className="btn btn-lg btn-light rounded-pill px-4 text-dark fw-medium">
                    <Link to="/Catalog" className="nav-link">
                      View All Books
                    </Link>
                  </button>
                </div>
              </div>
            </div>
            <div className="col-sm-12 col-md-4 p-2 py-5 py-md-5  p-md-4 primary "></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cta;
