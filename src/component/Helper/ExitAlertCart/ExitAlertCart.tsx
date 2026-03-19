import React from "react";
import "./ExitCart.css";

interface Props { backToAckPage: any, goToHome: any, topLabelOne: string, topLabelTwo: string, bodyLabel: string, exitBtnTxt?: string ,height?:string}

const ExitAlertCart = ({ backToAckPage, goToHome, topLabelOne, topLabelTwo, bodyLabel, exitBtnTxt = 'Exit' ,height=''}: Props) => {
  return (
    <div className='Card_center' >
      <div className="exit_cart" style={{ height: height || "510px" }}>
        <div className="top_section">
          <span>{topLabelOne}</span>
          <span>

            {topLabelTwo}
          </span>
        </div>
        <div className="body_section">
          <div className="body_txt">

            {bodyLabel}
          </div>
          <div className="body_buttons">
            <button className="back" onClick={backToAckPage}>
              <svg
                width="9"
                height="14"
                viewBox="0 0 9 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.16684 13.5L8.69434 11.9725L3.73267 7L8.69434 2.0275L7.16684 0.5L0.666836 7L7.16684 13.5Z"
                  fill="#ffffff"
                />
              </svg>
            </button>
            <button className="exit" onClick={goToHome}>{exitBtnTxt}</button>
          </div>
        </div>
      </div>
    </div >
  );
};

export default ExitAlertCart;
