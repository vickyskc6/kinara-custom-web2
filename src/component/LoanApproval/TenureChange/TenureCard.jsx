import React, { useState, useEffect } from "react";
import Header from "../../Helper/header/Header";
import { connect } from "react-redux";
import SliderStatus from "../../Helper/statusBar/Slider";
import { webLastAccessedScreen } from "../../../store/actions/loginRegister";
import "./Tenure.css";
import { Card } from "antd";
import { Row, Col } from "antd";
import GridTemplateDesign from "../Helper/GridTemplateDesign.jsx";

import ButtonToBeUsed from "../Helper/Button.jsx";
import { LoanText } from "../../../assets/languageStrings/LoanApproval/loanApproval.js";
import {
  allProcessVarUpdateHandler,
  currentStageUpdate,
  formSubmitTastCompletionReq,
} from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import { message } from "antd";
import { api, serviceApi } from "../../../baseUrl/baseUrl";

import {
  eligibilityCheckTaskComplete,
  getCurrentTask, pushDataDW
} from "../../../constant/Api";
import Modal from "react-modal";
import spinner from "../../../assets/images/loading.gif";
import {

  IsJsonString,
  getTaskForIndexLoanApproval,
  loanApprovalProcessVarUpdate,

} from "../../../store/actions/loanApprovalActionCreator.js";
import "../loanApprovalFinalCard/loanApprovalFinalDetails.css";
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import { getFieldValues } from "../../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
const TenureCard = (props) => {
  const [cardValues, setCardValue] = useState(null);
  const [herVikas, setHerVikas] = useState(null);
  const [language, setLanguage] = useState("English");
  const [reviseTenure, setReviseTenure] = useState("");
  const [reviseEmi, setReviseEmi] = useState("");
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let allValue = props.loan.processVariableUpdateList;
    if (allValue && allValue.revisedTenure && allValue.revisedEmi) {
      setReviseEmi(allValue.revisedEmi.value);
      setReviseTenure(allValue.revisedTenure.value);
    }

    if (props.loan.decodedValue && props.loan.herVikasValues) {
      setCardValue(props.loan.decodedValue);
      setHerVikas(props.loan.herVikasValues);
      setLanguage(customeGet(props.loginReg, 'selectLanguage.valueInfo.currentLanguage', 'English'))
    }
  }, [props]);
  const numberRupee = (num) => {
    let value = num;
    let rupee = value.toLocaleString("en-IN");

    return rupee;
  };
  let languageSelection = {};
  if (language !== "") {
    languageSelection = LoanText[language];
  }
  const nextPage = async () => {
    let allValue = await props.loan.processVariableUpdateList;
    let instanceId = props.loginReg.setInstanceIdFromLink !== "" ? props.loginReg.setInstanceIdFromLink : props.loginReg.instanceID;
    if (customeGet(allValue, 'wanttoReduceTenure.value', '')?.toLowerCase() === "yes") {
      // allValue["RejectedCount"] = {
      //   type: "String",
      //   value: "1",
      // };
      // allValue["InitialRejectCount"] = {
      //   type: "String",
      //   value: "NotExceeded",
      // };
      // allValue["tenureReduced"] = {
      //   type: "String",
      //   value: "true",
      // };
      const loanArr = (props.loan.existingValues.loanAmountArray && props.loan.existingValues.loanAmountArray.value) || (props.loan.processVariableUpdateList.loanAmountArray && props.loan.processVariableUpdateList.loanAmountArray.value)
      const loanAmountArray = loanArr && IsJsonString(loanArr) ? JSON.parse(loanArr) : loanArr;
      loanAmountArray.push(cardValues.loan_amount);
      let uniq = [...new Set(loanAmountArray)];
      if (uniq.length === 1) uniq.push('0');
      props.loanApprovalProcessVarUpdate("loanAmountArray", 'string', JSON.stringify(uniq))
      let variable = {
        "loanAmountArray": {
          type: "String",
          "value": JSON.stringify(uniq)
        },
        "loanAmount": {
          "type": "String",
          "value": cardValues.loan_amount
        },
        "ManuallyRejected": {
          "type": "String",
          "value": "false"
        },
        "customerAccepted": {
          "type": "String",
          "value": "yes",
          "valueInfo": {}
        },
        "revisedTenure": {
          "type": "String",
          "value": reviseTenure,
          "valueInfo": {}
        },
        "wanttoReduceTenure": {
          "type": "String",
          "value": "yes",
          "valueInfo": {}
        },
        "Rejected": {
          "type": "String",
          "value": "false"
        },
        "loanAmountPushed": {
          "type": "String",
          "value": ""
        },
        "InitialRejectCount": {
          "type": "String",
          "value": "NotExceeded"
        },
        "RejectedCount": {
          "type": "String",
          "value": "1"
        },
        "tenureReduced": {
          "type": "String",
          "value": "true"
        },
        "tenureReductionDone": {
          "type": "String",
          "value": "true"
        }
      }
      allValue = {
        ...allValue,
        ...variable
      }
    } else {
      allValue["tenureReduced"] = {
        type: "String",
        value: "false",
      };
    }
    const allVariable = { ...allValue, tenureReductionDone: { value: 'true', valueInfo: {}, type: "string" } };
    delete allVariable.businessType;

    const allUpdated = await allProcessVarUpdateHandler(instanceId, { ...allVariable });
    const existingValues = props.loan.existingValues;
    const insuranceFundData = getFieldValues(existingValues,'kinaraFundInsuranceDone')
    const flowType = getFieldValues(existingValues, 'customer_productType')
    const fundInsuranceFlow = flowType && ['ltl', 'lap', 'combo', 'apl'].includes(flowType.toLowerCase().replace(/\s/g, ''));
    serviceApi.post(pushDataDW, { ...allVariable, ...props.loan.existingValues, ...(insuranceFundData === '' &&fundInsuranceFlow&&  {kinaraFundInsuranceDone:{value:false,type:'boolean'}}) });
    if (allUpdated === true) {
      setOpen(true);
      if (props.loginReg !== undefined) {
        if (
          props.loan.getTaskForIndexLoanApproval !== "" &&
          props.loan.getTaskForIndexLoanApproval.taskDefinitionKey !== undefined && props.loan.getTaskForIndexLoanApproval.taskDefinitionKey === "CustomerApproval") {
          // form complete not integrated

          let submit = await fomrSubmitHandler(
            props.loan.getTaskForIndexLoanApproval.id,
            eligibilityCheckTaskComplete.taskcomplete,
            props.loan.existingValues.eligibile_BusinessName.value,
            "eligibile_BusinessName", allVariable
          );
          if (submit) {
            setOpen(false)
            props.history.push('/tenureEnd')
          } else {
            message.info("something went wrong please try again");
          }
        } else {
          message.warn("processing your request Please try again later");
          getCurrentTaskHandler();
        }
      }
    }
    setOpen(false);
  };
  const getCurrentTaskHandler = async () => {
    if (
      props.loginReg !== undefined &&
      (props.loginReg.instanceID !== "" || props.loginReg.setInstanceIdFromLink !== "")
    ) {
      let instanceId =
        props.loginReg.setInstanceIdFromLink !== ""
          ? props.loginReg.setInstanceIdFromLink
          : props.loginReg.instanceID;

      let getTask = await api.get(getCurrentTask(instanceId));
      if (getTask.status === 200) {
        props.getTaskForIndexLoanApproval(getTask.data);
      }
    }
  };
  const fomrSubmitHandler = async (data, type, business, process, restProcessVar) => {
    if (props.loginReg !== undefined) {
      let submitFormResp = await formSubmitTastCompletionReq(data, type, business, process, restProcessVar);
      if (submitFormResp) {
        let instanceId =
          props.loginReg.setInstanceIdFromLink !== ""
            ? props.loginReg.setInstanceIdFromLink
            : props.loginReg.instanceID;

        currentStageUpdate(instanceId, "");
      } else if (!submitFormResp) {
      }
      return submitFormResp;
    }
  };
  return (
    <div>
      <Header title={languageSelection.updatedLoan} phoneICon={true} />
      <div className="document_container isSliderTopTrue">
        <div className="status_slider_top">
          <SliderStatus step={10} value={25} />
        </div>
        <div
          className="md-height sm-mobileView"
          style={{
            marginTop: "2%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Card
            className="ard"
            cover={
              <div
                style={{
                  width: "100%",
                  backgroundColor: "yellow",
                  borderRadius: "10px 10px 0px 0px",
                }}
              >
                <div className="_inner">
                  <div className="_depth_inner_card">
                    <br />
                    <span className="monthly_emi_num">
                      {cardValues !== null ? `₹ ${numberRupee(Math.round(reviseEmi))}` : ""}
                    </span>
                    <span className="monthly_emi_text">{languageSelection["monthlyEmi"]}</span>
                  </div>
                </div>
                {herVikas !== null && herVikas.hervikas_flag === "TRUE" ? (
                  <GridTemplateDesign
                    span={24}
                    Color={"#484848"}
                    template={
                      <span className="name_text">{languageSelection["discountApplied"]}</span>
                    }
                  />
                ) : null}
              </div>
            }
          >
            <div className="_start">
              <GridTemplateDesign
                span={24}
                Color={"#FFFFFF"}
                template={
                  <span className="overall_loan_amount">
                    {cardValues !== null
                      ? `₹ ${numberRupee(Math.round(cardValues.loan_amount))}`
                      : ""}
                  </span>
                }
              />
              <GridTemplateDesign
                span={24}
                Color={"#FFFFFF"}
                template={
                  <span className="overall_loan_text">{languageSelection["loanAmount"]}</span>
                }
              />

              <br />

              <Row style={{ padding: "2%" }}>
                <Col span={10} style={{ textAlign: "center" }}>
                  <div className="_start">
                    <span className="overall_loan_amount">
                      {reviseTenure !== null ? reviseTenure : ""}
                    </span>
                    <span className="mini_text">{languageSelection["tenure"]}</span>
                    <span className="mini_text">{languageSelection["months"]}</span>
                  </div>
                </Col>
                <Col span={14} style={{ textAlign: "center" }}>
                  <div className="_start">
                    <span className="overall_loan_amount">{`${cardValues !== null ? cardValues.interest_rate : ""
                      }%`}</span>
                    <span className="mini_text">{languageSelection["intrest"]}</span>
                    <span className="mini_text">{languageSelection["rate"]}</span>
                  </div>
                </Col>
              </Row>

              <br />
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  flexWrap: "nowrap",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <ButtonToBeUsed
                  styles={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    background: "#CC363F",
                    border: "1.5px solid #CC363F",
                    borderRadius: "30px",
                    width: "100%",
                    height: "50px",
                  }}
                  spanClassName={"accept_text"}
                  text={languageSelection.acceptTenure}
                  clickChange={nextPage}
                />
                <br />
              </div>
            </div>
          </Card>
        </div>
      </div>
      <Modal isOpen={open} contentLabel="" className="Modal">
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            marginTop: "30vh",
          }}
        >
          <img loading='lazy' src={spinner} alt={"Loading ..."} />
        </div>
      </Modal>
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    loan: state.loan,
    loginReg: state.loginReg,
  };
};
const mapDispatchToProps = (dispatch) => {
  return {
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
    getTaskForIndexLoanApproval: (data) => dispatch(getTaskForIndexLoanApproval(data)),
    loanApprovalProcessVarUpdate: (data) => dispatch(loanApprovalProcessVarUpdate(data)),
  };
};

let tenureCardWrapper = connect(mapStateToProps, mapDispatchToProps)(TenureCard);

export default tenureCardWrapper;
