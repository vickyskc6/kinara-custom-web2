import React, { useEffect } from "react";
import { Steps } from "antd";
import "./statusCompletion.css";
import SuccessTIckMark from "../successTickMark/SuccessTIckMark";
import { connect } from "react-redux";
import { containerStatus } from "../../../store/actions/EligibilityCheck";
import { useRemoveBackgroundImga } from "../../../customeHooks/buttonControls/buttonControls";
import { useContackUsTranslation, useExistingCustomer } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";

const { Step } = Steps;

interface Props {
  history: any;
  statusBarVal: any;
  buttonControls: any;
}

const TaskCompletionSteps = ({ history, statusBarVal, buttonControls }: Props) => {
  const {
    stepOne,
    stepTwo,
    stepThree,
    stepFour,
    eligibilityStatus,
  } = statusBarVal.taskCompletionStep;
  const productType = customeGet(statusBarVal,'processVariableUpdateList.customer_productType.value','other')

  useRemoveBackgroundImga(true);
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);

  let {
    eligibility,
    kycVerification,
    incomVerification,
    loanApproval,
    threeStepToGo,
    twoStepToGo, twoStepComplete, threeStepComplete, fourStepComplete,
    values,
  } = useContackUsTranslation(),
    currenLanguage = values;
  let changeFontSize = currenLanguage === ("Tamil" || "Kannada") ? "changeFontSize" : "";

  useEffect(() => {
    buttonControls(true, 1000, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eligibilityStatus]);
  const { lapFlow:{eligiblityFailStatusMsg:{collateralLoan}} } = useExistingCustomer();

  let current: any;
  if (stepFour.data) current = 4;
  else if (stepThree.data) current = 3;
  else if (stepTwo) current = 2;
  else current = 1;

  let data=collateralLoan ;
  let message: any = threeStepToGo;
  if (stepFour.data) {message = fourStepComplete; data=collateralLoan.replace('3','') }
  else if (stepThree.data === ''){ message = twoStepComplete; data =collateralLoan.replace('3','2') }
  else if (stepThree.data) {message = threeStepComplete; data = collateralLoan.replace('3','1')}
  else if (current === 2) {message = twoStepToGo; data = collateralLoan.replace('3','2')};

  /*  'You are just 3-steps away! Get a collateral-free loan within 24-hours!'; */
  console.log(message)
  return (
    <div className=" md-height sm-mobileView taskStatus ">
      <Steps current={current} direction="vertical">
        <Step
          className={changeFontSize}
          title={eligibility}
          icon={1}
          description={<SuccessTIckMark />}
          subTitle={stepOne.value === 1 ? stepOne.data : ""}
        />
        <Step
          icon={2}
          description={<SuccessTIckMark />}
          title={kycVerification}
          subTitle={stepTwo.value === 1 ? stepTwo.data : ""}
        />

        <Step
          className={changeFontSize}
          icon={3}
          description={<SuccessTIckMark />}
          subTitle={stepThree.value === 1 ? stepThree.data : ""}
          title={incomVerification}
        />
        <Step
          icon={4}
          description={<SuccessTIckMark />}
          subTitle={stepFour.value === 1 ? stepFour.data : ""}
          title={loanApproval}
        />
      </Steps>
      <div className="taskCompletion_message">{productType === 'lap'?data:message}</div>
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    statusBarVal: state.eligibilityContainer,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    buttonControls: (backBtn: boolean, statusRng: any, nextBtn: boolean) =>
      dispatch(containerStatus(backBtn, statusRng, nextBtn)),
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(TaskCompletionSteps);
