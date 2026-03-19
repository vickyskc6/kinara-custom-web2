import React from "react";
import { getFormSyncErrors, getFormValues } from "redux-form";

import { useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { connect, useSelector } from "react-redux";
import { businessAddress } from "../../../store/actions/BusinessDetails";
import { useBusinessDetailsLabels, useCoApplicantLabels, } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import PropertyAddress from "../../propertyDocument/PropertyAddress";

interface Props {
  currentCoAppCount: any;
  currentResiAddressBasedOnPin: any;
  pageHeading: any;
  businessAddressDetails: any;
}

const BusinessDetailsTypeCurrendAddress = ({ businessAddressDetails, }: Props) => {
  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);

  const BusinessDetailsForm: any = useSelector((state) => getFormValues("BusinessDetails")(state));
  const formSyncError: any = useSelector((state: any) => getFormSyncErrors("BusinessDetails")(state));
  const mainApplicantFormValues: any = useSelector((state) => getFormValues("mainApplicant")(state));

  let businessType = mainApplicantFormValues?.mainApplicant?.businessRegistered?.value;


  const eligibilityCheckFormValues: any | object = useSelector((state: any) => getFormValues("eligibilityCheck")(state));
  const loginRegStateValues: any = useSelector((state: object | any) => state.loginReg);
  const { discondinueCustomerData } = loginRegStateValues


  let { pincode } = eligibilityCheckFormValues ? eligibilityCheckFormValues.eligibilityCheck : discondinueCustomerData;

  let { businessAddTit } = useBusinessDetailsLabels();
  let { reporteeDetails: {currentRegBusinessAddr :businessAddTitPvt} } = useCoApplicantLabels()
  const { labelOne, labelTwo } = businessType !== "LC003" ? businessAddTit : {labelOne:businessAddTitPvt,labelTwo:''};
  console.log(businessType);
  

  const callBackHandler = (value: any) => {
    let { state, district } = value;

    businessAddressDetails(state, district);
  }

  return (
    <>
      <PropertyAddress custType={'Applicant'} docType={'Business'} labelOne={labelOne} labelTwo={labelTwo} formValues={BusinessDetailsForm.businessDetails && BusinessDetailsForm.businessDetails} formError={formSyncError} formName={'businessDetails'} callBack={callBackHandler} defVal={{ pincode: pincode }} />
    </>
  );
};

const mapDisPatchToProps = (dispatch: any) => {
  return {
    businessAddressDetails: (state: any, district: any) =>
      dispatch(businessAddress(state, district)),
  };
};
export default connect(null, mapDisPatchToProps)(BusinessDetailsTypeCurrendAddress);
