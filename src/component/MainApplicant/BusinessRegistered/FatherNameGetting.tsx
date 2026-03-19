import React from "react";
import { useLocation } from "react-router-dom";
import { Field } from "redux-form";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { TextBox } from "../../Helper/form/antdRf/antdRF";
import {  required } from "../../Helper/form/Validation/Validate";

interface Props {}

const FatherNameGetting = (props: Props) => {

    let location = useLocation();
    let currenPath = location.pathname;
  
    useWebLastAccessScreen(currenPath);
  return (
    <div className="md-height  sm-mobileView">
      <Field
        type="text"
        component={TextBox}
        placeholder="Type here"
        minLength={3}
        maxLength={25}
        labelOne={"Type your"}
        labelTwo={"Fathers Name"}
        validate={[required]}
        name="Applicant_fatherName"
      />
    </div>
  );
};

export default FatherNameGetting;
