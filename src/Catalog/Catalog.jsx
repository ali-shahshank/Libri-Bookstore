import React from "react";
import "./Catalog.css";
import Filterbar from "../Filterbar/Filterbar";
import Navigation from "../Navigation/Navigation";
import Bookcatalog from "../Bookcatalog/Bookcatalog";
import Footer from "../Footer/Footer";

const Catalog = () => {
  return (
    <>
      <Navigation />
      <div className="container-fluid">
        <div className="row">
          <div className="col-sm-12 col-md-3 p-4 bg-light border-right border-secondary d-none d-md-block ">
            <div className="container p-0 ">
              <Filterbar />
            </div>
          </div>
          <div className="col-sm-12 col-md-9 p-4 bg-white ">
            <div className="col- d-flex flex-column flex-md-row">
              <div className="col-sm-12 col-md-3 p-2 p-md-4  d-flex flex-column justify-content-center align-items-start">
                <h5 className="fs-5">Book</h5>
                <h4 className="fs-4">Catalog</h4>
              </div>
              <div className="col-sm-12 col-md-7 p-2 d-flex justify-content-center align-items-center">
                <input
                  type="text"
                  className="form-control form-control-lg rounded-pill bg-light"
                  placeholder="Search Title, Author, Genre"
                />
              </div>
              <div className="col-sm-12 col-md-2 p-2 d-flex justify-content-center align-items-center">
                <button className="btn btn-lg primary text-light px-4 rounded-pill w-100">
                  Search
                </button>
              </div>
            </div>
            <div className="col-sm-12 col-md-12 p-4">
              <Bookcatalog />
            </div>
          </div>
          <div className="col-sm-12 col-md-12 p-0 bg-info">
            <Footer />
          </div>
        </div>
      </div>
    </>
  );
};

export default Catalog;
