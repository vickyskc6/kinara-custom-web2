import React, { useState, useEffect } from "react";
import { withRouter } from "react-router";
import Header from "../Helper/header/Header";
import { connect, useDispatch } from "react-redux";
import CircleSpinner from "../../assets/images/circleSpinner.gif";
import { IsJsonString, getAllExistingVariable, getTaskForIndexLoanApproval, loanApprovalProcessVarUpdate } from "../../store/actions/loanApprovalActionCreator.js";
import { getAllValuesForParticularInstance, getCurrentTask } from "../../constant/Api";
import IncomeVerificationFooter from "../IncomeVerification/IncomeVerificationFooter.jsx";
import { message } from "antd";
import TickMark from '../Helper/successTickMark/SuccessTIckMark';
import { LoanText } from '../../assets/languageStrings/LoanApproval/loanApproval';
import { useRemoveBackgroundImga } from "../../customeHooks/buttonControls/buttonControls";


import { api } from "../../baseUrl/baseUrl";
import "./lowLoanSpinner.css";
import { customeGet } from "../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import { allProcessVarUpdateHandler } from "../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
const LowLoanSpinner = (props) => {
  const [variablesUpdated, setVariablesUpdated] = useState(false);
  const [language, setLanguage] = useState('English')
  useRemoveBackgroundImga(true);
  const dispatch = useDispatch();

  let languageSelection = {};
  if (language !== "") languageSelection = LoanText[language];

  async function updateVariable() {
    try {
      let data = props.loginReg;
      let fetched = await api.get(`${getAllValuesForParticularInstance(data.setInstanceIdFromLink)}`);

      const loanArr = (fetched.data.loanAmountArray && fetched.data.loanAmountArray.value) || (props.loan.processVariableUpdateList.loanAmountArray && props.loan.processVariableUpdateList.loanAmountArray.value);

      const loanAmountArray = loanArr && IsJsonString(loanArr) ? JSON.parse(loanArr) : loanArr;
      const dsResp = IsJsonString(fetched.data.calculateLoanAmountDSResponse.value) ? JSON.parse(fetched.data.calculateLoanAmountDSResponse.value) : fetched.data.calculateLoanAmountDSResponse.value;
      const loanAmt = customeGet(dsResp, 'body.loan_amount', 0)
      loanAmountArray.push(loanAmt);
      let uniq = [...new Set(loanAmountArray)];
      if(uniq.length ===1) uniq.push('0')
      props.loanApprovalProcessVarUpdate('loanAmountArray','string',JSON.stringify(uniq))
      const updatedVar = { ...fetched.data, loanAmountArray: { value: uniq, type: "string", valueInfo: {} } };
      await await allProcessVarUpdateHandler(data.setInstanceIdFromLink, updatedVar);
      
      props.getAllExistingVariable(updatedVar);
      return true;
    } catch (e) {
      return false;
    }
  }

  const getFinalAccept = () => {
    let timer;
    return () => {
      if (timer) clearInterval(timer)
      timer = setTimeout(async () => {
          await updateVariable()
      }, 300);

    }



  };
  const getFinalAcceptInner = getFinalAccept()
  // console.log(getFinalAcceptInner)
  useEffect(() => {

    setLanguage(props.loan.existingValues.eligibilityPrefferedLanguage.value)
    if (props.loan.existingValues["calculateLoanAmountDSResponse"] !== undefined) {

      setVariablesUpdated(true)

    } else {

      getFinalAcceptInner()
    }



    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.loan.existingValues && props.loan.existingValues.calculateLoanAmountDSResponse]);


  const handleNext = async () => {
    
    if (variablesUpdated === true) {
      // setVariablesUpdated(false)
      const isUpdated = await updateVariable();
      if(!isUpdated) return message.info('Unable to update the data..')
      let getTask = await api.get(getCurrentTask(props.loginReg.setInstanceIdFromLink));
      const getCurrentTaskName = getTask.data[0] && getTask.data[0].taskDefinitionKey !== undefined && getTask.data[0].taskDefinitionKey;
      dispatch(getTaskForIndexLoanApproval(getTask.data))
      if (getCurrentTaskName && getCurrentTaskName === "CustomerApproval") return props.history.push("/approvedLoanCard")
      else if (getCurrentTaskName && getCurrentTaskName === "PreDisbursementQuestionnaire") return props.history.push("/mainCoEmail")
      setVariablesUpdated(true)
    } else {
      await getFinalAcceptInner()
      message.warning("Try Again");
    }

  }
  return (
    <div>
      <Header title={languageSelection.changeAmount} phoneICon={true} />
      {/* <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: "#FFFFFF",
          height:"600px"
        }}
      > */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          backgroundColor: "#FFFFFF",
        }}
      >
        {variablesUpdated ? <div className="tickMark_kyc">
          {" "}
          <TickMark size={"larger"} />{" "}
        </div> : <img loading='lazy' src={CircleSpinner} alt={"...loading"} width="400" />}
        {languageSelection.recalculateDetail.includes('Please') && <><span className="spa">Please wait while we</span>
          <span className="spa">recalculate the details</span></>
        }
        {!languageSelection.recalculateDetail.includes('Please') && <span className="spa">{languageSelection.recalculateDetail}</span>}
        <span
          style={{
            marginTop: "50px",
            textAlign: "center",
            lineHeight: "33px",
            fontWeight: 600,
            fontSize: "18px",
          }}
        >
          {languageSelection.processTakeFewMin}
        </span>
        <span
          style={{ textAlign: "center", lineHeight: "33px", fontWeight: 600, fontSize: "18px" }}
        >
          {/* a few minutes */}
        </span>
      </div>
      <div className="hell-white">
        <IncomeVerificationFooter
          hideButton={false}
          disableButton={false}
          gotoNextPage={handleNext}
          gotoPreviousPage={() => { props.history.goBack() }}
          footerValue={10}
        />
      </div>
    </div>
  );
};
const mapStateToProps = (state) => {
  return {
    loginReg: state.loginReg,
    loan: state.loan,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    getAllExistingVariable: (data) => dispatch(getAllExistingVariable(data)),
    loanApprovalProcessVarUpdate: (data) => dispatch(loanApprovalProcessVarUpdate(data)),

  };
};
let connectLowWraper = connect(mapStateToProps, mapDispatchToProps)(LowLoanSpinner);
export default withRouter(connectLowWraper);
