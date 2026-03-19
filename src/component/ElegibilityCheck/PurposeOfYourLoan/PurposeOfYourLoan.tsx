import React, { useEffect, useState } from "react";
import { Field, getFormSyncErrors, getFormValues } from "redux-form";
import { connect } from "react-redux";
import { BusinessTypeHandler } from "../../Helper/form/antdRf/antdRF";
import { required } from "../../Helper/form/Validation/Validate";
import { useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { purposeOfloanStrings } from "./purposeOfYourLoanString";
import { useEligibilityCheckSectionString } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import { useCustomeButtonControls, useUpdateAdjustSDK } from "../../../customeHooks/buttonControls/buttonControls";

interface Props {
  values: any;
  syncErrors: any;
  containerState: any;
  getLang: any;
}

const PurposeOfYourLoan = ({ values, }: Props) => {
  let businessType = values.eligibilityCheck.businessType.value;

  const [purposeOfYourLoan, setpurposeOfYourLoan] = useState<any[]>([]);

  //set current path in redux store
  let currenPath: any;
  let location = useLocation();
  if (purposeOfYourLoan) {
    currenPath = location.pathname;
  }
  useWebLastAccessScreen(currenPath);

  //purpose of your loan
  let { purposeOfYourLoanLabels } = useEligibilityCheckSectionString();
  const loanPurposeVal = customeGet(values, "eligibilityCheck.loanPurpose.value", null);
  const isBillDiscounting = customeGet(values, "eligibilityCheck.customer_productCategory.valueInfo.value", null) === 'nonEmiBased' ? true : false;

  useCustomeButtonControls(true, 80, loanPurposeVal ? true : false)

  useEffect(() => {
    if (!purposeOfYourLoan.length) {
      getPurposeOfYourLoan();
    }
    localStorage.removeItem('firstVisit')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getPurposeOfYourLoan = () => {
    const purposeLoan = purposeOfloanStrings['English'];
    if (isBillDiscounting) return setpurposeOfYourLoan(purposeLoan['billDiscounting'].map((v: any) => v.label));
    if (businessType === "Manufacturing") {
      setpurposeOfYourLoan((prevVal: any) => { return prevVal.concat(purposeLoan["manufacturingLoanPurpose"].map((val: any) => val.label)) })
    } else {
      setpurposeOfYourLoan((prevVal: any) => {
        return prevVal.concat(purposeLoan["tradingAndService"].map((value: any) => value.label))
      });
    }
  };



  useUpdateAdjustSDK({ mount: 'loanpurpose_screen', unmount: loanPurposeVal ? 'next_loanpurpose' : '' })


  return (
    <div className="md-height sm-mobileView sm-mobileView-card-wraper">
      <Field
        name="loanPurpose"
        component={BusinessTypeHandler}
        labelOne={purposeOfYourLoanLabels.labelOne ? "" : "What is your"}
        labelTwo={
          purposeOfYourLoanLabels.label
            ? purposeOfYourLoanLabels.label
            : " Purpose of Loan?"
        }
        validate={[required]}
        businessData={purposeOfYourLoan ? purposeOfYourLoan : []}
        typeOfData={"loanPurpose"}
      />
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    values: getFormValues("eligibilityCheck")(state),
    syncErrors: getFormSyncErrors("eligibilityCheck")(state),
    getLang: state.loginReg,
  };
};

const mapDispatchToProps = (dispatch: any, ownProps: any) => {
  return {};
};
export default connect(mapStateToProps, mapDispatchToProps)(PurposeOfYourLoan);
