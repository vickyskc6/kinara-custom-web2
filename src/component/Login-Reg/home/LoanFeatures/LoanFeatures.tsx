import React from "react";
import SuccessTIckMark from "../../../Helper/successTickMark/SuccessTIckMark";
import './loanFeatures.css'

interface Props {text: String}

const LoanFeatures = ({text}: Props) => {
  return (
    <>
      <div className="features">
        <SuccessTIckMark />
        {text}
      </div>
    </>
  );
};

export default LoanFeatures;
