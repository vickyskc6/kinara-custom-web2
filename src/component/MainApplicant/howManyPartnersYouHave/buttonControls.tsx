import React from "react";
import ValueButton from "../../Helper/form/incrementDegrement/ValueShowButtons/ValueButton";
import ButtonControls from "../../Helper/form/incrementDegrement/plusAndMinusButton";
interface Props {
  input: any;
  maxVal?:any
  disabledField?:any;
}

const ButtonControlsForPartnerCount = ({ input,maxVal =7,disabledField }: Props) => {
  const partnersCount = (value: any, e: any) => {
    e.preventDefault();
    let updateVal = parseInt(value);

    input.onChange((prevVal: any) => {
      if (prevVal) {
        return {
          value: updateVal + parseInt(prevVal.value),
          type: "number",
          valueInfo: {},
        };
      } else {
        return { value: updateVal, type: "number", valueInfo: {} };
      }
    });
  };
  let { value } = input;
  return (
    <div className="howOldBusiness_wrapper">
      {/* year selector */}
      <ButtonControls
        sign={"−"}
        updateVal={(update: any, e: any) => partnersCount(update, e)}
        value={value.value ? value.value : 0}
        disabledField={disabledField}
      />
      <ValueButton number={value.value ? value.value : 0} letters={""} />
      <ButtonControls
        sign={"+"}
        updateVal={(update: any, e: any) => partnersCount(update, e)}
        maxVal={maxVal}
        value={value.value ? value.value:""}
        disabledField={disabledField}
      />
    </div>
  );
};

export default ButtonControlsForPartnerCount;
