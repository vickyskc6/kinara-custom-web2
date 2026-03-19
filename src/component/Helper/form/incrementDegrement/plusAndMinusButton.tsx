import React from "react";
import "./updateButton.css";

interface Props {
  sign: any;
  updateVal: any;
  value?: number;
  maxVal?:any;
  existingValue?:boolean;
  disabledField?:any;

}

const ButtonControls = ({ sign, updateVal, value,maxVal,existingValue,disabledField }: Props) => {
  return (
    <>
      <button
        className="update_buttons"
        disabled={(sign === "−" && !value) || (sign === '+' && value === maxVal) || (existingValue===true || disabledField) ? true : false}
        onClick={(e) => (sign === "+" ? updateVal(1, e) : updateVal(-1, e))}

      >
        <span style={{padding:'0px'}}>{sign}</span>
      </button>
    </>
  );
};

export default ButtonControls;
