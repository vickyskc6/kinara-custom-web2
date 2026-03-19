import React, { useState, useEffect } from "react";
import OtpInput from "react-otp-input";
import { message } from "antd";
import "./indexNominee.css";
import SuccessTIckMark from "../../Helper/successTickMark/SuccessTIckMark";
import { inputDateFormateChange, getISODate } from '../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant'
// past:'30d',next:'30d'
const NomineeDob = ({ input, criteria = {},errorMsg='Invalid Date',isDisabled=false }) => {

  const [dob, setdob] = useState("");
  const [validData, setvalidData] = useState(false);
  useEffect(() => {

    setdob(input.value.value);
  }, [input])
  const dobChange = (otp) => {
    if (otp.length === 8) {
      var d = new Date(otp.replace(/(\d\d)(\d\d)(\d\d\d\d)/, "$3-$2-$1"));
      function resetValue(params) {
        message.warn(errorMsg);
        input.onChange({
          type: "String",
          value: "",
          valueInfo: {
            date: "Invalid",
          },
        });
      }
      // eslint-disable-next-line eqeqeq
      if(d.getDate() !== parseInt(otp.toString().slice(0,2)))return  resetValue()
      if ((criteria.start || criteria.end) && d.toLocaleString() !== "Invalid Date" ) {
        //end date should be greater than input date 
        if (criteria.end && criteria.end <= d) return resetValue();
        //start date should be less than input date 
        if (criteria.start &&criteria.start >= d) return resetValue();
      } 
      if (d.toLocaleString() === "Invalid Date") {
        message.warn(errorMsg);
        input.onChange({
          type: "String",
          value: "",
          valueInfo: {
            date: "Invalid",
          },
        });
      } else {
        setvalidData(true);
        input.onChange({
          type: "String",
          value: otp,
          valueInfo: {
            date: "Valid",
            dateIsoFormate: getISODate(inputDateFormateChange(otp))
          },
        });
      }
    } else {
      setvalidData(false)
      input.onChange({
        type: 'string',
        value: otp,
        valueInfo: { date: 'Invalid' }
      })
    };
    setdob(otp);
  };

  // useEffect(() => {
  //   if (input.value.value) {
  //     setdob(input.value.value);
  //   }
  // });
  return (
    <div className="dobCOntainer">
      <OtpInput
        value={dob}
        onChange={dobChange}
        numInputs={8}
        separator={<span>{ }</span>}
        placeholder="DDMMYYYY"
        containerStyle={"dob"}
        isInputNum={true}
        isDisabled={isDisabled}
      />
      <span
        style={{
          position: "relative",
          /* left: 0; */
          top: "-23px",
          left: "90%",
        }}
      >
        {validData ? <SuccessTIckMark /> : ""}
      </span>
    </div>
  );
};

export default NomineeDob;
