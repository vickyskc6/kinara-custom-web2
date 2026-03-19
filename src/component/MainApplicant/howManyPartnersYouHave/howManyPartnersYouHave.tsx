import React from "react";
import { connect } from "react-redux";
import { useLocation } from "react-router-dom";

import { Field, getFormValues } from "redux-form";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import { useMainApplicantMapingValues } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { combinedLabel } from "../../Helper/form/antdRf/antdRF";
import { customeGet } from "../PutRequestForMainApplicant/PutRequestForMainApplicant";
import ButtonControlsForPartnerCount from "./buttonControls";

interface Props {
  mainApplicantFormValues: any;
  getIntanceId: any;
}

const HowManyPartnersYouHave = ({
  mainApplicantFormValues,
}: Props) => {

  let { howManyPartnerDoesYouHave: { labelOne, labelTwo } } = useMainApplicantMapingValues()

  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath, '/mainApplicant/coApplicantProceed');
  const coApCnt = customeGet(mainApplicantFormValues, `mainApplicant.No_Of_Partner.value`, null)
  let isValidPage = coApCnt && coApCnt > 1;
  useCustomeButtonControls(true, 15, isValidPage ? true : false);

  let businessType = mainApplicantFormValues.mainApplicant.businessRegistered;
  let modifyLabelOne = businessType['value'] === "LC003" ? labelOne.replace('Partners', 'Director') : labelOne;
  return (
    <div className="md-height sm-mobileView">
      <div style={{ marginBottom: "20px" }}>
        {combinedLabel(modifyLabelOne, labelTwo)}
      </div>
      <Field name="No_Of_Partner" component={ButtonControlsForPartnerCount} />
    </div>
  );
};


const mapStateToProps = (state: any) => {
  return {
    mainApplicantFormValues: getFormValues("mainApplicant")(state),
    getIntanceId: state.loginReg,

  };
};

export default connect(mapStateToProps, null)(HowManyPartnersYouHave);
