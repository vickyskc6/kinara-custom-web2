import React, { useEffect } from "react";
import Header from "../../Helper/header/Header";
import { connect, useDispatch } from "react-redux";
import IncomeVerificationFooter from "../../IncomeVerification/IncomeVerificationFooter.jsx";
import SliderStatus from "../../Helper/statusBar/Slider";
import { reduxForm, Field, getFormValues } from "redux-form";
import SelectCardItem from "../../Helper/selectCardItem/SelectCardItem";
import { api, serviceApi } from "../../../baseUrl/baseUrl";
import { LoanText } from '../../../assets/languageStrings/LoanApproval/loanApproval'

import {
  allProcessVarUpdateHandler,
  currentStageUpdate,
  formSubmitTastCompletionReq,
} from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import { message } from "antd";
import { eligibilityCheckTaskComplete, getCurrentTask, getAllValuesForParticularInstance, pushDataDW /* assingToFieldAgentPincodeBaced */ } from "../../../constant/Api";

import { loanApprovalProcessVarUpdate, IsJsonString, decodeToValue, getTaskForIndexLoanApproval } from "../../../store/actions/loanApprovalActionCreator.js";
import { webLastAccessedScreen } from "../../../store/actions/loginRegister";
import { getFieldValues, processVariableUpdate } from '../../BusinessDetails/businessDetailsServices/BusinessDetailsServices';
import { documentUploadCustomeEventLogger } from '../../../CustomEventLogger/CustomEventLogger';
import { customEventLoggerUpdate, auditLogsData } from '../../../store/actions/loginRegister';
import { assignToFieldOfficer } from '../../BusinessDetails/businessDetailsServices/BusinessDetailsServices';

import "./Tenure.css";
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
const TenureIndex = (props) => {
  let dispatch = useDispatch();
  useEffect(() => {
    let path = props.loginReg.webLast_accessed_screen;
    if (path !== props.location.pathname) {
      props.webLastAccessedScreen(props.location.pathname);
    }


    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => calculateLoanAmtHandler(), [])
  const populateFieldPopulator = (key, type, value) => {
    props.loanApprovalProcessVarUpdate({ processVarName: key, type: type, value: value });
  };
  async function calculateLoanAmtHandler() {
    let instanceId =
      props.loginReg.setInstanceIdFromLink !== "" ? props.loginReg.setInstanceIdFromLink : props.loginReg.instanceID;
    if (!instanceId) return;
    let fetched = await api.get(`${getAllValuesForParticularInstance(instanceId)}`);
    if (
      fetched.data["calculateLoanAmountDSResponse"] !== undefined &&
      fetched.data["calculateLoanAmountDSResponse"].value &&
      IsJsonString(fetched.data["calculateLoanAmountDSResponse"].value)
    ) {

      let calculateLoanAmount = JSON.parse(fetched.data["calculateLoanAmountDSResponse"].value);
      let loanData = calculateLoanAmount.body;
      let custType = fetched.data && fetched.data.customer_productType && fetched.data.customer_productType.value;
      if (["lap", "combo", "apl"].includes(custType)) {
        const userSelectval = props.loan.processVariableUpdateList.loanTypeSelected?.value || custType;
        let nonSelectType = userSelectval === 'lap' ? 'combo' : custType === 'apl' ? 'apl' : 'lap';
        let { [`${nonSelectType}_details`]: nonSelect, [`${userSelectval}_details`]: needToCapture, ...rest } = JSON.parse(fetched.data["calculateLoanAmountDSResponse"].value).body;
        const newLapFlowData = {
          body: {
            ...rest,
            ...needToCapture
          }
        }
        loanData = newLapFlowData.body;
        calculateLoanAmount = newLapFlowData;
      }


      if (loanData.status.toLowerCase().trim() === "fail") {
        await populateFieldPopulator("D9ApiResponseStatus", "String", "Rejected");
        await populateFieldPopulator("D9ApiResponseMessage", "String", loanData.message);
      } else if (loanData.status.toLowerCase().trim() === "success") {
        dispatch(decodeToValue(calculateLoanAmount));
        populateFieldPopulator("D9ApiResponseStatus", "String", "Success");
        populateFieldPopulator("D9ApiResponseMessage", "String", "Success");
        if (loanData.interest_rate) { await populateFieldPopulator("InterestRate", "String", loanData.interest_rate); }
        if (loanData.kinara_emi) { await populateFieldPopulator("KinaraEMI", "String", loanData.kinara_emi); }
        if (loanData.tenure) { await populateFieldPopulator("Tenure", "String", loanData.tenure); }
        if (loanData.loan_amount) {
          await populateFieldPopulator("TotalLoanAmount", "String", loanData.loan_amount);
          await populateFieldPopulator(
            "loanAmount_Original",
            "String",
            fetched.data.loanAmount && fetched.data.loanAmount.value
          );
          if (
            !fetched.data.hasOwnProperty("loanAmountArray") ||
            (fetched.data.loanAmountArray && IsJsonString(fetched.data.loanAmountArray.value))
          ) {
            let loanAmountArray = fetched.data.loanAmountArray ? JSON.parse(fetched.data.loanAmountArray.value) : props.loan.processVariableUpdateList ? JSON.parse(props.loan.processVariableUpdateList.value) : [];
            if (
              !fetched.data.hasOwnProperty("loanAmountPushed") ||
              (fetched.data.loanAmountPushed && fetched.data.loanAmountPushed.value === "")
            ) {
              loanAmountArray.push(loanData.loan_amount);
              let uniq = [...new Set(loanAmountArray)];
              await populateFieldPopulator("loanAmountPushed", "String", "true");
              await populateFieldPopulator(
                "loanAmountArray",
                "String",
                JSON.stringify(uniq)
              );
            }
          }
        }
        if (loanData.loan_amount_reason) {
          populateFieldPopulator(
            "loanAmountReason",
            "String",
            loanData.loan_amount_reason
          );
        }
      }
    } else if (
      fetched.data["calculateLoanAmount"] !== undefined &&
      fetched.data["calculateLoanAmount"].value &&
      IsJsonString(fetched.data["calculateLoanAmount"].value)
    ) {
      let calculateLoanAmount = JSON.parse(fetched.data["calculateLoanAmount"].value);
      let loanData = calculateLoanAmount.body;
      let custType = fetched.data && fetched.data.customer_productType && fetched.data.customer_productType.value
      if (["lap", "combo", "apl"].includes(custType)) {
        const userSelectval = props.loan.processVariableUpdateList.loanTypeSelected?.value || custType;
        let nonSelectType = userSelectval === 'lap' ? 'combo' : custType === 'apl' ? 'apl' : 'lap';
        let { [`${nonSelectType}_details`]: nonSelect, [`${userSelectval}_details`]: needToCapture, ...rest } = JSON.parse(fetched.data["calculateLoanAmountDSResponse"].value).body;
        const newLapFlowData = {
          body: {
            ...rest,
            ...needToCapture
          }
        }
        loanData = newLapFlowData.body;
        calculateLoanAmount = newLapFlowData;
      }

      if (loanData.status.toLowerCase().trim() === "fail") {
        await populateFieldPopulator("D9ApiResponseStatus", "String", "Rejected");
        await populateFieldPopulator("D9ApiResponseMessage", "String", loanData.message);
      } else if (loanData.status.toLowerCase().trim() === "success") {
        dispatch(decodeToValue(calculateLoanAmount));
        populateFieldPopulator("D9ApiResponseStatus", "String", "Success");
        populateFieldPopulator("D9ApiResponseMessage", "String", "Success");
        if (loanData.interest_rate) {
          await populateFieldPopulator("InterestRate", "String", loanData.interest_rate);
        }
        if (loanData.kinara_emi) {
          await populateFieldPopulator("KinaraEMI", "String", loanData.kinara_emi);
        }
        if (loanData.tenure) {
          await populateFieldPopulator("Tenure", "String", loanData.tenure);
        }
        if (loanData.loan_amount) {
          await populateFieldPopulator("TotalLoanAmount", "String", loanData.loan_amount);
          await populateFieldPopulator(
            "loanAmount_Original",
            "String",
            fetched.data.loanAmount && fetched.data.loanAmount.value
          );
          if (
            !fetched.data.hasOwnProperty("loanAmountArray") ||
            (fetched.data.loanAmountArray && IsJsonString(fetched.data.loanAmountArray.value))
          ) {
            let loanAmountArray = fetched.data.loanAmountArray
              ? JSON.parse(fetched.data.loanAmountArray.value)
              : props.loan.processVariableUpdateList.loanAmountArray ? JSON.parse(props.loan.processVariableUpdateList.loanAmountArray.value) : [];
            if (!fetched.data.hasOwnProperty("loanAmountPushed") || (fetched.data.loanAmountPushed && fetched.data.loanAmountPushed.value === "")) {
              loanAmountArray.push(loanData.loan_amount);
              let uniq = [...new Set(loanAmountArray)];
              await populateFieldPopulator("loanAmountPushed", "String", "true");
              await populateFieldPopulator(
                "loanAmountArray",
                "String",
                JSON.stringify(uniq)
              );
            }
          }
        }
        if (loanData.loan_secured) {
          populateFieldPopulator(
            "LoanSecured",
            "String",
            loanData.loan_secured.toLowerCase()
          );
        }
        if (loanData.loan_amount_reason) {
          populateFieldPopulator(
            "loanAmountReason",
            "String",
            loanData.loan_amount_reason
          );
        }
      }
    }

  }




  const auditLogHandler = async (existingValues, customdata) => {
    let {
      customerType,
      StartprocessGeolocation,
      mobileNumber,
      application_Id,
      applicationSource,
      auditlogs,
    } = existingValues;
    let customeEventData = {
      ApplicationStatus: "In-Progress",
      customerType: customerType["value"],
      StartprocessGeolocation: StartprocessGeolocation["value"],
      mobileNumber: mobileNumber.value,
      application_Id: application_Id.value,
      applicationSource: applicationSource.value,
      lastUpdatedTime: new Date().toISOString(),
    };
    dispatch(customEventLoggerUpdate(customeEventData));
    let auditLogData = JSON.parse(auditlogs.value);
    let auditLogDataResp = await documentUploadCustomeEventLogger(
      `CustomerInitialApproval`,
      customdata,
      auditLogData
    );
    let updatedData = JSON.stringify({
      [auditLogDataResp.eventName]: auditLogDataResp,
      ...auditLogData,
    });
    let updateVarRep = await processVariableUpdate(
      props.loginReg.instanceID,
      "auditlogs",
      updatedData,
      "d",
      "Json"
    );
    dispatch(auditLogsData(updatedData));
    return updateVarRep
  }
  const clickable = async (e) => {
    if (e?.value?.toLowerCase() === "yes") {
      await populateFieldPopulator("wanttoReduceTenure", "String", e.value.toLowerCase())
      props.history.push("/listTenureAvailable")
    } else {
      let instanceId = props.loginReg.setInstanceIdFromLink !== "" ? props.loginReg.setInstanceIdFromLink : props.loginReg.instanceID;

      await populateFieldPopulator("tenureReduced", "String", "false")
      await populateFieldPopulator("wanttoReduceTenure", "String", e.value.toLowerCase())
      let allValue = await props.loan.processVariableUpdateList;
      const missingData = {
        tenureReduced: { value: 'false', type: 'String', valueInfo: {} },
        wanttoReduceTenure: { value: e.value.toLowerCase(), type: 'String', valueInfo: {} }
      }
      const wholeData = { ...allValue, ...missingData, ...props.loan.existingValues };
      delete wholeData.businessType
      const allUpdated = await allProcessVarUpdateHandler(instanceId, { ...wholeData });
      serviceApi.post(pushDataDW, { ...wholeData });
      if (allUpdated === true && props.loginReg) {
        const getKey = props.loan.getTaskForIndexLoanApproval.taskDefinitionKey;

        if (getKey && getKey === "PreDisbursementQuestionnaire") { props.history.push("/mainCoEmail"); return }
        if (getKey && getKey === "CustomerApproval") {
          // form complete not integrated
          const { loan_amount, } = props.loan.decodedValue;
          const acceptTenureFlow = {
            "loanAmount": {
              "type": "String",
              "value": loan_amount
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
              "value": ""
            },
            "wanttoReduceTenure": {
              "type": "String",
              "value": "no",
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
            "tenureReduced": {
              "type": "String",
              "value": "false"
            }
          }
          let { getTaskForIndexLoanApproval: customdata, existingValues } = props.loan;
          let updateVarRep = await auditLogHandler(existingValues, customdata);
          /* kinara fund insurance flow */
          const formValue = props.customerAppFormVal;
          const fundStatus = getFieldValues(formValue, 'kinaraFundInsurance').toLowerCase() || getFieldValues(existingValues, 'kinaraFundInsurance');

          const insuranceFundData = getFieldValues(existingValues, 'kinaraFundInsuranceDone')
          const flowType = getFieldValues(existingValues, 'customer_productType')
          const fundInsuranceFlow = flowType && ['ltl', 'lap', 'combo', 'apl'].includes(flowType.toLowerCase().replace(/\s/g, ''));
          if (fundInsuranceFlow && (!insuranceFundData || !fundStatus)) {
            const updateStatus = await allProcessVarUpdateHandler(instanceId, { ...wholeData ,...acceptTenureFlow});
            if (!updateStatus) return message.error('Unable to update data..')
            return props.history.push('/kinaraFundInsurance')
          }
          /* *********** */
          if (!updateVarRep) return '';
          let submit = await fomrSubmitHandler(
            props.loan.getTaskForIndexLoanApproval.id,
            eligibilityCheckTaskComplete.taskcomplete,
            props.loan.existingValues.eligibile_BusinessName.value,
            "eligibile_BusinessName",
            { ...wholeData, ...acceptTenureFlow }
          );

          if (submit) {
            const isLapFlow = await assignToFieldOfficer(props.loan.existingValues, props.history, props.loan.getTaskForIndexLoanApproval);
            if (!isLapFlow) props.history.push("/mainCoEmail");

          }
          else message.info("something went wrong please try again");
        } else {
          message.warn("processing your request Please try again later");
          getCurrentTaskHandler();
        }

      }
    }
  }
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
  const fomrSubmitHandler = async (data, type, business, process, restVariable) => {
    if (props.loginReg !== undefined) {
      let submitFormResp = await formSubmitTastCompletionReq(data, type, business, process, restVariable);
      if (submitFormResp) {
        let instanceId =
          props.loginReg.setInstanceIdFromLink !== ""
            ? props.loginReg.setInstanceIdFromLink
            : props.loginReg.instanceID;

        currentStageUpdate(instanceId, "");
        // history.push("/eligibilityCheck/eligibilityCheckStatus");
        // setModalOpenHandler(false);
        // }

        // } else if (!submitFormResp) {
        // history.push("/eligibilityCheck/eligibilityCheckStatus");
        // setModalOpenHandler(false);
        // }
      } else if (!submitFormResp) {
        //eligibility success and spoke value failed cased
        // setModalOpenHandler(false);
        // history.push(`${path}/kycOnProgress`);
      }
      return submitFormResp;
    }
  };

  const languag = customeGet(props.loginReg, 'selectLanguage.valueInfo.currentLanguage', 'English');
  const { changeTenureTxt2, changeTenureTxt1, changeTenure } = LoanText[languag]
  return (
    <div>
      <Header title={changeTenure} phoneICon={true} />
      <div className="document_container isSliderTopTrue">
        <div className="status_slider_top">
          <SliderStatus step={10} value={25} />
        </div>
        <div className="container">
          <span className="containHeader">
            {changeTenureTxt1}
          </span>
          <span className="notes">
            <span className="noteWord">Note:</span>
            <span className="noteInfo">
              {changeTenureTxt2}
            </span>
          </span>
        </div>
        <div className="takeAction">
          <Field

            name={"ChangeTenure"}
            sizeCard={"xs-card"}
            data={[{ label: "Yes", value: "yes" }, { label: "No", value: "no" }]}
            dataName={"label"}
            component={SelectCardItem}
            onChange={(e) => { clickable(e) }}

          />
        </div>

        {/* <div className="takeAction">
          <button
            onClick={() => {
              props.history.push("/listTenureAvailable");
            }}
          >
            yes
          </button>
          <button
            onClick={() => {
              props.history.goBack();
            }}
          >
            no
          </button>
        </div> */}
      </div>
      <div className="hell">
        <IncomeVerificationFooter
          hideButton={true}
          disableButton={true}
          gotoNextPage={() => { }}
          gotoPreviousPage={() => {
            props.history.push("/approvedLoanCard");
          }}
          footerValue={10}
        />
      </div>
    </div>
  );
};
const mapStateToProps = (state) => {
  return {
    loan: state.loan,
    loginReg: state.loginReg,
    customerAppFormVal: getFormValues("customerApproval")(state)
  };
};
const mapDispatchToProps = (dispatch) => {
  return {
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
    loanApprovalProcessVarUpdate: (data) => dispatch(loanApprovalProcessVarUpdate(data)),
    getTaskForIndexLoanApproval: (data) => dispatch(getTaskForIndexLoanApproval(data)),


  };
};

let tenureChangeWrapper = connect(mapStateToProps, mapDispatchToProps)(TenureIndex);
const IndexOfTenure = reduxForm({
  form: "tenureList",
  destroyOnUnmount: false,
})(tenureChangeWrapper);
export default IndexOfTenure;
