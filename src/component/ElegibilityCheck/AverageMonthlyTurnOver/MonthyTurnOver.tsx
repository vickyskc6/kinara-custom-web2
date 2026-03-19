/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import { TextBox } from "../../Helper/form/antdRf/antdRF";
import { connect } from "react-redux";
import { Field, getFormValues, getFormSyncErrors } from "redux-form";
import "./AverageIncome.css";
import BottomLabel from "../../Helper/BottomLabel/BottomLabel";
import { required, minLength4, validAmount } from "../../Helper/form/Validation/Validate";
import { useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { useEligibilityCheckSectionString, useMonthAndYearTranslation } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import { useCustomeButtonControls, useUpdateAdjustSDK } from "../../../customeHooks/buttonControls/buttonControls";

interface Props {
  values: any;
  containerState: any;
  syncErrors: any;
}

const MonthyTurnOver = ({ values, syncErrors }: Props) => {

  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);

  //avarage monthly turnover label
  let { averageTurnOveLabel, languageValues } = useEligibilityCheckSectionString();
  let { MonthLabel } = useMonthAndYearTranslation();



  // averageTurnOver
  const turnOverValue = customeGet(values, `eligibilityCheck.avgMonthlyTurnOver.value`, null);
  const syncError = customeGet(syncErrors, `eligibilityCheck.avgMonthlyTurnOver`, null)


  let rupees;
  if (turnOverValue) rupees = turnOverValue;

  useCustomeButtonControls(true, 50, (turnOverValue && !syncError) ? true : false);
  useUpdateAdjustSDK({mount:'turnover_screen',unmount:turnOverValue ?'next_turnover':''})

  return (
    <div className="md-height  sm-mobileView fitMblView">
      <Field
        name="avgMonthlyTurnOver"
        component={TextBox}
        labelOne={averageTurnOveLabel ? "" : "Enter Average"}
        labelTwo={averageTurnOveLabel ? averageTurnOveLabel : "Monthly Turnover"}
        minLength={4}
        maxLength={10}
        type={"number"}
        placeholder={"Enter here"}
        validate={[required, minLength4, validAmount]}
        smallTextLabel={languageValues === "Tamil" ? true : false}
        moreSpace={true} fontBold={true}
        rupeesFormate={true}
      />
      <p className='numToLetter_moneySign'>{`₹/${MonthLabel}`}</p>
      <div className='bottom_label_numberToLetter emiBottomLabel'>
        <BottomLabel moneySign={`₹/${MonthLabel}`} rupees={rupees} />
      </div>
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
  return {};
};
export default connect(mapStateToProps, mapDispatchToProps)(MonthyTurnOver);
