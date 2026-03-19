import React from "react";
import "./welcome.css";
import { Field, getFormSyncErrors, getFormValues, isValid } from "redux-form";
import { TextBox, DashedInputField } from "../../Helper/form/antdRf/antdRF";
import { connect } from "react-redux";
import { required, email, minLength4, minLength6 } from "../../Helper/form/Validation/Validate";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { useLocation } from "react-router-dom";
import { useEligibilityCheckSectionString, } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { useCustomeButtonControls, useUpdateAdjustSDK } from "../../../customeHooks/buttonControls/buttonControls";
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
// import { reset } from 'redux-form'

interface Props {
  containerState: any;
  values: any;
  dirty: any;
  syncErrors: any;
  isValidMeta: any;
  resetForm: any;
}

const Welcome = (props: Props) => {
  let { values, syncErrors } = props;

  //get syncErrors
  let Errors: any;
  if (syncErrors.hasOwnProperty("eligibilityCheck")) {
    let key = Object.keys(syncErrors.eligibilityCheck);
    Errors = key.some((value: any, index: any) => {
      return !["eligibile_BusinessName", "pincode", "emailAddress"].includes(value) ? false : true;
    });
  }
  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;

  useWebLastAccessScreen(currenPath);
  let { businessName, businessPinCode, emailAddressOptionalStrins, languageValues, } = useEligibilityCheckSectionString();


  const pincodeVal = customeGet(values, `eligibilityCheck.pincode.value`, null);
  let isvalid = pincodeVal && pincodeVal.toString().length === 6 ? true : false;
  useCustomeButtonControls(true, 20, isvalid && !Errors ? true : false)
  useUpdateAdjustSDK({mount:'business_info_screen',unmount:isvalid && !Errors ?'next_business_info':''})
  useUpdateAdjustSDK({mount:isvalid ?'af_login':'',unmount:''})



  

  return (
    <div className="md-height welcom_wraper sm-mobileView fitMblView">
      {/* <DynamicFields fieldType={'reasonForLoan'} /> */}
      {/* <DynamicFields fieldType={'preferredEmi'} />
      <DynamicFields fieldType={'businessType'} />
       <DynamicFields fieldType={'sector'} />
      <DynamicFields fieldType={'subSector'} /> */}
      {!location.pathname.includes('/lanPincodeEmail') && <Field
        type="text"
        component={TextBox}
        placeholder="Type here"
        minLength={4}
        maxLength={40}
        labelOne={businessName.label ? "" : "What is your"}
        labelTwo={businessName.label ? businessName.label : "Business Name?"}
        validate={[required, minLength4]}
        name="eligibile_BusinessName"
        smallTextLabel={languageValues === "Tamil" ? true : false}
      />}
      <Field
        type="number"
        component={DashedInputField}
        // placeholder={"-"}
        labelOne={businessPinCode.label ? "" : "Enter your"}
        labelTwo={businessPinCode.label ? businessPinCode.label : "Business Pincode"}
        name={"pincode"}
        maxLength={6}
        validate={[required, minLength6]}
        isNumber={true}
        smallTextLabel={languageValues === "Tamil" ? true : false}
        placeholder={'------'}
      />
      <Field
        component={TextBox}
        placeholder={"Type here"}
        minLength={6}
        labelOne={emailAddressOptionalStrins.label ? "" : "What is your"}
        labelTwo={emailAddressOptionalStrins.label ? emailAddressOptionalStrins.label : "Email ID? (Optional)"}
        name={"emailAddress"}
        type="text"
        isEmail={true}
        validate={[email]}
        smallTextLabel={languageValues === "Tamil" ? true : false}
      />
    </div>
  );
};

const mapDispatchToProps = (dispatch: any, ownProps: any) => { return {}; };

export default connect(
  (state) => ({
    values: getFormValues("eligibilityCheck")(state),
    syncErrors: getFormSyncErrors("eligibilityCheck")(state),
    isValidMeta: isValid("eligibilityCheck")(state),
  }),
  // null,
  mapDispatchToProps
)(Welcome);
