import React from "react";
import { Link } from "react-router-dom";
import "./About.css";
import Navigation from "../Navigation/Navigation";
import Footer from "../Footer/Footer";

const About = () => {
  return (
    <>
      <Navigation />
      <div className="container-fluid">
        <div className="row">
          <div className="col-sm-12 col-md-12 p-2 py-5 p-md-5  text-center">
            <div className="container p-2 p-md-4">
              {" "}
              <h1 className="fs-1 text-main">
                Discover a world of stories. One page at a time.
              </h1>
              <h3 className="fs-3 text-main">
                Browse a curated selection of books, from timeless classics to
                bestsellers, all in one place.
              </h3>
            </div>
          </div>
          <div className="col-sm-12 col-md-12 p-0" id="img-container"></div>
          <div className="col-sm-12 col-md-12 p-2 p-md-5 bg-light">
            <div className="container p-2 py-5 p-md-4 ">
              <h3 className="fs-3">Our Story</h3>
              <p className="lead">
                Libri Bookstore began as a passion project, driven by a vision
                of making literature more accessible. Our goal was to create a
                seamless platform where anyone could explore and enjoy a diverse
                collection.
              </p>
              <p className="lead">
                The journey brought its challenges—technical hurdles, content
                curation, and platform optimization pushed us to innovate and
                refine our approach. Through perseverance and a shared belief in
                the power of accessible knowledge, Libri evolved into a thriving
                online bookstore, connecting readers with stories that inspire,
                educate, and entertain.
              </p>
            </div>
          </div>
          <div className="col-sm-12 col-md-12 p-2 py-4 p-md-4 ">
            <div className="container p-2 p-md-4 ">
              {" "}
              <h6 className="fs-6 text-muted">VISION</h6>
              <h4 className="fs-4">
                Our Goal Is To Make Literature More Accessible
              </h4>
              <p className="lead">
                At Libri, our mission is to empower readers by offering seamless
                access to a thoughtfully curated collection of literature. We’re
                committed to delivering an intuitive, engaging, and inclusive
                platform.
              </p>
            </div>
            <div className="container p-2 p-md-4 ">
              <h4 className="fs-4">What Set's Us Apart ?</h4>
            </div>
          </div>
          {/* card one */}
          <div className="col-sm-12 col-md-4 px-4 px-md-5 py-4 ">
            <div class="card text-start p-2 border border-muted bg-light">
              <div class="card-body">
                <h4 class="card-title">Large Selection</h4>
                <h5 className="fs-5 text-muted pb-2">
                  Carefully Curated Catalog
                </h5>
                <p class="card-text lead">
                  We take pride in ourselves for providing our customers with
                  the best and rarest collection of Books.
                </p>
                <Link to="/catalog" class="nav-link d-flex gap-2">
                  <p className="text-main fw-medium">Explore Now</p>{" "}
                  <i className="bi bi-arrow-right fw-medium text-main"></i>
                </Link>
              </div>
            </div>
          </div>
          {/* card two */}
          <div className="col-sm-12 col-md-4 px-4 px-md-5 py-4 ">
            <div class="card text-start p-2 border border-muted bg-light">
              <div class="card-body">
                <h4 class="card-title">Accessible Platform</h4>
                <h5 className="fs-5 text-muted pb-2">
                  Intuitive And Engaging Platform
                </h5>
                <p class="card-text lead">
                  We consistently maintain high customer satisfaction through
                  our seamless online shopping experience.
                </p>
                <Link to="/catalog" class="nav-link d-flex gap-2">
                  <p className="text-main fw-medium">Explore Now</p>{" "}
                  <i className="bi bi-arrow-right fw-medium text-main"></i>
                </Link>
              </div>
            </div>
          </div>
          {/* card three */}
          <div className="col-sm-12 col-md-4 px-4 px-md-5 py-4 ">
            <div class="card text-start p-2 border border-muted bg-light">
              <div class="card-body">
                <h4 class="card-title">Free Delivery</h4>
                <h5 className="fs-5 text-muted pb-2">
                  Free Delivery On All Orders
                </h5>
                <p class="card-text lead">
                  We provide free standard shipping on all orders, our promise
                  of making literature more accessible.
                </p>
                <Link to="/catalog" class="nav-link d-flex gap-2">
                  <p className="text-main fw-medium">Explore Now</p>{" "}
                  <i className="bi bi-arrow-right fw-medium text-main"></i>
                </Link>
              </div>
            </div>
          </div>
          <div className="col-sm-12 col-md-12 p-4"></div>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default About;
