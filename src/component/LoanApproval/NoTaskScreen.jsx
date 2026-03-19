import React from "react";
import Header from "../Helper/header/Header";
import final from "../../assets/images/Call Center_Man.png";
import './SanctionDetails/complete.css'
const NoTaskScreen = () => {
  return (
    <div>
      <Header title={"Application Review"} phoneICon={true} />
      <div className="parent">
        <div className="innerdiv">
          <div className="sencondInnerDiv">
            <img loading='lazy' src={final} alt={"...loding"} />
          </div>
        </div>
        <div className="innerdiv">
          <div className="thirdInnerDiv">
            <span className="spa">Your application requires further review</span>
            <span className="spa">A Kinara officer will call you</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoTaskScreen;
