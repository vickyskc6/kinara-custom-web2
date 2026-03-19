import React from "react";
import EligibilityCompleteAndFailure from "../../../Helper/EligibilityCompleteAndFailure/EligibilityCompleteFailure";
import happyMan from "../../../../assets/images/happyMan.svg";
import Header from "../../../Helper/header/Header";

interface Props {}

const ContactUseEligibleScreen = (props: Props) => {
  return (
    <>
      <div style={{marginBottom:"50px"}}>
        <Header title="Connect With Us" closeBtn={true} />
      </div>
      <div className="eligibityStatus md-height sm-mobileView">
        <EligibilityCompleteAndFailure
          status={happyMan}
          msgOne={
            "Thank you for being a valued Kinara Customer. Our team will contact you shortly to continue your application process."
          }
          msgTwo={
            "If you want to speak with us right away, you can call us tollfree at 1800-103-2683 (Mon-Fri from 9:30 a.m.-5:30 p.m.)"
          }
        />
      </div>
    </>
  );
};

export default ContactUseEligibleScreen;
