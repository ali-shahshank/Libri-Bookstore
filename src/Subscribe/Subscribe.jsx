import React from "react";
import "./Subscribe.css";

const Subscribe = () => {
  return (
    <>
      <div className="container-fluid pb-5">
        <div className="row">
          <div className="col-sm-12 col-md-12 p-4 p-md-5 ">
            <div className="col-sm-12 col-md-12 p-2 p-md-0 d-flex  ">
              <div className="col-sm-12 col-md-12 p-2 p-md-4 py-md-4 rounded-2 beige border-beige d-flex flex-column flex-md-row justify-content-center ">
                <div className="col-sm-12 col-md-12 p-2 p-md-5">
                  <div className="card-body text-center  py-4 p-2">
                    <h3 className="text-main pb-2">
                      Stay Informed with Our Weekly Newsletter!
                    </h3>
                    <p className=" text-main lead ">
                      Get the latest updates, new book releases, and exclusive
                      content—delivered straight to your inbox.
                    </p>
                  </div>
                  <div className="container-fluid p-0 d-flex flex-column flex-md-row ">
                    <div className="p-2 p-md-0 col-12 col-md-10 me-2 ">
                      <input
                        type="text"
                        className="form-control form-control-lg rounded-pill "
                        placeholder="Enter your email"
                      />
                    </div>
                    <div className="col-12 col-md-2 p-2  p-md-0 p-2 d-flex justify-content-center">
                      <button className="btn primary btn-lg px-4 rounded-pill text-light w-100 ">
                        Subscribe
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Subscribe;
