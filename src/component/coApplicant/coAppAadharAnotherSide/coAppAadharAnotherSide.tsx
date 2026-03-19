import { message } from "antd";
import React, { useContext, useEffect, useState } from "react";
import { connect, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { Field, getFormValues } from "redux-form";
import CoAppContext from "../../../Context/CoAppContext";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import { useCoApplicantLabels, useMainApplicantMapingValues } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { aadharPinBasedAddress } from "../../../store/actions/coApplicantActionCreator";
import Uploader from "../../Helper/Uploader/Uploader";
import { GetcityStateNameBasedOnPinNumber } from "../../MainApplicant/getStatecityBasedOnpinNumber/getStatecityBasedOnpinNumber";
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import { languageStringSet } from "../putRequestForCoApplicant/putRequestForCoApplicant";

interface Props {
  getStateCityAdharPinBased: any;
}

const CoAppAadharAnotherSide = ({ getStateCityAdharPinBased, }: Props) => {


  const context = useContext(CoAppContext)
  const { coAppCnt, currentCoAppCount, pageHeading } = context;

  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath, currentCoAppCount);
  const [button, setbutton] = useState(true)

  const coApplicantStateVal: any = useSelector((state: any) => getFormValues("coApplicant")(state));


  // let isExistingValues = useSelector((state: any) => state.mainApplicant);
  // let exitingValues = isExistingValues.duplicateVal;

  let { type, value } = coApplicantStateVal.coApplicant[`${currentCoAppCount}_aadharVar`];

  let aadharSide: any;

  if (type === "aadhaar back") {
    aadharSide = "aadhaar front bottom" || "aadhaar front top";
    // message.warning("Please upload aadhar front image");
  } else if (type === "aadhaar front bottom" || type === "aadhaar front top") {
    aadharSide = "aadhaar back";
    // message.warning("Please upload aadhaar back image");
  }
  const coAppAdhar = coApplicantStateVal.coApplicant[`${currentCoAppCount}_aadharCardAnotherSide`]
  const coAppAdharfirstPage = coApplicantStateVal.coApplicant[`${currentCoAppCount}_aadharVar`]

  let isValidPage: any = coAppAdhar && (coAppAdhar["value"] || coAppAdhar["valueInfo"]) ? true : false;



  useEffect(() => {
    const upDateCityState = async (pin: any) => {
      //call pincod api to get division
      let resp = await GetcityStateNameBasedOnPinNumber(pin);
      let validResp = typeof resp === 'string' ? message.info(resp) : '';
      setbutton(validResp ? false : true)
      let { division, region, taluk, district, state }: any = resp;
      let aadharCardName = [`${currentCoAppCount}_aadharVar`];


      //store values to redux
      getStateCityAdharPinBased({ division, region, taluk, district, state }, aadharCardName);
    };

    const backPagePin = customeGet(coAppAdhar, 'valueInfo.address.pin', null);
    const frontPagePin = customeGet(coAppAdharfirstPage, 'valueInfo.address?.pin', null)
    if (backPagePin || frontPagePin) {
      let pin = (backPagePin || frontPagePin);
      if (pin) upDateCityState(pin);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coApplicantStateVal["coApplicant"] && (coAppAdhar && coAppAdhar["valueInfo"]),]);
  let { idProof: { aadharNextPage: { coApp, pvtltd, partnership } } } = useCoApplicantLabels();
  let { aadharImg } = useMainApplicantMapingValues();

  let aadharCardLabelNextpage: any = languageStringSet(pageHeading, coApp, partnership, pvtltd, coAppCnt)

  useCustomeButtonControls(true, 55, isValidPage && button);
  return (
    <div>
      <div className="md-height sm-mobileView">
        <Field
          name={`${currentCoAppCount}_aadharCardAnotherSide`}
          type={aadharSide ? "adharCard" : 'withoutParser'}
          component={Uploader}
          labelOne={aadharCardLabelNextpage ? aadharCardLabelNextpage.labelOne : ''}
          labelTwo={aadharCardLabelNextpage ? aadharCardLabelNextpage.labelTwo : ''}
          aadharSide={aadharSide}
          PrevNumber={value}
          existingDocsValues={[]}
        />
        <span className="aadhar_sideMsg">{aadharSide && aadharSide.includes('front') ? aadharImg.aadhaarFront : aadharImg.aadharBack}</span>
      </div>
    </div>
  );
};

const mapDisPatchToProps = (dispatch: any) => {
  return {
    getStateCityAdharPinBased: (address: any, procVarName: any) =>
      dispatch(aadharPinBasedAddress(address, procVarName)),
  };
};
export default connect(null, mapDisPatchToProps)(CoAppAadharAnotherSide);
