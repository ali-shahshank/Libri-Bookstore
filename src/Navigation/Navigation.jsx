import React from "react";
import "./Navigation.css";
import { Link } from "react-router-dom";

const Navigation = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid px-4">
          <Link to="/" className="navbar-brand fs-4 text-light">
            <img src="LogoWhite.png" alt="" height={"56px"} />
          </Link>
          <button
            className="navbar-toggler bg-light border-light"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasRight"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div
            className="collapse navbar-collapse d-none d-lg-flex"
            id="mainNav"
          >
            <ul className="navbar-nav mx-auto gap-0 gap-md-3">
              <Link
                className="nav-link text-light "
                data-bs-toggle="offcanvas"
                data-bs-target="#offcanvasBooks"
                aria-controls="offcanvasBooks"
              >
                Books
              </Link>
              <Link to="/about" className="nav-link text-light">
                About
              </Link>
              <Link to="/contact" className="nav-link text-light">
                Contact
              </Link>
              <Link
                className="nav-link text-light"
                data-bs-toggle="offcanvas"
                data-bs-target="#offcanvasAccount"
                aria-controls="offcanvasTop"
              >
                Account
              </Link>
            </ul>
            <ul className="list-unstyled navbar-nav d-flex flex-column flex-md-row">
              <li className="nav-item">
                <Link className="nav-link" to="/sign-in">
                  <button className="btn btn-outline-light border-2 fs-5 px-4 py-1 rounded-pill ">
                    Sign-In
                  </button>
                </Link>
              </li>

              <li className="nav-item">
                <a href="#" className="nav-link rounded-pill">
                  <button className="btn btn-light border-2 px-4 py-1 rounded-pill">
                    <i className="bi bi-cart-check-fill fs-5 text-main "></i>
                  </button>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Offcanvas Books */}
      <div
        className="offcanvas offcanvas-top h-sm-100 h-md-75"
        tabIndex="-1"
        id="offcanvasBooks"
        aria-labelledby="offcanvasTopLabel"
      >
        <div className="offcanvas-header primary p-4">
          <h5 className="fs-4 fw-light text-light px-2 px-md-4">Books</h5>
          <button
            type="button"
            className="btn-close bg-light rounded-circle "
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body bg-light">
          <div className="container-fluid">
            <div className="row">
              <div className="col-sm-12 col-md-3 p-2">
                <div className="container p-2 p-md-4 ">
                  <p className="fw-medium offcanvas-heading lead">
                    View Collections
                  </p>

                  <ul className="list-unstyled ">
                    <li className="nav-item py-2">
                      <a href="#" className="nav-link fw-bold">
                        View All Books
                      </a>
                    </li>
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Best Sellers
                      </a>
                    </li>
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        New Arrivals
                      </a>
                    </li>
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Discounted
                      </a>
                    </li>
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Coming Soon
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-sm-12 col-md-3 p-2  ">
                <div className="container p-2 p-md-4">
                  <p className="fw-medium offcanvas-heading lead">Fiction</p>

                  <ul className="list-unstyled ">
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Science-Fiction
                      </a>
                    </li>
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Fantasy
                      </a>
                    </li>
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Mystery & thrillers
                      </a>
                    </li>
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Romance
                      </a>
                    </li>
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Horror
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-sm-12 col-md-3 p-2  ">
                <div className="container p-2 p-md-4">
                  <p className="fw-medium offcanvas-heading lead">
                    Non-Fiction
                  </p>

                  <ul className="list-unstyled ">
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Biographies
                      </a>
                    </li>
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Personal Development
                      </a>
                    </li>
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Business & Economics
                      </a>
                    </li>
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        History
                      </a>
                    </li>
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Science & Technology
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-sm-12 col-md-3 p-2  ">
                <div className="container p-2 p-md-4">
                  <p className="fw-medium offcanvas-heading lead">
                    Educational
                  </p>

                  <ul className="list-unstyled ">
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Text Books
                      </a>
                    </li>
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Reference Books
                      </a>
                    </li>
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Skill Development
                      </a>
                    </li>
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Art & Photography
                      </a>
                    </li>
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Health & Wellness
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Offcanvas Account */}
      <div
        className="offcanvas offcanvas-top h-sm-100 h-md-75"
        tabIndex="-1"
        id="offcanvasAccount"
        aria-labelledby="offcanvasTopLabel"
      >
        <div className="offcanvas-header primary p-4">
          <h5 className="fs-4 fw-light text-light px-4">Account Management</h5>
          <button
            type="button"
            className="btn-close bg-light rounded-circle"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body bg-light">
          <div className="container-fluid">
            <div className="row">
              <div className="col-sm-12 col-md-3 p-2 ">
                <div className="container p-2 p-md-4 ">
                  <p className="fw-medium offcanvas-heading lead">
                    <i className="bi bi-people-fill me-2"></i> Profile &
                    Settings
                  </p>

                  <ul className="list-unstyled p-0">
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        View & Edit Profile
                      </a>
                    </li>
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Change Password
                      </a>
                    </li>
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Manage Addresses
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-sm-12 col-md-3 p-2  ">
                <div className="container p-2 p-md-4 ">
                  <p className="fw-medium offcanvas-heading lead">
                    <i className="bi bi-book-half me-2"></i> My Library
                  </p>
                  <ul className="list-unstyled ">
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Whish List
                      </a>
                    </li>
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Recently Viewed
                      </a>
                    </li>
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Downloads
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-sm-12 col-md-3 p-2 ">
                <div className="container p-2 p-md-4 ">
                  <p className="fw-medium offcanvas-heading lead">
                    <i className="bi bi-bag-fill me-2"></i> Orders & Payments
                  </p>

                  <ul className="list-unstyled ">
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Order History
                      </a>
                    </li>
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Track Orders
                      </a>
                    </li>
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Payment Methods
                      </a>
                    </li>
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Refund Requests
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-sm-12 col-md-3 p-2  ">
                <div className="container p-2 p-md-4 ">
                  <p className="fw-medium offcanvas-heading lead">
                    {" "}
                    <i className="bi bi-bell-fill me-2"></i>
                    Notifications & Preferences
                  </p>

                  <ul className="list-unstyled ">
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Order Updates
                      </a>
                    </li>
                    <li className="nav-item py-2">
                      <a href="" className="nav-link">
                        Promotional Offers
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Offcanvas Sidebar */}
      <div
        className="offcanvas offcanvas-end light "
        tabIndex="-1"
        id="offcanvasRight"
        aria-labelledby="offcanvasRightLabel"
      >
        <div className="offcanvas-header px-4">
          <a href="#" className="navbar-brand fs-4 text-light">
            <img
              src="LogoMarkGreen.png"
              alt=""
              style={{ height: "56px", width: "56px" }}
            />
          </a>
          <button
            type="button"
            className="btn-close background rounded-circle"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body d-flex justify-content-between flex-column">
          <div className="container p-4  d-flex justify-content-start align-items-center">
            <ul className="list-unstyled">
              <li className="nav-item py-2">
                <a
                  href="#"
                  className="nav-link fw-medium"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#offcanvasBooks"
                  aria-controls="offcanvasBooks"
                >
                  <p className="fs-5 text-main">
                    <i className="bi bi-book-half  me-2"></i> View Books
                  </p>
                </a>
              </li>
              <li className="nav-item py-2">
                <a href="#" className="nav-link fw-medium">
                  {" "}
                  <p className="fs-5 text-main">
                    <i className="bi bi-people-fill me-2"></i> About Us
                  </p>
                </a>
              </li>
              <li className="nav-item py-2">
                <a href="#" className="nav-link fw-medium">
                  {" "}
                  <p className="fs-5 text-main">
                    <i className="bi bi-envelope-fill me-2"></i> Contact
                  </p>
                </a>
              </li>
              <li className="nav-item py-2">
                <a
                  href="#"
                  className="nav-link fw-medium"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#offcanvasAccount"
                  aria-controls="offcanvasTop"
                >
                  <p className="fs-5 text-main">
                    <i className="bi bi-gear-fill me-2"></i> Account
                  </p>
                </a>
              </li>
            </ul>
          </div>
          <div className="container p-4  d-flex flex-column justify-content-end align-items-center">
            <button className="btn btn-lg secondary text-light  form-control rounded-pill">
              <i className="bi bi-cart-check-fill "></i> Cart
            </button>
            <button className=" btn btn-lg  primary text-light form-control rounded-pill my-3">
              Sign-in
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;
