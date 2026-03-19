/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import { connect } from "react-redux";
import { Field, getFormValues, getFormSyncErrors } from "redux-form";
import "./howOldYourBusiness.css";
import IncrementDegrement from "../../Helper/form/incrementDegrement/IncrementDegrement";
import { useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { useEligibilityCheckSectionString } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage';
import { useCustomeButtonControls, useUpdateAdjustSDK } from "../../../customeHooks/buttonControls/buttonControls";
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";


interface Props {
  values: any;
  syncErrors: any;
  containerState: any;
}

const HowOldYourBusiness = (props: Props) => {
  const { values } = props;
    //set current path in redux store
    let location = useLocation();
    let currenPath = location.pathname;
    useWebLastAccessScreen(currenPath);
    //how old your business label
    let {howOldyourBusinessLabel} = useEligibilityCheckSectionString()

  const yearValue = customeGet(values,`eligibilityCheck.howOldYourBusiness.value.Year`,null)
  const MonthValue = customeGet(values,`eligibilityCheck.howOldYourBusiness.value.Month`,null)
  useCustomeButtonControls(true, 40, (yearValue || MonthValue) ? true : false);
  useUpdateAdjustSDK({mount:'businessvintage_screen',unmount:(yearValue || MonthValue) ?'next_businessvintage':''})



  return (
    <div className="md-height sm-mobileView fitMblView">
      <Field
        name="howOldYourBusiness"
        labelTwo={howOldyourBusinessLabel}
        component={IncrementDegrement}
      />
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    values: getFormValues("eligibilityCheck")(state),
    syncErrors: getFormSyncErrors("eligibilityCheck")(state),
  };
};

const mapDispatchToProps = (dispatch: any, ownProps: any) => {
  return { };
};

export default connect(mapStateToProps, mapDispatchToProps)(HowOldYourBusiness);
