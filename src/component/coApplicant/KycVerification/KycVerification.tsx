import React from "react";
import circleSpinner from "../../../assets/images/circleSpinner.gif";
import "./kyc.css";
import TickMark from "../../Helper/successTickMark/SuccessTIckMark";
import { useLocation, useHistory } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { useCustomeButtonControls, useRemoveBackgroundImga } from "../../../customeHooks/buttonControls/buttonControls";
import { useSelector } from "react-redux";
import { useBusinessDetailsLabels } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { isMobileDevice } from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";

interface Props {
  successTickMark?: any;
  currentStage?: string,
  currentCoAppCount?: any;
}

const KycVerification = ({ successTickMark, currentStage, currentCoAppCount }: Props) => {
  const coAppState: any = useSelector((state: any) => state.coApplicant);


  useCustomeButtonControls(true, 222, 'hideThisBtn')

  let { coApplicantComplete } = coAppState;
  if (successTickMark) {
    coApplicantComplete = false;
  }
  //set current path in redux store
  let location = useLocation();
  let history = useHistory();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath, currentCoAppCount);

  let { kycVerify: { labelOne, labelTwo, labelThree }, kycComplete: { labelOne: completeOne, labelTwo: completeTwo } } = useBusinessDetailsLabels()

  useRemoveBackgroundImga(true);

  let kycOnProgressText: any = {};
  if (currentStage === 'Existingeligibility') {
    kycOnProgressText.textOne = labelThree;
    kycOnProgressText.textTwo = labelTwo;
  } else if (coApplicantComplete === "not complete") {
    history.push("/coApplicant/serlockApiFailure");
  } else if (!coApplicantComplete) {
    kycOnProgressText.textOne = labelOne;
    kycOnProgressText.textTwo = labelTwo;
  } else if (coApplicantComplete) {
    kycOnProgressText.textOne = completeOne;
    kycOnProgressText.textTwo = completeTwo;
  }
  const mobileDevice = isMobileDevice()

  return (
    <div className="kyc_container " style={{'maxHeight':`${mobileDevice?'50vh':''}`}} >
      <div className="kyc_content">
        <div className="kyc_message">{kycOnProgressText.textOne}</div>
        <div className="spinner_image">
          {coApplicantComplete ? (
            <div className="tickMark_kyc">
              {" "}
              <TickMark size={"larger"} />{" "}
            </div>
          ) : (
            <img loading="lazy" src={circleSpinner} alt="spinner" />
          )}
        </div>
        <div className="kyc_message">{kycOnProgressText.textTwo}</div>
      </div>
    </div>
  );
};

export default KycVerification;
