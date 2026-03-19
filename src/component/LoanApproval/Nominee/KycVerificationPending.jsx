import React, { useEffect, useState } from "react";
import Header from "../../Helper/header/Header";
import EligibilityCompleteAndFailure from "../../Helper/EligibilityCompleteAndFailure/EligibilityCompleteFailure";
import IncomeVerificationFooter from "../../IncomeVerification/IncomeVerificationFooter";
import "../../IncomeVerification/index.css";
import women from "../../../assets/images/Call Center_Woman.png";
import man from "../../../assets/images/Happy_Woman_03 1.svg";
const KycVerificationPending = (props) => {
  const [disableButton, setDisableButton] = useState(true);
  const [hideBackButton] = useState(true);
  const [hideButton] = useState(false);
  const [waitiamge, setWaiImage] = useState(women);
  const [bdyText, setBdyText] = useState(
    "We will contact you in 24 hours to complete your KYC verification."
  );

  useEffect(() => {
    setTimeout(() => {
      setDisableButton(false);
      setWaiImage(man);
      setBdyText("Congratulations! You are eligible to continue");
    }, 2000);
  });

  const gotoNextPage = () => {
    props.history.push("/goodBusiness");
  };

  return (
    <div>
      <Header title={"KYC Verification Pending"} phoneICon={true} />
      <div className="eligibityStatus md-height sm-mobileView">
        <EligibilityCompleteAndFailure centerAlign={true} status={waitiamge} msgOne={bdyText} />
      </div>
      <div className="hell">
        <IncomeVerificationFooter
          hideBackButton={hideBackButton}
          hideButton={hideButton}
          disableButton={disableButton}
          gotoNextPage={gotoNextPage}
          // gotoPreviousPage={gotoPreviousPage}
          footerValue={68}
        />
      </div>
    </div>
  );
};

export default KycVerificationPending;
