import React from "react";
import "./Contact.css";
import { useState } from "react";
import Navigation from "../Navigation/Navigation";
import Footer from "../Footer/Footer";

const Contact = () => {
  return (
    <>
      <Navigation />
      <div className="container-fluid p-0">
        <div className="row">
          <div className="col-sm-12 col-md-7 p-0">
            <img src="ContactImage.webp" className="img-fluid" alt="" />
          </div>
          <div className="col-sm-12 col-md-5 p-5 bg-light">
            <div className="container p-2">
              <h3 className="fs-4">Contact Form</h3>
            </div>
            <div className="container p-2">
              <form>
                <div className="container p-0  d-flex flex-column flex-md-row gap-0 gap-md-3 align-items-center">
                  <div class="form-floating mb-3 w-100">
                    <input
                      type="text"
                      class="form-control"
                      id="fName"
                      placeholder="First Name"
                    />
                    <label for="floatingInput">First Name</label>
                  </div>

                  <div class="form-floating mb-3 w-100">
                    <input
                      type="text"
                      class="form-control"
                      id="lName"
                      placeholder="Last Name"
                    />
                    <label for="floatingInput">Last Name</label>
                  </div>
                </div>
                <div className="container p-0  d-flex flex-column flex-md-row gap-3 align-items-center">
                  <div class="form-floating mb-3 w-100">
                    <input
                      type="email"
                      class="form-control"
                      id="email"
                      placeholder="Email"
                    />
                    <label for="floatingInput">Email Address</label>
                  </div>
                </div>
                <div className="container p-0  d-flex flex-column flex-md-row gap-3 align-items-center">
                  <div class="form-floating mb-3 w-100">
                    <input
                      type="tel"
                      class="form-control"
                      id="email"
                      placeholder="Email"
                    />
                    <label for="floatingInput">Phone Number (Optional)</label>
                  </div>
                </div>
                <div className="container p-0  d-flex flex-column flex-md-row gap-3 align-items-center">
                  <div class="form-floating mb-3 w-100">
                    <textarea
                      class="form-control"
                      placeholder="Leave a comment here"
                      id="textarea"
                      style={{ height: "250px", width: "100%" }}
                    ></textarea>
                    <label for="floatingTextarea">Your Message</label>
                  </div>
                </div>
                <div className="container p-0  d-flex flex-column flex-md-row gap-3 align-items-center">
                  <div class="my-3  w-100 ">
                    <button className="btn btn-lg primary px-4 text-light rounded-pill">
                      Submit Form
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default Contact;
