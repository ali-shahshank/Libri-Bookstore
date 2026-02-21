import React from "react";
import "./SignIn.css";
import Navigation from "../Navigation/Navigation";

const SignIn = () => {
  return (
    <>
      <Navigation />
      <div className="container-fluid">
        <div className="row">
          <div className="col-sm-12 col-md-12 p-4 py-5 p-md-5 d-flex flex-column flex-md-row">
            <div className="col-sm-12 col-md-3 d-none d-md-block"></div>
            <div className="col-sm-12 col-md-6 p-4 p-md-5 bg-light rounded-3 border">
              <form>
                <div className="container py-2 text-center">
                  <h3 className="fs-3">Sign In</h3>
                  <h5 className="fs-5">Sign In To Your Account</h5>
                </div>
                <div className="container p-0">
                  <div className="form-floating mb-3 w-100">
                    <input
                      type="email"
                      className="form-control rounded-pill"
                      id="email"
                      placeholder="Email"
                      required
                    />
                    <label htmlFor="email">Email Address</label>{" "}
                    {/* Changed 'htmlfor' to 'htmlFor' */}
                  </div>
                </div>
                <div className="container p-0">
                  <div className="form-floating mb-3 w-100">
                    <input
                      type="password"
                      className="form-control rounded-pill"
                      id="password"
                      placeholder="Password"
                      required
                    />
                    <label htmlFor="password">Password</label>{" "}
                    {/* Changed 'htmlfor' to 'htmlFor' */}
                  </div>
                </div>
                <div className="form-text text-end">
                  <a href="#" className="text-dark">
                    <p className="fs-6 fw-medium">Forgot Password?</p>
                  </a>
                </div>
                <div className="container p-0 ">
                  <div className="mb-3 w-100">
                    <button className="btn primary-button border-2 text-light w-100 py-3 rounded-pill mb-3">
                      Sign In
                    </button>
                    <button
                      type="button"
                      className="google btn btn-light bg-white border border-2 d-flex align-items-center justify-content-center w-100 py-3 rounded-pill"
                    >
                      <img
                        src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                        alt="Google"
                        width="20"
                        height="20"
                        className="me-2"
                      />
                      <span>Sign in with Google</span>
                    </button>
                  </div>
                </div>
                <div className="form-text text-center">
                  <a href="#" className="text-dark text-decoration-none">
                    <p className="fs-6 fw-medium">
                      Don't have an account?
                      <span className="mx-2 fw-medium text-decoration-underline text-main">
                        Sign Up
                      </span>
                    </p>
                  </a>
                </div>
              </form>
            </div>
            <div className="col-sm-12 col-md-3 d-none d-md-block"></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignIn;
