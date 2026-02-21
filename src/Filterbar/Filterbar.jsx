import React from "react";
import "./Filterbar.css";

const Filterbar = () => {
  return (
    <>
      {/* item One */}
      <div className="container-fluid " id="Filterbar">
        <div className="container px-0 py-4 d-flex justify-content-between">
          <h5 className="fs-5 ">Selection Options</h5>
          <a href="#" className="nav-link">
            Clear All
          </a>
        </div>
        {/* Item One */}
        <div className="container  py-1 border-bottom border-2 border-secondary">
          <h4 className="fs-5">Fiction</h4>
          <ul className="list-unstyled">
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input pt-2 border-2 "
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Science Fiction
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Fantasy
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Mystery & Thrillers
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Romance
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Horror
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Adventure
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Dystopian
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Other
                </label>
              </div>
            </li>
          </ul>
        </div>
        {/* Item Two */}
        <div className="container  py-3  border-bottom border-2 border-secondary">
          <h4 className="fs-5">Non-Fiction</h4>
          <ul className="list-unstyled">
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input pt-2 border-2"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Biographies
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Business & Economics
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Personal Development
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Science & Technology
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  History
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Psychology
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Politics & Social Sciences
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Other
                </label>
              </div>
            </li>
          </ul>
        </div>
        {/* Item Three */}
        <div className="container  py-3  border-bottom border-2 border-secondary">
          <h4 className="fs-5">Educational</h4>
          <ul className="list-unstyled">
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input pt-2 border-2"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Text Books
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Reference Books
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Skills Development
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Science & Technology
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Language Learning
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Science
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Math
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="checkbox"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Physics
                </label>
              </div>
            </li>
          </ul>
        </div>
        {/* Item Four */}
        <div className="container  py-3 border-bottom border-2 border-secondary">
          <h4 className="fs-5">Format</h4>
          <ul className="list-unstyled">
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input pt-2 border-2"
                  type="Radio"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  All
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="Radio"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Hardcover
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="Radio"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Paperback
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="Radio"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  E-Book
                </label>
              </div>
            </li>
          </ul>
        </div>
        {/* Item Five */}
        <div className="container  py-3 border-2 border-secondary">
          <h4 className="fs-5"> Availability</h4>
          <ul className="list-unstyled">
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input pt-2 border-2"
                  type="Radio"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  All
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="Radio"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  In Stock
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="Radio"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Pre-Order
                </label>
              </div>
            </li>
            <li className="py-2">
              <div className="form-check">
                <input
                  className="form-check-input border-2"
                  type="Radio"
                  value=""
                  id="flexCheckDefault"
                />
                <label className="form-check-label" for="flexCheckDefault">
                  Out Of Stock
                </label>
              </div>
            </li>
          </ul>
        </div>
      </div>
      {/* <div className="container-fluid p-0 bg-success" id="Filterbar">
        <div className="accordion" id="accordion">
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseOne"
                aria-expanded="true"
                aria-controls="collapseOne"
              >
                Fiction
              </button>
            </h2>
            <div
              id="collapseOne"
              className="accordion-collapse collapse "
              data-bs-parent="#accordion"
            >
              <div className="accordion-body py-0">
                <div className="container px-0"></div>
                <ul className="list-unstyled">
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input pt-2 border-2"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        Science Fiction
                      </label>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input border-2"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        Fantasy
                      </label>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input border-2"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        Mystery & Thrillers
                      </label>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input border-2"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        Romance
                      </label>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input border-2"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        Horror
                      </label>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input border-2"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        Adventure
                      </label>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input border-2"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        Dystopian
                      </label>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div> */}
      {/* Item Two */}
      {/* <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseTwo"
                aria-expanded="true"
                aria-controls="collapseOne"
              >
                Non-Fiction
              </button>
            </h2>
            <div
              id="collapseTwo"
              className="accordion-collapse collapse "
              data-bs-parent="#accordion"
            >
              <div className="accordion-body py-0">
                <div className="container px-0"></div>
                <ul className="list-unstyled">
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input pt-2 border-2"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        Biographies
                      </label>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input border-2"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        Business & Economics
                      </label>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input border-2"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        Personal Development
                      </label>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input border-2"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        Science & Technology
                      </label>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input border-2"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        History
                      </label>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input border-2"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        Psychology
                      </label>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input border-2"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        Politics & Social Sciences
                      </label>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div> */}

      {/* Item Three */}
      {/* <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseThree"
                aria-expanded="true"
                aria-controls="collapseOne"
              >
                Educational
              </button>
            </h2>
            <div
              id="collapseThree"
              className="accordion-collapse collapse "
              data-bs-parent="#accordion"
            >
              <div className="accordion-body py-0">
                <div className="container px-0"></div>
                <ul className="list-unstyled">
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input pt-2 border-2"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        Text Books
                      </label>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input border-2"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        Reference Books
                      </label>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input border-2"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        Skills Development
                      </label>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input border-2"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        Art & Photography
                      </label>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input border-2"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        Academic & Research
                      </label>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input border-2"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        Language Learning
                      </label>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div> */}
      {/* Item Four */}
      {/* <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseFour"
                aria-expanded="true"
                aria-controls="collapseOne"
              >
                Format
              </button>
            </h2>
            <div
              id="collapseFour"
              className="accordion-collapse collapse "
              data-bs-parent="#accordion"
            >
              <div className="accordion-body py-0">
                <div className="container px-0"></div>
                <ul className="list-unstyled">
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input pt-2 border-2"
                        type="Radio"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        All
                      </label>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input border-2"
                        type="Radio"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        Hardcover
                      </label>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input border-2"
                        type="Radio"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        Paperback
                      </label>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input border-2"
                        type="Radio"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        E-Book
                      </label>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div> */}
      {/* Item Five */}
      {/* <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseFive"
                aria-expanded="true"
                aria-controls="collapseOne"
              >
                Availability
              </button>
            </h2>
            <div
              id="collapseFive"
              className="accordion-collapse collapse "
              data-bs-parent="#accordion"
            >
              <div className="accordion-body py-0">
                <div className="container px-0"></div>
                <ul className="list-unstyled">
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input pt-2 border-2"
                        type="Radio"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        All
                      </label>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input border-2"
                        type="Radio"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        In Stock
                      </label>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input border-2"
                        type="Radio"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        Pre-Order
                      </label>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="form-check">
                      <input
                        className="form-check-input border-2"
                        type="Radio"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        Out Of Stock
                      </label>
                    </div>
                  </li>
                </ul>
              </div>
            </div> 
          </div> 
        </div> 
      </div> */}
    </>
  );
};

export default Filterbar;
