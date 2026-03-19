import React from "react";
import "./loanRange.css";

interface Props {loanRange:Number}

const LoanRange = ({loanRange}: Props) => {
  return (
    <>
      <div className="loan_range">
        <span className='money_sign'>
          <svg
            width="17"
            height="17"
            viewBox="0 0 17 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8.49911 0C3.81243 0 0 3.81443 0 8.50099C0 13.1877 3.81253 17 8.49911 17C13.1858 17 17 13.1877 17 8.50099C17.0001 3.81443 13.1858 0 8.49911 0ZM5.41289 3.53537H12.8594L12.0709 5.07556H9.79825C9.89951 5.27048 9.98202 5.47449 10.0354 5.69241H12.6685L11.9997 6.99743H10.0334C9.75019 8.1571 8.74042 9.03324 7.51788 9.10628L10.8681 13.7403L9.09277 13.7729L4.99836 8.11342L4.68036 7.67379L5.86778 7.65307V7.64319H6.25911H6.45571H7.35592C7.83104 7.6426 8.22306 7.37889 8.44503 6.99743H4.81331L5.48227 5.69241H8.44503C8.26639 5.38625 7.98293 5.15156 7.62575 5.07556H4.62253L5.41091 3.53537H5.41289Z"
              fill="#ffffff"
            />
          </svg>
        </span>

  <span className="loan_laks">{loanRange}</span>

        <span className='laks_letter'>Lakh</span>
      </div>
    </>
  );
};

export default LoanRange;
