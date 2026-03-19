import React from "react";
import "./currentResiAddress.css";

import {  getFormValues, getFormSyncErrors, isValid } from "redux-form";

import { connect } from "react-redux";

import { currentResiAddress, highMakDataHandler } from "../../../store/actions/mainApplicantActionCreator";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { useLocation } from "react-router-dom";
import { useCurrentResiAddress } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import PropertyAddress from "../../propertyDocument/PropertyAddress";

interface Props {
  buttonContainerState: (nex: boolean, status: any, back: boolean) => void;
  formValues: any;
  formSyncError: any;
  Meta: any;
  getAadharAddress: any;
  setCurrentResiBasedAddress: any;
  eligibilityFormValues: any
  loginRegState: any;
  hightMarkStoreRedux: any
}

interface localProps {
  input: any;
  meta: any;
  name: any;
}

interface setAddress {
  divsion: string;
  district: string;
  state: string;
}

const CurrentResitentAddress = ({
  formValues,
  formSyncError,
  setCurrentResiBasedAddress,

}: Props) => {


  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);


  let { typeBelowAddr, residenceAddr, } = useCurrentResiAddress()



  //if adhar card don't have then uploade this  values
  function currentAddressUpdateHandler(value: any) {
    const { state, district } = value;
    let { Applicant_Resi_AddrLocality } = formValues.mainApplicant;
    let setAddress = {
      Applicant_Resi_AddrDistrict: {
        value: district,
        type: "string",
        valueInfo: {},
      },
      Applicant_Resi_AddrState: {
        value: state,
        type: "string",
        valueInfo: {},
      },
      Applicant_Resi_AddrCity: {
        value: district,
        type: "string",
        valueInfo: {},
      },
      Applicant_Resi_AddrLocality: {
        value: Applicant_Resi_AddrLocality&&Applicant_Resi_AddrLocality.value?Applicant_Resi_AddrLocality.value:'',
        type: "string",
        valueInfo: {},
      },
    };

    setCurrentResiBasedAddress(setAddress);
  }


  return (
    <>
      <PropertyAddress custType='Applicant' docType='Resi' labelOne={typeBelowAddr} labelTwo={residenceAddr} formError={formSyncError} formValues={formValues.mainApplicant} formName={'mainApplicant'} callBack={currentAddressUpdateHandler} />
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    formValues: getFormValues("mainApplicant")(state),
    formSyncError: getFormSyncErrors("mainApplicant")(state),
    Meta: isValid("mainApplicant")(state),
    getAadharAddress: state.mainApplicant,

  };
};
const mapDistpatchToPprops = (dispatch: any) => {
  return {
    setCurrentResiBasedAddress: (aadharBasedAdd: any) => dispatch(currentResiAddress(aadharBasedAdd)),
    hightMarkStoreRedux: (data: any) => dispatch(highMakDataHandler(data))

  };
};
export default connect(
  mapStateToProps,
  mapDistpatchToPprops
)(CurrentResitentAddress);

