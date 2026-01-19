import React from 'react';
// import companylogo from "/assets/images/logo.png";
import banner from "../../assets/images/slider/1.jpg";
import companylogo from "../../assets/images/logo.png";


const Header1 = () => {
  return (
    <>
      <div className="ed-top">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="ed-com-t1-left">
                <ul>
                  <li>
                    <a href="#">
                      Contact: Y 472 Naraina New Delhi, U.P. Gorakhpur
                    </a>
                  </li>
                  <li>
                    <a href="#">Phone: +91-8009-583-477</a>
                  </li>
                </ul>
              </div>
              <div className="ed-com-t1-right">
                <ul>
                  <li>
                    <a href="#!" data-toggle="modal" data-target="#modal1">
                      Sign In
                    </a>
                  </li>
                  <li>
                    <a href="#!" data-toggle="modal" data-target="#modal2">
                      Sign Up
                    </a>
                  </li>
                </ul>
              </div>
              <div className="ed-com-t1-social">
                <ul>
                  <li>
                    <a href="#">
                      <i className="fa fa-facebook" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a href="#">
                      <i className="fa fa-google-plus" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a href="#">
                      <i className="fa fa-twitter" aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header1;
