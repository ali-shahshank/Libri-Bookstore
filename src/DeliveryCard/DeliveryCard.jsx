import React from "react";
import "./DeliveryCard.css";

const DeliveryCard = () => {
  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-sm-12 col-md-12 p-2 p-md-4 ">
            <div className="col-sm-12 col-md-12 p-4">
              <div className="col-sm-12 col-md-12 p-2 primary d-flex flex-column flex-md-row justify-content-center rounded-2 ">
                <div className="col-sm-12 col-md-3 p-2 text-light  d-flex justify-content-center align-items-center">
                  <img src="Delivery.png" className="img-fluid w-100" alt="" />
                </div>
                <div className="col-sm-12 col-md-9 p-2 p-md-4 primary text-light">
                  <div className="card-body py-4 p-2">
                    <h3 className="card-title pb-2">
                      Free Delivery On Every Order
                    </h3>
                    <p className="card-text lead">
                      Enjoy free standard shipping on all purchases, plus a
                      hassle-free return process. Shop with confidence and get
                      your favourite books.
                    </p>
                  </div>
                  <div className="container p-2 px-md-0">
                    <button className="btn btn-lg btn-light rounded-pill px-4">
                      Order Now
                    </button>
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

export default DeliveryCard;
