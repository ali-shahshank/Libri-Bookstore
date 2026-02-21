import React from "react";
import SliderTop from "../components/SliderTop/SliderTop";
import SliderBottom from "../components/SliderBottom/SliderBottom";
import SliderTopTwo from "../components/SliderTopTwo/SliderTopTwo";

const Hero = () => {
  return (
    <>
      <div className="container-fluid" id="hero">
        <div className="row light">
          <div className="col-sm-12 col-md-6 p-2 p-md-4 ">
            <div className="container py-4 py-md-2 "></div>
            <div className="container p-2 p-md-5">
              <h1 className="fs-1">
                Where Stories Come to Life – Find Your Next Favorite Book
              </h1>
              <h3 className="fs-3 text-muted fw-light">
                We offer a vast collection of timeless classics and modern
                bestsellers.
              </h3>
              <div className="col-sm-12 col-md-12 p-0 py-4  d-flex flex-column">
                <div className="container py-2 p-0">
                  <input
                    type="text"
                    id="searchBook"
                    placeholder="Search Book Title, Author"
                    className="form-control form-control-lg rounded-pill border-2 "
                  />
                </div>
                <div className="container py-2 p-0 ">
                  <button className="btn btn-lg primary rounded-pill form-control text-light">
                    Find Book
                  </button>
                </div>
              </div>
            </div>

            <div className="container py-2"></div>
          </div>
          <div className="col-sm-12 col-md-6 p-0  d-flex">
            <div className="col-sm-4 col-md-4 p-0  ">
              <SliderTop />
            </div>
            <div className="col-sm-4 col-md-4 p-0  ">
              <SliderBottom />
            </div>
            <div className="col-sm-4 col-md-4 p-0 ">
              <SliderTopTwo />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
