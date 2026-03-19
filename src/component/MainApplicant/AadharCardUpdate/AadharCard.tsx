import { message } from "antd";
import React, { useEffect, useState } from "react";
import {  useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { Field, getFormValues } from "redux-form";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import { useMainApplicantMapingValues } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { getAddressBasedOnPincode, missingDocuValuesAdhar } from "../../../store/actions/mainApplicantActionCreator";
import Uploader from "../../Helper/Uploader/Uploader";
import { GetcityStateNameBasedOnPinNumber } from "../getStatecityBasedOnpinNumber/getStatecityBasedOnpinNumber";
import { customeGet } from "../PutRequestForMainApplicant/PutRequestForMainApplicant";
import "./Aadhar.css";

interface Props {}

const AadharCard = (props: Props) => {
  const mainApplicantValues: any = useSelector((state: any) => getFormValues("mainApplicant")(state));
  const eligibility = useSelector((state: any) => state.eligibilityContainer);
  const exstFrntAdhar =  customeGet(eligibility,'existingCustomerValue.applicantDetails.applicantAadharFront',null);
  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);

  const dispatch = useDispatch()

  let aadharData = mainApplicantValues.mainApplicant.adharCard;
  let { type, value } = aadharData;

  //labels for multi languages
  let { UploadYour, aadharCard, aadharImg } = useMainApplicantMapingValues();

  let aadharSide: any;

  if (type === "aadhaar back") aadharSide = "aadhaar front bottom" || "aadhaar front top";
  else if (type === "aadhaar front bottom" || type === "aadhaar front top") aadharSide = "aadhaar back";

  const [pincodeVal, setpincodeVal] = useState<any>(false)

  let valInfo = customeGet(mainApplicantValues, 'mainApplicant.aadharCardAnotherSide', null)
  useEffect(() => {

    const firstPagePin = mainApplicantValues.mainApplicant.adharCard.valueInfo?.address?.pin;
    const frontAdharNum = mainApplicantValues.mainApplicant.adharCard.value === '' ? true : false;

    if (valInfo && (valInfo.valueInfo.address.pin || firstPagePin)) {
      const upDateCityState = async (pin: any) => {
        let resp: any = await GetcityStateNameBasedOnPinNumber(pin);
        let validResp = typeof resp === 'string' ? message.info(resp) : '';
        setpincodeVal(validResp ? false : true)
        let { division, region, taluk, district, state }: any = resp;
       dispatch( getAddressBasedOnPincode({ division, region, taluk, district, state }));
      };
      let pin = valInfo && (valInfo.valueInfo.address?.pin || firstPagePin);
      upDateCityState(pin);
    } else if (valInfo) {
      setpincodeVal('pincodeNotAvail');
      const data: any = { 'aadharPincode': false }
      if (frontAdharNum) data.aadharNumber = false;
      dispatch(missingDocuValuesAdhar(data))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [valInfo && valInfo.valueInfo && valInfo.valueInfo.address]);
  let isValidPage = valInfo && (valInfo.value || valInfo.valueInfo) && pincodeVal ? true : false;
  useCustomeButtonControls(true, 29, isValidPage);

 const getImgValOnly = exstFrntAdhar && !valInfo ? true:false;
  return (
    <>
      <div className="md-height sm-mobileView">
        <Field
          name="aadharCardAnotherSide"
          type={"adharCard"}
          component={Uploader}
          labelOne={UploadYour === "Upload your" ? UploadYour : aadharCard}
          labelTwo={UploadYour === "Upload your" ? 'Aadhaar Card' : ''}
          aadharSide={aadharSide}
          PrevNumber={value}
          existingDocsValues={[]}
          valueInfoData = {getImgValOnly ? aadharData:''}
        />
        <span className="aadhar_sideMsg">{aadharSide.includes('front') ? aadharImg.aadhaarFront : aadharImg.aadharBack}</span>
      </div>
    </>
  );
};


export default AadharCard;
