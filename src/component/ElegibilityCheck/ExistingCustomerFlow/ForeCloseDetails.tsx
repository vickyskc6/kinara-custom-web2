import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { Field } from "redux-form";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import { useExistingCustomer } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { DocList } from "../../Helper/DocList/DocList";
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";

interface Props { }


export const filter_ForeLoanLoan_Info = (initialData: any) => {
  let tmp_storage: any = [];
  if (initialData && initialData.length > 0) {
    for (let dataObj in initialData) {
      let { transactionSummary = {}, linkedAccountPayOffAmountWithDue = "0" } = initialData[dataObj], tmpRes: any = {};
      if (customeGet(transactionSummary, 'accountId', '')) { tmpRes['accountId'] = customeGet(transactionSummary, 'accountId', '') }
      if (customeGet(transactionSummary, 'part7', '0') && linkedAccountPayOffAmountWithDue) { tmpRes['Loan_Outstanding'] = Number(linkedAccountPayOffAmountWithDue) - Number(customeGet(transactionSummary, 'part7', '0')) }
      if (customeGet(transactionSummary, 'part7', '')) { tmpRes['Foreclosure_Charges'] =customeGet(transactionSummary, 'part7', '') }
      if (linkedAccountPayOffAmountWithDue) { tmpRes['Total_Foreclosure_Deductions'] = linkedAccountPayOffAmountWithDue }
      tmp_storage.push(tmpRes);
    }
  }
  return tmp_storage ? tmp_storage : [];
}


const ForeCloseDetails = (props: Props) => {
  let location = useLocation();
  let currenPath = location.pathname;

  const eligibilityCheckValues: any = useSelector((state: any) => state.eligibilityContainer);
  let { foreCloseDetail: { IunderStand, Iconsent, accountId, accountLoanOutStand, foreCloseChange, totalForeCloseDeduct } } = useExistingCustomer();

  useWebLastAccessScreen(currenPath);
  const [buttonEnable, setbuttonEnable] = useState(false)

  function buttonEnableHandler() {
    setbuttonEnable(true)
  }

  useCustomeButtonControls(true, 12, buttonEnable);

  let foreCloseData: any = [IunderStand, Iconsent];

  let currentIn = 3;
  filter_ForeLoanLoan_Info(eligibilityCheckValues.foreCloserDetails).forEach((foreCloserOb: any, parentIndex: number) => {
    if (eligibilityCheckValues.foreCloserDetails.length > 1) {
      currentIn++;
      foreCloseData[currentIn] = (<> <p className='verifyBusiness_title'>{`Foreclosure Loan ${parentIndex + 1}:`}</p> <p>{ }</p> </>)
    }
    Object.keys(foreCloserOb).forEach((foreCloserKey: any) => {
      let label = foreCloserKey.replaceAll('_', ' ');
      let foreClosCharg = foreCloserOb[foreCloserKey]
      let decimalVal = !isNaN(foreClosCharg) ? parseFloat(foreClosCharg).toFixed(2) : foreClosCharg;

      if (label === 'Account ID') { currentIn++; label = accountId }
      if (label === 'Account Loan Outstanding') { currentIn++; label = accountLoanOutStand }
      if (label === 'Foreclosure Charges') { currentIn++; label = foreCloseChange }
      if (label === 'Total Foreclosure Deductions') { currentIn++; label = totalForeCloseDeduct }
      foreCloseData[currentIn] = (<> <p className='verifyBusiness_title'>{label}</p> <p>{decimalVal}</p> </>)

    })
  })
  return (
    <div className="md-height sm-mobileView" style={{ marginLeft: "-4%" }}>
      <Field
        name={"documentList"}
        component={DocList}
        type={"text"}
        businessData={foreCloseData}
        lineHeight={"large"}
        overrideStyle={true}
        visibleCheck={buttonEnableHandler}
      />
    </div>
  );
};

export default ForeCloseDetails;
