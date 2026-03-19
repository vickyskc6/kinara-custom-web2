/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import './preferredEmi.css'
import '../AverageMonthlyTurnOver/AverageIncome.css'
import { TextBox } from "../../Helper/form/antdRf/antdRF";
import { connect } from "react-redux";
import { Field, getFormValues, getFormSyncErrors } from "redux-form";

import BottomLabel from '../../Helper/BottomLabel/BottomLabel';
import { minLength4, required, validAmount } from "../../Helper/form/Validation/Validate";
import { useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { useEligibilityCheckSectionString, useMonthAndYearTranslation } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage';
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import { useCustomeButtonControls, useUpdateAdjustSDK } from "../../../customeHooks/buttonControls/buttonControls";

interface Props { values: any, syncErrors: any; }

const PreferedMonthlyEmi = ({ values, syncErrors }: Props) => {


  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);

  //multi language label
  let { preferredEmi: { labelOne, labelTwo }, languageValues } = useEligibilityCheckSectionString()
  let { MonthLabel } = useMonthAndYearTranslation();

  const emiValue = customeGet(values, `eligibilityCheck.loanTerm.value`, null);
  const syncError = customeGet(syncErrors, `eligibilityCheck.loanTerm`, null);

  let rupees: any = 0;
  if (emiValue) rupees = emiValue;

  useCustomeButtonControls(true, 70, (emiValue && !syncError) ? true : false)
  useUpdateAdjustSDK({mount:'emi_screen',unmount:emiValue ?'next_emi':''})

  return (
    <div className={'md-height sm-mobileView fitMblView'}>
      <Field
        name="loanTerm"
        type={"number"}
        component={TextBox}
        minLength={4}
        maxLength={12}
        labelOne={labelOne}
        labelTwo={labelTwo}
        placeholder={"Enter here"}
        validate={[required, minLength4, validAmount]}
        moreSpace={true}
        fontBold={true}
        smallTextLabel={languageValues === "Tamil" ? true : false}
        rupeesFormate={true}

      />
      <p className={'numToLetter_moneySign'}>{`₹/${MonthLabel}`}</p>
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
  return {}
};
export default connect(mapStateToProps, mapDispatchToProps)(PreferedMonthlyEmi);
