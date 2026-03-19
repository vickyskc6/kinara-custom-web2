import React from "react";
import { useBusinessDetailsLabels, useContackUsTranslation } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import EligibilityCompleteAndFailure from "../../Helper/EligibilityCompleteAndFailure/EligibilityCompleteFailure";
import sad_women from "../../../assets/images/sad_women.svg";
import happyWomen_women from "../../../assets/images/Happy_Woman_03 1.svg";
import sadMan from "../../../assets/images/sadMan.svg";
import callCenterMen from '../../../assets/images/Call Center_Man.png';
import { useSelector } from "react-redux";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import { useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";

interface Props { apiFailed?: any; message?: any }

const KycSuccessAndFailure = ({ apiFailed, message = '' }: Props) => {
  const businessDetailsStateVal: any = useSelector((state: any) => state.businessDetails.screenigCustResp);
  const existingCustomerValChecking = useSelector((state: any) => state.eligibilityContainer.existingCustomerValue)
  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);

  let {
    failureLabel: { unabletoHelpYouLabel, pleaseReachOut },
    apiFailure: { techIssues, tryAgain }
  } = useContackUsTranslation();
  let { kycSuccess } = useBusinessDetailsLabels()



  useCustomeButtonControls(true, 1000, true);
  const failedCase = location.pathname === '/eligibilityCheck/applicationRejectedByPropertyValuation' ? true:false;
   useCustomeButtonControls(failedCase ? false:true,  failedCase?2000:1000,  failedCase?'hideThisBtn':true);

  let kycStatusImage: any,
    kycCurrentStatus: any = {};
  if (location.pathname === '/nomineeAdhaar/perdix-udyogFails') {
    kycStatusImage = sad_women;
    kycCurrentStatus.msgOne = unabletoHelpYouLabel;
    kycCurrentStatus.msgTwo = pleaseReachOut;

  }

  if (apiFailed === 'serlockApiFailed') {
    kycStatusImage = sadMan;
    kycCurrentStatus.msgOne = techIssues;
    kycCurrentStatus.msgTwo = tryAgain;

  } else if(apiFailed ==='calCenter'){
      kycStatusImage = callCenterMen;
      kycCurrentStatus.msgOne = message.messageOne; 
      kycCurrentStatus.msgTwo =message.messageTwo; 
  }else {
    let kycStatus = (businessDetailsStateVal.data && businessDetailsStateVal.data.screening_status === "success") || existingCustomerValChecking.businessEntity ? true : false;
    if (!location.pathname.includes('applicationRejected')&&((kycStatus && location.pathname !== '/nomineeAdhaar/perdix-udyogFails' && apiFailed !== 'Rejected') || (apiFailed !== 'Rejected' && !location.pathname.includes('endingPage')))) {
      kycStatusImage = happyWomen_women;
      kycCurrentStatus.msgOne = kycSuccess;
      kycCurrentStatus.msgTwo = "";
    } else {
      kycStatusImage = sad_women;
      kycCurrentStatus.msgOne = message || unabletoHelpYouLabel;
      kycCurrentStatus.msgTwo = message ? '' : pleaseReachOut;
    }

  }

  return (
    <div className="eligibityStatus md-height sm-mobileView" style={{ marginLeft: "auto" }}>
      <EligibilityCompleteAndFailure
        status={kycStatusImage}
        msgOne={kycCurrentStatus.msgOne}
        msgTwo={kycCurrentStatus.msgTwo}
      />
    </div>
  );
};

export default KycSuccessAndFailure;