import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <>
      <div className="container-fluid primary">
        <div className="row">
          <div className="col-6 col-md-3 p-4 ">
            <div className="container p-2 p-md-5">
              {" "}
              <a href="#">
                <img src="LogoWideWhite.png" className="img-fluid" alt="" />
              </a>
            </div>
          </div>
          <div className="col-6 col-md-3 p-4  ">
            <div className="container p-2 p-md-4"></div>
          </div>
          <div className="col-sm-12 col-md-6  p-4 d-flex">
            <div className="container p-2 p-md-4 text-light">
              <ul className="list-unstyled">
                <li className="nav-item py-2">
                  <a href="" className="nav-link">
                    Home
                  </a>
                </li>
                <li className="nav-item py-2">
                  <a href="" className="nav-link">
                    About
                  </a>
                </li>
                <li className="nav-item py-2">
                  <a href="" className="nav-link">
                    Contact
                  </a>
                </li>
                <li className="nav-item py-2">
                  <a href="" className="nav-link">
                    Account
                  </a>
                </li>
                <li className="nav-item py-2">
                  <a href="" className="nav-link">
                    Books
                  </a>
                </li>
              </ul>
            </div>
            <div className="container p-2 p-md-4 text-light ">
              <ul className="list-unstyled">
                <li className="nav-item py-2">
                  <a href="" className="nav-link">
                    My Library
                  </a>
                </li>
                <li className="nav-item py-2">
                  <a href="" className="nav-link">
                    Fiction
                  </a>
                </li>
                <li className="nav-item py-2">
                  <a href="" className="nav-link">
                    Non-Fiction
                  </a>
                </li>
                <li className="nav-item py-2">
                  <a href="" className="nav-link">
                    Educational
                  </a>
                </li>
                <li className="nav-item py-2">
                  <a href="" className="nav-link">
                    Business
                  </a>
                </li>
              </ul>
            </div>
            <div className="container p-2 p-md-4 ">
              <ul className="list-unstyled">
                <li className="nav-item py-2">
                  <a href="" className="nav-link text-white">
                    <i className="bi bi-facebook text-white me-2"></i> Facebook
                  </a>
                </li>
                <li className="nav-item py-2">
                  <a href="" className="nav-link text-white">
                    <i className="bi bi-instagram text-white me-2"></i>
                    Instagram
                  </a>
                </li>
                <li className="nav-item py-2">
                  <a href="" className="nav-link text-white">
                    <i className="bi bi-twitter-x text-white me-2"></i> X
                  </a>
                </li>
                <li className="nav-item py-2">
                  <a href="" className="nav-link text-white">
                    <i className="bi bi-linkedin text-white me-2"></i> Linked-in
                  </a>
                </li>
                <li className="nav-item py-2">
                  <a href="" className="nav-link text-white">
                    <i className="bi bi-youtube text-white me-2"></i> Youtube
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-sm-12 col-md-12 p-4 ">
            <hr className="border-2 border-white" />
            <div className="container-fluid d-flex flex-column flex-md-row justify-content-between">
              <ul className="list-unstyled">
                <li className="nav-item text-light">
                  Libri Bookstore. All Right Reserved &copy; 2025
                </li>
              </ul>
              <ul className="list-unstyled d-flex gap-3">
                <li>
                  <a href="#" className="text-light">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="text-light">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="text-light">
                    Cookies Settings
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
