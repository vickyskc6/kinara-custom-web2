import React from "react";
import './SuccessTick.css'

interface Props {size?:any}

const SuccessTIckMark = ({size}: Props) => {
  let isLargerSize = {
    circle:'largerTickMark_cirle',
    tickmark:'large_tickmark'
  }
  return (
    <>
      <span className={`loanFeatur_tickMark ${size ? isLargerSize.circle : ''}`}>
        <svg
          width="8"
          height="8"
          viewBox="0 0 8 8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6.83281 0.46875L3.16719 5.30156L1 3.13594L0 4.13594L3.33281 7.46875L8 1.46875L6.83281 0.46875Z"
            fill="#ffffff"
          />
        </svg>
      </span>{" "}
    </>
  );
};

export default SuccessTIckMark;
