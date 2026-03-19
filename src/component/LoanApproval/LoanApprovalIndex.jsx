import React, { Component } from "react";
import Header from "../Helper/header/Header";
import { withRouter } from "react-router";
import { api, serviceApi } from "../../baseUrl/baseUrl";

import {
  getAllValuesForParticularInstance,
  FieldRiskOfficerAssignee,
  getCurrentTask, pushDataDW
} from "../../constant/Api";
import { allProcessVarUpdateHandler } from "../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import {
  // assignTaskToFieldAgent,
  currentStageUpdate,
  formSubmitTastCompletionReq,
  // getSpokeValues,
} from "../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import { connect } from "react-redux";
import { message } from "antd";
import { webLastAccessedScreen } from "../../store/actions/loginRegister";
import { LoanText } from "../../assets/languageStrings/LoanApproval/loanApproval.js";
import {
  decodeToValue,
  getAllExistingVariable,
  herVikas,
  loanApprovalProcessVarUpdate,
  IsJsonString,
  getTaskForIndexLoanApproval, coAppCountForAddrDec, finalAcceptanceData
} from "../../store/actions/loanApprovalActionCreator.js";
import ApprovedLoanCard from "./Helper/Card.jsx";

import { eligibilityCheckTaskComplete } from "../../constant/Api";
import { documentUploadCustomeEventLogger } from "../../CustomEventLogger/CustomEventLogger";
import { processVariableUpdate, assignToFieldOfficer, handleFinalAcceptanceInput, getFinalAccpentaceAcDetails, isPropertyProductAvail, isBdProductAvail, isAssetProductAvail, getFieldValues } from '../BusinessDetails/businessDetailsServices/BusinessDetailsServices';
import { auditLogsData, customEventLoggerUpdate, selectLanguage } from '../../store/actions/loginRegister';
import { perdixStatusCall } from './Nominee/existingCustomerStop';
import { customeGet, rejectAppWhenDocNotHave } from '../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant';
import ModalWindow from '../../Modal/Moda';
import Spinner from '../Helper/spinner/Spinner';
import ComboLoan from "./ComboLoan";
import KycSuccessAndFailure from '../BusinessDetails/kycSuccessAndFailure/kycSuccessAndFailure';
import { globalCurrentStage } from '../../store/actions/loginRegister';
import Footer from './footer'
// import LoanAmountCard from "./LoanAmountCard";
import { a8GetFunction } from "../IncomeVerification/Helper/helper";
import { BusinessTypeHandler } from "../Helper/form/antdRf/antdRF";
import { getFormValues, reduxForm, Field } from "redux-form";
import { compose } from "redux";
import CardComponent from "../BillDiscounting/CardComponent";
import { yesNoData } from "../../mapingValue/mapingValue";
import { required } from "../Helper/form/Validation/Validate";
import { eligibilityCheckLabels } from "../../assets/languageStrings/eligigbilityCheckSectionLabels/eligibilityCheckSectionLabels";
import { Checkbox as A8CheckBox } from '../Helper/form/antdRf/antdRF'





export const isVintageLess12 = (formValue) => getFieldValues(formValue, 'vintage') < 12 ? true : false;
const product_sourceCategory = (formValue) => getFieldValues(formValue, 'product_sourceCategory');

export class LoanApprovalIndex extends Component {
  constructor(props) {
    super(props);
    this.state = {
      instance: "",
      modalOpen: false,
      language: customeGet(this.props.loginReg, 'selectLanguage.valueInfo.currentLanguage', 'English'),
      lapFlow: false,
      isReject: false,
      SecurityEMI: '',
      SecurityEmiAmount: '',
      ProcessingFees: '',
      GSTonProcessing: '',
      InsurancePremium: '',
      DocumentationCharges: '',
      GSTonDocCharges: '',
      total_foreclosure_charges: '',
      total_deductions: '',
      bpi: '',
      netDisburse: '',
      gstInsurancePremium: '',
      motd_chargesAmt: '',
      legalValuation: '',
      gstLegalValuation: '',
      fireInsuranceCharge: '',
      fireInsuranceWithGst: '',
      componentType: (['/kinaraFundInsurance', '/loanSanctionDetails'].includes(this.props.location.pathname)) ? '' : 'loanAmtDetails',
      customerSelectionType: 'fundTransferFlow',
      tenureReductionFlag: '',
      availableTenures: {}, disableButton: false,
      showFundInsuranceAmt: false
    };
  }
  populateFieldPopulator = async (key, type, value) => {
    await this.props.loanApprovalProcessVarUpdate({ processVarName: key, type: type, value: value });
  };



  isTenureAvailable = (formValue) => {
    const customer_productType = customeGet(formValue, 'customer_productType.value', null);
    let calculateLoanAmount = customeGet(formValue, 'calculateLoanAmountDSResponse.value', '{}');

    let tenure_revision_possible = !isPropertyProductAvail(formValue) && !isAssetProductAvail(formValue) && customeGet(calculateLoanAmount, 'body.tenure_revision_possible', '') === 'True' ? true :
      customer_productType === 'lap' && customeGet(calculateLoanAmount, 'body.lap_details.tenure_revision_possible', '') === 'True' ? true :
        customer_productType === 'apl' && customeGet(calculateLoanAmount, 'body.apl_details.tenure_revision_possible', '') === 'True' ? true :
          customer_productType === 'combo' && customeGet(calculateLoanAmount, 'body.combo_details.tenure_revision_possible', '') === 'True' ? true :
            customer_productType === 'bill discounting' && customeGet(calculateLoanAmount, 'body.tenure_revision_possible', '') === 'True' ? true : false;

    let tenure_revision_not_applied = !isPropertyProductAvail() && !isAssetProductAvail() && customeGet(calculateLoanAmount, 'body.tenure_revision_applied', '') === 'False' ? true :
      customer_productType === 'lap' && customeGet(calculateLoanAmount, 'body.lap_details.tenure_revision_applied', '') === 'False' ? true :
        customer_productType === 'apl' && customeGet(calculateLoanAmount, 'body.apl_details.tenure_revision_applied', '') === 'False' ? true :
          customer_productType === 'combo' && customeGet(calculateLoanAmount, 'body.combo_details.tenure_revision_applied', '') === 'False' ? true :
            customer_productType === 'bill discounting' && customeGet(calculateLoanAmount, 'body.tenure_revision_applied', '') === 'False' ? true : false;
    let loanAmountArr = getFieldValues(formValue, 'loanAmountArray', 'JSONString');
    let RejectedCount = getFieldValues(formValue, 'RejectedCount');
    // const customerAccepted = getFieldValues(formValue, 'customerAccepted');



    const showChangeTenure = (tenure_revision_possible && tenure_revision_not_applied && ((!loanAmountArr || !loanAmountArr.length) || (loanAmountArr && loanAmountArr.length === 1)) && (!RejectedCount || ['0', '1'].includes(RejectedCount))) || (tenure_revision_possible && tenure_revision_not_applied && loanAmountArr && loanAmountArr.length === 2);
    return showChangeTenure;

  }

  submitForm = async (params = '') => {
    try {

      let submit = await this.formSubmitHandler(
        this.props.loan.getTaskForIndexLoanApproval.id,
        eligibilityCheckTaskComplete.taskcomplete,
        this.props.loan.existingValues.eligibile_BusinessName.value,
        "eligibile_BusinessName",
        params
      );
      return submit;
    } catch (e) {
      return false;
    }
  }




  updateAcceptValueHandler = async (data) => {
    this.setState({ modalOpen: true });
    let allValue = await this.props.loan.processVariableUpdateList;
    const formValue = this.props.customerAppFormVal;
    let { getTaskForIndexLoanApproval: customdata, existingValues } = this.props.loan;
    const fundStatus = getFieldValues(formValue, 'kinaraFundInsurance').toLowerCase() || getFieldValues(existingValues, 'kinaraFundInsurance');

    const insuranceFundData = getFieldValues(existingValues, 'kinaraFundInsuranceDone')
    const flowType = getFieldValues(existingValues, 'customer_productType')
    const fundInsuranceFlow = flowType && ['ltl', 'lap', 'combo', 'apl'].includes(flowType.toLowerCase().replace(/\s/g, ''));
    if (fundInsuranceFlow && (!insuranceFundData || !fundStatus) && !this.state.showFundInsuranceAmt) return this.setState({
      disableButton: !Boolean(fundStatus),
      showFundInsuranceAmt: true
    })
    const ternureReduced = getFieldValues(this.props.loan.processVariableUpdateList, 'tenureReduced');
    if (!insuranceFundData && fundInsuranceFlow && getFieldValues(formValue, 'kinaraFundInsurance').toLowerCase() === 'yes') {
      // const allUpdated = await allProcessVarUpdateHandler(instanceId, );
      const formSubmit = await this.submitForm({
        ...allValue, ...existingValues,
        ...(insuranceFundData !== false && { kinaraFundInsuranceDone: { value: false, valueInfo: {}, type: 'string' } }),
        kinaraFundInsurance: { value: fundStatus.toUpperCase(), valueInfo: {}, type: 'string' },
        tenureReduced: { value: ternureReduced === '' ? false : ternureReduced }
      });
      let updateData = formSubmit ? 'statusUpdated' : 'techError';
      let updateStatusDecision = {
        statusUpdated: () => this.props.history.push('/endingPage'),
        techError: () => message.info('Unable to submit the form please try again ..')
      }
      const getMethod = updateStatusDecision[updateData];
      getMethod();
      return this.setState({ modalOpen: false })
    };
    this.props.globalCurrentStage("Pre-Disbursement Questions");
    await this.populateFieldPopulator("tenureReduced", "string", "false");

    await this.populateFieldPopulator("Rejected", "String", "false");
    await this.populateFieldPopulator("ManuallyRejected", "String", "false");
    await this.populateFieldPopulator("customerAccepted", "String", "yes");
    await this.populateFieldPopulator("currentTask", "String", `Pre-Disbursement Questions`);
    await this.populateFieldPopulator("currentStage", "String", "Pre-Disbursement Questions");
    await this.populateFieldPopulator("lastUpdatedTime", "String", new Date().toISOString());


    let updateVarRep = await this.auditLogHandler(existingValues, customdata)
    if (data && updateVarRep) {
      if (data.customerAccepted && data.customerAccepted.value === "yes") {
        await this.populateFieldPopulator("InitialRejectCount", "String", "NotExceeded");

        await this.populateFieldPopulator("Rejected", "String", "false");
      }
    }

    // const allUpdated = await allProcessVarUpdateHandler(instanceId, );
    const taskDefkey = customdata && customdata.taskDefinitionKey ? customdata.taskDefinitionKey : 'undefinedStage';
    const prevVarUpdateStatus = /* allUpdated === true && */ this.props.loginReg !== undefined;
    if (!prevVarUpdateStatus) return this.setState({ modalOpen: false })
    if (taskDefkey === 'CustomerApproval') {
      // form complete not integrated

      this.setState({ modalOpen: true })

      let submit = this.submitForm({
        ...allValue,
        ...existingValues,
        tenureReduced: { value: "false", valueInfo: {}, type: 'string' },
        ...(fundInsuranceFlow && { kinaraFundInsurance: { value: fundStatus.toUpperCase(), type: 'string' } }),
        ...(insuranceFundData === '' && { kinaraFundInsuranceDone: { value: false, type: 'boolean' } }),
      })

      if (submit) {
        // alert("main applicant")
        setTimeout(async () => {

          const isLapFlow = await assignToFieldOfficer(this.props.loan.existingValues, this.props.history, this.props.loan.getTaskForIndexLoanApproval);
          if (!isLapFlow) this.props.history.push("/mainCoEmail");

        }, 1000)
      } else message.info("something went wrong please try again");

      this.setState({ modalOpen: false })
    } else {
      const getDefKeyLowerCase = taskDefkey && taskDefkey.toLowerCase().replace(/\s/g, '');
      let nextDecision = {
        undefinedStage: () => {
          message.warn("processing your request Please try again later");
          return this.getCurrentTaskHandler();
        },
        predisbursementquestionnaire: async () => {
          const isLapFlow = await assignToFieldOfficer(this.props.loan.existingValues, this.props.history, this.props.loan.getTaskForIndexLoanApproval);
          if (!isLapFlow) this.props.history.push("/mainCoEmail");
          return;
        }
      }


      let currentState = nextDecision[getDefKeyLowerCase];
      console.log(currentState)
      if (currentState) currentState()
      else nextDecision['undefinedStage']();
    }


    this.setState({ modalOpen: false })
  }
  rejectApplication = async (params) => {
    let data = await this.props.loginReg;
    let instanceId =
      data.setInstanceIdFromLink !== "" ? data.setInstanceIdFromLink : data.instanceID;
    const reject = await rejectAppWhenDocNotHave('otherReason', "Loan Amount Rejection count exceeded", "Customer Approval", { instanceID: instanceId, data: this.props.loan.getTaskForIndexLoanApproval }, this.props.loan.existingValues.eligibile_BusinessName.value, this.props.history)
    if (reject === 'success') {
      this.setState({ modalOpen: false, isReject: true })
    }
  }

  billDiscountingData = (formData, dsResp) => {
    let cloneDsResp = JSON.parse(JSON.stringify(dsResp));
    let limitInfo = JSON.parse(a8GetFunction({ object: dsResp, path: 'body.bill_discounting_limit_info', defValue: {} }).replace(/'/g, "\""));
    limitInfo = IsJsonString(limitInfo) ? JSON.parse(limitInfo.replace(/'/g, "\"")) : limitInfo;
    cloneDsResp['body']['tenure'] = limitInfo.limit_tenure
    cloneDsResp['body']['loan_amount'] = limitInfo.total_limit;
    cloneDsResp['body']['netDeduction_amount'] = customeGet(formData, 'TotalDeductionAmount.value', 0);
    cloneDsResp['body']['netDisbursement_amount'] = customeGet(formData, 'NetDisbursementAmount.value', 0);

    this.props.decodeToValue(cloneDsResp);
  }

  getvalue = async (lapFlow = '') => {
    let data = await this.props.loginReg;
    if (data.setInstanceIdFromLink !== "" || data.instanceID !== "") {
      let instanceId =
        data.setInstanceIdFromLink !== "" ? data.setInstanceIdFromLink : data.instanceID;
      let fetched = await api.get(`${getAllValuesForParticularInstance(instanceId)}`);

      if (fetched.data["eligibilityPrefferedLanguage"] !== undefined) {
        let path = this.props.loginReg.webLast_accessed_screen;
        if (path !== this.props.location.pathname) {
          this.props.webLastAccessedScreen(this.props.location.pathname);
        }

        const coApp = fetched.data.hasOwnProperty('coApp1') ? fetched.data.Co_Applicant_Count && fetched.data.Co_Applicant_Count.value && 1 : 0;
        this.props.selectCountDispatch(parseInt(coApp))
      }

      if (fetched.data) {
        await this.populateFieldPopulator("currentTask", "String", "Loan Approval");
        await this.populateFieldPopulator("currentStage", "String", "Loan Approval");
        this.props.globalCurrentStage("Loan Approval");
        await this.populateFieldPopulator("lastUpdatedTime", "String", new Date().toISOString());
        if (fetched.data.ScreeningCust_Result && fetched.data.ScreeningCust_Result.value) this.props.herVikas(JSON.parse(fetched.data.ScreeningCust_Result.value));

        this.props.getAllExistingVariable({ ...fetched.data, ...(isBdProductAvail(this.props.loan.existingValues) && { ...this.props.loan.existingValues }) });
        const isReject = customeGet(fetched.data, 'Returned.value', null)
        const rejectStage = customeGet(fetched.data, 'RejectStage.value', null)
        if (isReject === "true" && rejectStage !== "") await this.props.fieldPopulator("RejectStage", "String", "");

        if (
          fetched.data["calculateLoanAmountDSResponse"] !== undefined &&
          fetched.data["calculateLoanAmountDSResponse"].value &&
          IsJsonString(fetched.data["calculateLoanAmountDSResponse"].value)
        ) {

          let calculateLoanAmount = JSON.parse(fetched.data["calculateLoanAmountDSResponse"].value);
          const productType = customeGet(fetched.data, 'customer_productType.value', null);
          const iskinaraFundDone = customeGet(fetched.data, 'kinaraFundInsuranceDone.value', null);
          // availableTenures
          let loanData;
          if (!lapFlow && productType !== 'apl') loanData = calculateLoanAmount.body;
          else if (lapFlow || productType === 'apl') {
            // loanData = calculateLoanAmount.body[`${lapFlow}_details`];
            let nonSelectType = lapFlow === 'lap' ? 'combo' : 'lap';
            const { lap_details, combo_details, is_lap_available, is_combo_available } = calculateLoanAmount.body;
            const lapLoanAmt = is_lap_available === 'True' && lap_details.loan_amount && lap_details.loan_amount && !isNaN(lap_details.loan_amount);
            const comboLoanAmt = is_combo_available === 'True' && combo_details.loan_amount && combo_details.loan_amount && !isNaN(combo_details.loan_amount);
            if (lapLoanAmt && comboLoanAmt) {

              let { [`${nonSelectType}_details`]: nonSelect, [`${lapFlow}_details`]: needToCapture, ...rest } = calculateLoanAmount.body;
              const newLapFlowData = {
                body: {
                  ...rest,
                  ...needToCapture
                }
              }
              loanData = newLapFlowData.body;
              calculateLoanAmount = newLapFlowData;
            }
            else {
              const validCalculateLoanAmount = lapLoanAmt ? 'lap_details' : productType === 'apl' ? 'apl_details' : 'combo_details';
              const { [`${validCalculateLoanAmount}`]: validLoanData, ...rest } = calculateLoanAmount.body;
              const newLapFlowData = {
                body: {
                  ...rest,
                  ...validLoanData
                }
              }
              loanData = newLapFlowData.body;
              calculateLoanAmount = newLapFlowData;
            }
          }
          if (loanData.status.toLowerCase().trim() === "fail") {
            await this.populateFieldPopulator("D9ApiResponseStatus", "String", "Rejected");
            await this.populateFieldPopulator("D9ApiResponseMessage", "String", loanData.message);
          } else if (loanData.status.toLowerCase().trim() === "success") {
            if (!isBdProductAvail(fetched.data)) this.props.decodeToValue(calculateLoanAmount);
            this.populateFieldPopulator("D9ApiResponseStatus", "String", "Success");
            this.populateFieldPopulator("D9ApiResponseMessage", "String", "Success");
            if ((loanData.tenure_revision_possible && loanData.tenure_revision_possible === 'True') && !iskinaraFundDone) {
              let availableTenures = loanData.available_reduced_tenures || loanData.available_tenures;
              if (availableTenures !== "NA" && this.isTenureAvailable(fetched.data)) {
                this.setState({ tenureReductionFlag: "True" })
              }
            }
            // tenureReductionFlag,available_tenures
            if (loanData.interest_rate) { await this.populateFieldPopulator("InterestRate", "String", loanData.interest_rate); }
            if (loanData.motd_charges) { await this.populateFieldPopulator("Motd_charges", "String", loanData.motd_charges); }
            if (loanData.kinara_emi) { await this.populateFieldPopulator("KinaraEMI", "String", loanData.kinara_emi || 0); }
            if (loanData.tenure) { await this.populateFieldPopulator("Tenure", "String", loanData.tenure); }
            if (loanData.loan_amount) {
              await this.populateFieldPopulator("TotalLoanAmount", "String", loanData.loan_amount);
              await this.populateFieldPopulator(
                "loanAmount_Original",
                "String",
                fetched.data.loanAmount && fetched.data.loanAmount.value
              );
              if (
                !fetched.data.hasOwnProperty("loanAmountArray") ||
                (fetched.data.loanAmountArray && IsJsonString(fetched.data.loanAmountArray.value))
              ) {
                let loanAmountArray = fetched.data.loanAmountArray ? JSON.parse(fetched.data.loanAmountArray.value) : [];
                if (
                  !fetched.data.hasOwnProperty("loanAmountPushed") ||
                  (fetched.data.loanAmountPushed && fetched.data.loanAmountPushed.value === "")
                ) {
                  loanAmountArray.push(loanData.loan_amount);
                  let uniq = [...new Set(loanAmountArray)];
                  await this.populateFieldPopulator("loanAmountPushed", "String", "true");
                  await this.populateFieldPopulator(
                    "loanAmountArray",
                    "String",
                    JSON.stringify(uniq)
                  );
                }
              }
            }
            if (loanData.loan_secured) this.populateFieldPopulator("LoanSecured", "String", loanData.loan_secured.toLowerCase());
            if (loanData.loan_amount_reason) {
              this.populateFieldPopulator(
                "loanAmountReason",
                "String",
                loanData.loan_amount_reason
              );
            }

            if (isBdProductAvail(fetched.data)) { this.billDiscountingData({ ...fetched.data, ...this.props.loan.existingValues }, calculateLoanAmount) }
          }
        } else if (
          fetched.data["calculateLoanAmount"] !== undefined &&
          fetched.data["calculateLoanAmount"].value &&
          IsJsonString(fetched.data["calculateLoanAmount"].value)
        ) {
          // ///////////////////////////
          let calculateLoanAmount = JSON.parse(fetched.data["calculateLoanAmountDSResponse"].value);
          let loanData;
          if (!lapFlow) loanData = calculateLoanAmount.body;
          else if (lapFlow) {
            // loanData = calculateLoanAmount.body[`${lapFlow}_details`];
            let nonSelectType = loanData === 'lap' ? 'combo' : 'lap';
            const { lap_details, combo_details, is_lap_available, is_combo_available } = calculateLoanAmount.body;
            const lapLoanAmt = is_lap_available === 'True' && lap_details.loan_amount && lap_details.loan_amount && !isNaN(lap_details.loan_amount);
            const comboLoanAmt = is_combo_available === 'True' && combo_details.loan_amount && combo_details.loan_amount && !isNaN(combo_details.loan_amount);
            if (lapLoanAmt && comboLoanAmt) {

              let { [`${nonSelectType}_details`]: nonSelect, [`${lapFlow}_details`]: needToCapture, ...rest } = calculateLoanAmount.body;
              const newLapFlowData = {
                body: {
                  ...rest,
                  ...needToCapture
                }
              }
              loanData = newLapFlowData.body;
              calculateLoanAmount = newLapFlowData;
            }
            else {
              const validCalculateLoanAmount = lapLoanAmt ? 'lap_details' : 'combo_details';
              const { [`${validCalculateLoanAmount}`]: validLoanData, ...rest } = calculateLoanAmount.body;
              const newLapFlowData = {
                body: {
                  ...rest,
                  ...validLoanData
                }
              }
              loanData = newLapFlowData.body;
              calculateLoanAmount = newLapFlowData;
            }
          }
          // ///////////////////////////
          if (loanData.status.toLowerCase().trim() === "fail") {
            await this.populateFieldPopulator("D9ApiResponseStatus", "String", "Rejected");
            await this.populateFieldPopulator("D9ApiResponseMessage", "String", loanData.message);
          } else if (loanData.status.toLowerCase().trim() === "success") {
            this.props.decodeToValue(JSON.parse(fetched.data.calculateLoanAmount.value));
            this.populateFieldPopulator("D9ApiResponseStatus", "String", "Success");
            this.populateFieldPopulator("D9ApiResponseMessage", "String", "Success");
            if (loanData.interest_rate) {
              await this.populateFieldPopulator("InterestRate", "String", loanData.interest_rate);
            }
            if (loanData.motd_charges) { await this.populateFieldPopulator("Motd_charges", "String", loanData.motd_charges); }
            if (loanData.kinara_emi) {
              await this.populateFieldPopulator("KinaraEMI", "String", loanData.kinara_emi);
            }
            if (loanData.loan_secured) this.populateFieldPopulator("LoanSecured", "String", loanData.loan_secured.toLowerCase());
            if (loanData.tenure) {
              await this.populateFieldPopulator("Tenure", "String", loanData.tenure);
            }
            if (loanData.loan_amount) {
              await this.populateFieldPopulator("TotalLoanAmount", "String", loanData.loan_amount);
              await this.populateFieldPopulator(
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
                  : [];
                if (
                  !fetched.data.hasOwnProperty("loanAmountPushed") ||
                  (fetched.data.loanAmountPushed && fetched.data.loanAmountPushed.value === "")
                ) {
                  loanAmountArray.push(loanData.loan_amount);
                  let uniq = [...new Set(loanAmountArray)];
                  await this.populateFieldPopulator("loanAmountPushed", "String", "true");
                  await this.populateFieldPopulator("loanAmountArray", "String", JSON.stringify(uniq));
                }
              }
            }

            if (loanData.loan_amount_reason) {
              this.populateFieldPopulator(
                "loanAmountReason",
                "String",
                loanData.loan_amount_reason
              );
            }
          }
        }
        if (
          !fetched.data.FieldRiskOfficerAssignee ||
          (fetched.data.FieldRiskOfficerAssignee &&
            fetched.data.FieldRiskOfficerAssignee.value !== "")
        )
          if (
            fetched.data.agentBranchInfo &&
            fetched.data.agentBranchInfo.value &&
            IsJsonString(fetched.data.agentBranchInfo.value)
          ) {
            let agentBranchInfo = JSON.parse(fetched.data.agentBranchInfo.value);
            let data = {
              table_name: "employee-masters",
              column_name: "employee_id",
              filter: {
                hub_id: String(agentBranchInfo.hubInfo && agentBranchInfo.hubInfo.hubId),
                // hub_id:"70",
                role_name: "Field Risk Officer",
              },
            };
            let fieldAssignee = await serviceApi.post(FieldRiskOfficerAssignee, { data: data });

            if (
              fieldAssignee.status !== false &&
              fieldAssignee.data &&
              fieldAssignee.data.data &&
              fieldAssignee.data.data.length !== 0
            ) {
              let fieldRiskOfficerId = fieldAssignee.data.data[0];
              this.populateFieldPopulator(
                "FieldRiskOfficerAssignee",
                "String",
                fieldRiskOfficerId.toUpperCase()
              );
            } else {
              this.populateFieldPopulator("FieldRiskOfficerAssignee", "String", "");
            }
          }

        this.props.herVikas(JSON.parse(fetched.data.ScreeningCust_Result.value));
        this.props.getAllExistingVariable({ ...fetched.data, ...(isBdProductAvail(this.props.loan.existingValues) && { ...this.props.loan.existingValues }) });
      }
    }
  };
  //get and set current tast values
  getCurrentTaskHandler = async () => {
    if (
      this.props.loginReg !== undefined &&
      (this.props.loginReg.instanceID !== "" || this.props.loginReg.setInstanceIdFromLink !== "")
    ) {
      let instanceId =
        this.props.loginReg.setInstanceIdFromLink !== "" ? this.props.loginReg.setInstanceIdFromLink : this.props.loginReg.instanceID;

      let getTask = await api.get(getCurrentTask(instanceId));
      if (getTask.status === 200) {
        this.props.getTaskForIndexLoanApproval(getTask.data);
      }
    }
  };
  updateReduxState = (props) => {

    this.setState({
      SecurityEMI: '',
      DocumentationCharges: customeGet(props, 'finalAcceptanceData.tempa8var_DocumentationCharges.value', 0),
      GSTonDocCharges: customeGet(props, 'finalAcceptanceData.tempa8var_GSTonDocCharges.value', 0),
      gstInsurancePremium: customeGet(props, 'finalAcceptanceData.tempa8var_GSTonInsurancePremium.value', 0),
      GSTonProcessing: customeGet(props, 'finalAcceptanceData.tempa8var_GSTonProcessing.value', 0),
      InsurancePremium: customeGet(props, 'finalAcceptanceData.tempa8var_InsurancePremium.value', 0),
      netDisburse: customeGet(props, 'finalAcceptanceData.tempa8var_NetDisbursementAmount.value', 0),
      ProcessingFees: customeGet(props, 'finalAcceptanceData.tempa8var_ProcessingFees.value', 0),
      SecurityEmiAmount: customeGet(props, 'finalAcceptanceData.tempa8var_SecurityEMIAmount.value', 0),
      bpi: customeGet(props, 'finalAcceptanceData.tempa8var_TotalBpiAmount.value', 0),
      total_deductions: customeGet(props, 'finalAcceptanceData.tempa8var_TotalDeductionAmount.value', 0),
      motd_chargesAmt: customeGet(props, 'finalAcceptanceData.tempa8var_Motd_charges.value', ''),
      legalValuation: customeGet(props, 'finalAcceptanceData.tempa8var_LegalValuation_charges.value', ''),
      gstLegalValuation: customeGet(props, 'finalAcceptanceData.tempa8var_GSTonLegalValuation_charges.value', ''),
      // fireInsuranceCharge: customeGet(props, 'finalAcceptanceData.tempa8var_FireInsurance_charges.value', ''),
      // fireInsuranceWithGst: customeGet(props, 'finalAcceptanceData.tempa8var_GSTonFireInsurance_charges.value', '')
    })
  }
  componentDidUpdate(prevProps, prevState) {
    const kinaraFundInsurance = 'kinaraFundInsurance'
    const getCurrentStatus = getFieldValues(this.props.customerAppFormVal, kinaraFundInsurance)
    if (getFieldValues(prevProps.customerAppFormVal, kinaraFundInsurance) !== getCurrentStatus && getCurrentStatus) {
      this.setState({
        disableButton: false
      })
    }
    if (this.state.componentType !== prevState.componentType && this.state.componentType === 'loanAmtDetails') {
      this.didMoundLogic();
    }
  }


  componentDidMount() {
    this.didMoundLogic();
    this.getCurrentTaskHandler();
    if (this.props.location.pathname === '/loanSanctionDetails') {
      this.setState({
        componentType: 'sanctionDetails'
      })
    }
  }



  didMoundLogic = () => {
    //additional field for customer stage
    if (Object.keys(this.props.loan.finalAcceptanceData).length) this.updateReduxState(this.props.loan)

    //additional field for customer stage



    this.setState({ language: customeGet(this.props.loginReg, 'selectLanguage.valueInfo.currentLanguage', 'English') })
    const custData = this.props.loan.existingValues && this.props.loan.existingValues.customer_productType ? this.props.loan.existingValues.customer_productType : false;

    if (custData && (custData.value === 'lap' || custData.value === 'combo') && (!this.props.loan.existingValues.loanTypeSelected || !this.props.loan.processVariableUpdateList.loanTypeSelected)) {

      if (this.props.loan.existingValues.calculateLoanAmountDSResponse && this.props.loan.existingValues["calculateLoanAmountDSResponse"].value) {

        let calculateLoanAmount = JSON.parse(this.props.loan.existingValues["calculateLoanAmountDSResponse"].value);

        let { lap_details, combo_details, } = calculateLoanAmount.body;
        const lapLoanAmt = lap_details.loan_amount && lap_details.loan_amount && !isNaN(lap_details.loan_amount);
        const comboLoanAmt = combo_details.loan_amount && combo_details.loan_amount && !isNaN(combo_details.loan_amount);
        if (lapLoanAmt && comboLoanAmt) this.setState({ lapFlow: true })

      }
    }

    const formValue = this.props.customerAppFormVal;
    const fundStatus = getFieldValues(formValue, 'kinaraFundInsurance').toLowerCase() || getFieldValues(this.props.loan.existingValues, 'kinaraFundInsurance');
    if (this.props.location.pathname.includes('/kinaraFundInsurance')) this.setState({
      disableButton: !Boolean(fundStatus),
      showFundInsuranceAmt: true
    });
    const loanType = this.props.loan.existingValues && this.props.loan.existingValues.loanTypeSelected ? this.props.loan.existingValues.loanTypeSelected.value : false;
    if (custData && !loanType) this.getvalue(custData && (custData.value === 'lap' || custData.value === 'combo') ? true : false);
    else if (loanType && custData) this.getvalue(loanType);
    else this.getvalue();
  }


  formSubmitHandler = async (data, type, business, process, restVar = '') => {
    try {


      serviceApi.post(pushDataDW, { ...this.props.loan.existingValues, ...this.props.loan.processVariableUpdateList });

      if (this.props.loginReg !== undefined) {
        let submitFormResp = await formSubmitTastCompletionReq(data, type, business, process, restVar);
        if (submitFormResp) {
          let instanceId =
            this.props.loginReg.setInstanceIdFromLink !== ""
              ? this.props.loginReg.setInstanceIdFromLink
              : this.props.loginReg.instanceID;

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
    } catch (e) {
      return false;
    }
  };

  //  Rejected = 'false'
  //  ManuallyRejected = 'false'


  //autid log handler
  auditLogHandler = async (existingValues, customdata) => {
    this.setState({ modalOpen: true });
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
    this.props.customEventLoggerUpdatedistpatch(customeEventData);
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
      this.props.loginReg.instanceID, "auditlogs", updatedData, "d", "Json"
    );
    this.props.auditLogsDatadistpatch(updatedData);
    // this.setState({ modalOpen: false });
    return updateVarRep
  }

  changeLocationPath = async (name, tenureReductionFlag) => {
    this.setState({ modalOpen: true });
    try {
      const componentType = this.state.componentType;
      if (this.props.location.pathname === '/loanSanctionDetails') {

        let ScreeningCust_Result = getFieldValues(this.props.loan.existingValues, 'ScreeningCust_Result', 'JSONString');
        let hervikasFlag = customeGet(ScreeningCust_Result, 'hervikas_flag', '');
        const customer_productType = customeGet(this.props.loan.existingValues, `customer_productType.value`, null);

        const showRepaymentHoliday = isVintageLess12() && ((customer_productType === 'apl' && product_sourceCategory === 'field') || (customer_productType && !isAssetProductAvail())) && hervikasFlag && hervikasFlag.toLowerCase() === 'true';
        if (!showRepaymentHoliday || componentType === 'repaymentHolidayList') {
          if(!showRepaymentHoliday) await this.populateFieldPopulator("repaymentHolidays", "String", '');
          this.setState({
            componentType: 'loanAmtDetails',
          })
          return this.props.history.push('/approvedLoanCard')
        }


        let repaymentDaysAcknowledged = getFieldValues(this.props.customerAppFormVal, 'repaymentDaysAcknowledged',);
        let repaymentHolidays_revised = getFieldValues(this.props.customerAppFormVal, 'repaymentHolidays_revised',);
        return this.setState({
          disableButton: !repaymentDaysAcknowledged ? false : repaymentDaysAcknowledged && repaymentHolidays_revised ? false : true,
          componentType: 'repaymentHolidayList'
        })
      }
      if (componentType === 'loanAmtDetails') {

        const accNumber = window.accDetails || await getFinalAccpentaceAcDetails({ formValues: this.props.loan.existingValues });
        window.accDetails = accNumber
        const result = await handleFinalAcceptanceInput({ formValues: { ...this.props.loan.existingValues, ...accNumber } });
        this.props.finalAcceptanceData(result)
        this.updateReduxState({ finalAcceptanceData: { ...result } })
        this.setState({
          componentType: 'loanSanctionDetails',
          customerSelectionType: name,
        })
        return;
      }


      let data = await this.props.loan.processVariableUpdateList;
      const existing = this.props.loan.existingValues;
      const iskinaraFundDone = customeGet(existing, 'kinaraFundInsuranceDone.value', null);
      const forCloseData = customeGet(this.props.loan.existingValues, `ExistingCust_foreclose_Details`, null);
      if (existing.ExistingCust_rel_Details && name === "Accept Amount") {
        const flowType = customeGet(this.props.loan.existingValues, `customer_productType.value`, null);
        const isStlType = flowType !== 'stl' ? true : false;

        const perduxResp = !isStlType ? await perdixStatusCall(forCloseData) : false;
        if (perduxResp === 'apiFailed') { message.info('Something went please try again'); return; }
        if (perduxResp === true) {
          this.props.history.push('/perdixStatus');
          window.addEventListener("popstate", () => { this.props.history.go(1); });
          window.history.pushState(null, '', window.location.href);
          window.history.pushState(null, '', window.location.href);
          // this.setState({ modalOpen: false });
          return;
        }

      }

      //need to put loginReg id
      let instanceId =
        this.props.loginReg.setInstanceIdFromLink !== ""
          ? this.props.loginReg.setInstanceIdFromLink
          : this.props.loginReg.instanceID;
      if (!tenureReductionFlag && !iskinaraFundDone) {
        const { decodedValue: decodedVal, existingValues } = this.props.loan;
        if ((decodedVal.tenure_revision_possible && decodedVal.tenure_revision_possible === 'True')) {
          let availableTenures = decodedVal.available_reduced_tenures || decodedVal.available_tenures;
          if (availableTenures !== "NA" && this.isTenureAvailable(existingValues)) {
            this.setState({ tenureReductionFlag: "True" });
            tenureReductionFlag = 'True';
          }
        }
      }
      if (name === "Change Amount") {
        await this.populateFieldPopulator("customerAccepted", "String", "no");
        await this.populateFieldPopulator("tenureReduced", "string", "false");

        let oldValues = await this.props.loan.existingValues;
        data = await this.props.loan.processVariableUpdateList;

        if ((data.customerAccepted && data.customerAccepted.value === "no")) {
          if (oldValues.hasOwnProperty("RejectedCount")) {
            await this.populateFieldPopulator("RejectedCount", "String", String(Number(oldValues["RejectedCount"].value) + 1));

            if (Number(oldValues["RejectedCount"].value) + 1 >= 2) {
              await this.populateFieldPopulator("InitialRejectCount", "String", "Exceeded");
              await this.populateFieldPopulator("Rejected", "String", "true");
              await this.populateFieldPopulator("RejectedDate", "String", new Date());
              await this.populateFieldPopulator("RejectStage", "String", "Customer Approval");

              await this.populateFieldPopulator(
                "RejectReasonObject",
                "String",
                JSON.stringify({ report_error_message: "Loan Amount Rejection count exceeded" })
              );
              data = await this.props.loan.processVariableUpdateList;
              await allProcessVarUpdateHandler(instanceId, data);
              const reject = await rejectAppWhenDocNotHave('otherReason', "Loan Amount Rejection count exceeded", "Customer Approval", { instanceID: instanceId, data: this.props.loan.getTaskForIndexLoanApproval }, oldValues.eligibile_BusinessName.value, this.props.history)
              if (reject === 'success') {

                this.setState({ modalOpen: false, isReject: true })
              }
              // this.setState({ modalOpen: false });
              return;
            }
          } else {
            await this.populateFieldPopulator("RejectedCount", "String", "1");
            await this.populateFieldPopulator("InitialRejectCount", "String", "NotExceeded");
          }
        }

        let allValue = await this.props.loan.processVariableUpdateList;



        const allUpdated = await allProcessVarUpdateHandler(instanceId, allValue);

        if (allUpdated === true) this.props.history.push("/changeLoanAmount");
        else message.warning("processing your request Please try again later");

      } else if (name === "Accept Amount" && tenureReductionFlag === "True" && !iskinaraFundDone) {
        await this.populateFieldPopulator("Rejected", "String", "false");
        await this.populateFieldPopulator("ManuallyRejected", "String", "false");
        await this.populateFieldPopulator("customerAccepted", "String", "yes");
        await this.populateFieldPopulator("RejectedDate", "String", '');
        await this.populateFieldPopulator("lastUpdatedTime", "String", new Date().toISOString());
        // let { getTaskForIndexLoanApproval: customdata, existingValues } = this.props.loan;
        // let updateVarRep = await this.auditLogHandler(existingValues,customdata)

        let data = await this.props.loan.processVariableUpdateList;
        if (data) {
          if (data.customerAccepted && data.customerAccepted.value === "yes" && (!this.props.loan.existingValues.hasOwnProperty('tenureReductionDone') || this.props.loan.existingValues.tenureReductionDone.value === 'false')) {
            await this.populateFieldPopulator("InitialRejectCount", "String", "NotExceeded");
            await this.getCurrentTaskHandler()
            await this.populateFieldPopulator("Rejected", "String", "false");
            this.props.history.push("/changeTenure");
            await this.populateFieldPopulator("tenureReduced", "string", "true");
          } else if (data.customerAccepted && data.customerAccepted.value === "yes") this.updateAcceptValueHandler(data)

        }
      } else if (name === "Accept Amount" && (tenureReductionFlag === undefined || !tenureReductionFlag || tenureReductionFlag === 'False')) this.updateAcceptValueHandler(data)
      else if (this.state.customerSelectionType === 'fundTransferFlow') return this.updateAcceptValueHandler(this.props.loan.processVariableUpdateList)


    } catch (error) {
      console.log(error)
    } finally {

      this.setState({ modalOpen: false })
    }
  };

  getTenureDetails = () => {
    return <>
      <BusinessTypeHandler />
    </>
  }






  render() {
    let languageSelection = {};
    let eligiblityLanguage = {}
    if (this.state.language !== "") {
      languageSelection = LoanText[this.state.language];
      eligiblityLanguage = eligibilityCheckLabels[this.state.language]
    }
    const comboCallBackHandler = async (loanType, tenurePossbile) => {
      await this.populateFieldPopulator("customer_productType", "String", loanType);
      await this.populateFieldPopulator('loanTypeSelected', 'String', loanType);
      this.setState({ lapFlow: false });
      this.getvalue(loanType)
    }
    const customer_productType = customeGet(this.props.loan.existingValues, 'customer_productType.value', null);
    const kinaraFundDone = customeGet(this.props.loan.existingValues, 'kinaraFundInsuranceDone.value', null);

    const {
      SecurityEMI = '',
      SecurityEmiAmount = '',
      ProcessingFees = '',
      GSTonProcessing = '',
      InsurancePremium = '',
      DocumentationCharges = '',
      GSTonDocCharges = '',
      gstInsurancePremium = '',
      total_deductions = '',
      netDisburse = '',
      bpi = '',
      motd_chargesAmt = '',
      legalValuation = '',
      gstLegalValuation = '',
      // fireInsuranceCharge = '',
      // fireInsuranceWithGst = '',
      showFundInsuranceAmt = false, disableButton = false
    } = this.state;
    const stlFlow = customer_productType === 'stl' ? true : false;
    const isRejected = customeGet(this.props.loan, `processVariableUpdateList.InitialRejectCount.value`, null) === 'Exceeded' || this.state.isReject === true ? true : false;
    // let invoiceData = a8GetFunction({ object: this.props.loan, path: 'existingValues.bdInvLoanApprovalCharges.value', defValue: {} });
    // invoiceData = IsJsonString(invoiceData) ? JSON.parse(invoiceData) : invoiceData;


    const languageString = isBdProductAvail(this.props.loan.existingValues) || this.props.location.pathname === '/loanSanctionDetails' ? languageSelection['loanSanctionHeader'] : languageSelection["ApprovedLoanDetails"]
    let loanAmountArr = getFieldValues(this.props.loan.existingValues, 'loanAmountArray', 'JSONString');
    // const rejectCont = customeGet(this.props.loan.existingValues, 'RejectedCount.value', '0');
    let ScreeningCust_Result = getFieldValues(this.props.loan.existingValues, 'ScreeningCust_Result', 'JSONString');
    let hervikasFlag = customeGet(ScreeningCust_Result, 'hervikas_flag', '')

    // let repaymentDaysAcknowledged = getFieldValues(this.props.loan.processVariableUpdateList, 'repaymentDaysAcknowledged',);
    let repaymentDaysAcknowledged = getFieldValues(this.props.customerAppFormVal, 'repaymentDaysAcknowledged',);
    let repaymentHolidays_revised = getFieldValues(this.props.customerAppFormVal, 'repaymentHolidays_revised',);



    function doYouWantFundInsurancePremium() {
      const {
        labelOne,
        labelTwo,
        importantText,
        importantMsg
      } = languageSelection['insurancePremiumAmt']

      const fundInsurance = {
        dataName: 'label',
        sizeCard: 'xs-card',
        centerAlignCard: 'centerAlign',
        data: yesNoData.map(v => ({ label: v.label, id: v.value, value: v.value })),
        className: false,
        labelOne: labelOne,
        labelTwo: labelTwo,
        name: 'kinaraFundInsurance',
        validate: [required],
        callbackFun: (e) => { }
      }

      return <div className="sm-mobileView">
        <CardComponent {...fundInsurance} />
        <div className="importantTxt">
          <p>{importantText}</p>
          <p>{importantMsg}</p>
        </div>
      </div>
    }


    // const selectFields = isVintageLess12(this.props.loan.existingValues) && ((customer_productType === 'apl' && product_sourceCategory === 'field') || (customer_productType && !isAssetProductAvail())) && hervikasFlag && hervikasFlag.toLowerCase() === 'true' ? true : false;
    const showRepaymentHoliday = isVintageLess12() && ((customer_productType === 'apl' && product_sourceCategory === 'field') || (customer_productType && !isAssetProductAvail())) && hervikasFlag && hervikasFlag.toLowerCase() === 'true';

    function hervikasEnhancement({ fieldType }) {
      const {
        howmanyDayRepaymentHoliday,
        womenEntrepreneur,
        repaymentHoliday,
      } = eligiblityLanguage.memorandoDetails
      const fields = {
        sanctionDetails:

          <div className="loan_Details_inside">
            <span className="sanction_second_text">{languageSelection['totalDeduction']}</span>
            <span className="sanction_text"> {`₹ ${total_deductions}`}</span>
            <span className="sanction_second_text">{languageSelection['NetDisbursementAmount']}</span>
            <span className="sanction_text"> {`₹ ${netDisburse}`}</span>
            {showRepaymentHoliday ? <><span className="sanction_second_text">{repaymentHoliday}</span>
              <span className="sanction_text"> {eligiblityLanguage.memorandoDetails['60day']}</span> </> : null}
          </div>,
        repaymentHoliday: <CardComponent
          callbackFun={() => { }}
          data={[
            { value: '30', id: '30', label: '30 Days' },
            { value: '60', id: '60', label: '60 Days' },
            { value: 'not_required', id: 'not_required', label: 'Not Required' }
          ]}
          labelOne='Repayment Holiday'
          labelTwo={""}
          className={false}
          name={`repaymentHolidays`}
          showLabel={true}
          dataName={'id'}
          sizeCard={'md-card'}
          centerAlignCard=''
        />,

        repaymentHolidayList: <div className='md-height sm-mobileView fitMblView'>
          <div style={{
            color: '#989898',
            fontSize: '15px',
            wordBreak: "break-word",
            display: 'flex',
            maxWidth: '350px', marginTop: '2%'
          }}>
            <Field
              component={A8CheckBox}
              name="repaymentDaysAcknowledged"
              formItemStyle={{ width: '7%' }}
              callBack={(e) => {
                this.setState({
                  disableButton: e && repaymentHolidays_revised ? false : e
                })
                this.populateFieldPopulator('repaymentDaysAcknowledged', 'Boolena', e);
                if (!e) {
                  this.populateFieldPopulator('repaymentHolidays', 'String', '60');
                  this.populateFieldPopulator('repaymentHolidays_revised', 'String', '');
                  delete this.props.customerAppFormVal.repaymentHolidays_revised
                }
              }}

            />
            {womenEntrepreneur}
          </div>
          {repaymentDaysAcknowledged && <CardComponent
            callbackFun={(value) => {
              this.setState({
                disableButton: false
              });
              this.populateFieldPopulator('repaymentHolidays', 'String', String(value.value));
              this.populateFieldPopulator('repaymentHolidays_revised', 'String', String(value.value));
            }}
            data={[
              { value: '30', id: '30', label: '30 Days' },
              { value: 'not_required', id: 'not_required', label: 'Not Required' }
            ]}
            labelOne={howmanyDayRepaymentHoliday}
            labelTwo={""}
            className={true}
            name={`repaymentHolidays_revised`}
            showLabel={true}
            dataName={'id'}
            sizeCard={'sm-card'}
            centerAlignCard=''
          />}
        </div>
      }
      // if (["repaymentHoliday", "repaymentHolidays_revised"].includes(fieldType) && selectFields) return fields[fieldType]
      return fields[fieldType];
    }


    function layout(children) {

      return <>
        <Header title={isRejected ? 'Application Rejected' : languageString} phoneICon={true} />
        {children}
        {this.state.componentType !== 'loanAmtDetails' && <div className="hell nomineeFfooter">
          <Footer
            hideBack={true}
            hideButton={false}
            disableButton={disableButton}
            gotoNextPage={() => this.changeLocationPath(this.state.customerSelectionType, this.state.tenureReductionFlag)}
            gotoPreviousPage={() => { }}
            footerValue={10}
          />
        </div>}
      </>

    }


    const renderChildren = () => {

      const pathName = this.props.location.pathname
      const currentComponent = this.state.componentType
      if (pathName === '/loanSanctionDetails') return <div className="document_container isSliderTopTrue"><div>{hervikasEnhancement.call(this, { fieldType: currentComponent })}</div></div>
      return <>{(showFundInsuranceAmt || pathName.includes('/kinaraFundInsurance')) ? <div className="document_container isSliderTopTrue">{doYouWantFundInsurancePremium()}</div> :
        <>
          {isBdProductAvail(this.props.loan.existingValues) ? <></>/*  <LoanAmountCard
                limitAmt={limitAmt}
                disbursementAmt={disbursementAmt}
                deductionAmt={deductionAmt}
                tenure={tenure}
                interestRate={interestRate}
                data={invoiceData}
                acceptLoan={this.updateAcceptValueHandler}
                rejectLoan={this.rejectApplication}
                hervikasFlag={hervikasFlag}
              /> */ :
            <div className="document_container isSliderTopTrue">
              {this.state.componentType === 'loanAmtDetails' ? isRejected ? < KycSuccessAndFailure apiFailed={"Rejected"} /> :
                <div style={{ marginTop: "3%" }}>
                  {this.state.lapFlow && <ComboLoan callBackHandler={comboCallBackHandler} language={languageSelection} />}
                  {!this.state.lapFlow && !isBdProductAvail(this.props.loan.existingValues) && <ApprovedLoanCard onPathNameChange={this.changeLocationPath} isShowChangeLoan={(!loanAmountArr || loanAmountArr.length <= 1) && !kinaraFundDone} />}
                </div> : ''}


              <div className="sanctionContainer">
                {this.state.componentType !== 'loanAmtDetails' && (
                  <div className="loan">
                    <div className="loan_Details_inside">
                      <span className="sanction_text">{languageSelection["deduction"]}</span>

                      {!stlFlow && <>
                        <span className="sanction_second_text">{"Instalment Service" || languageSelection["SecurityEMI"]}</span>
                        <span className="sanction_text"> {SecurityEMI}</span>
                      </>
                      }

                      <span className="sanction_second_text">{'Instalment Service Amount' || languageSelection.secutryDep}</span>
                      <span className="sanction_text"> {`₹ ${SecurityEmiAmount}`}</span>

                      <span className="sanction_second_text">{languageSelection["ProcessingFees"]}</span>
                      <span className="sanction_text">{`₹ ${ProcessingFees}`}</span>

                      <span className="sanction_second_text">{languageSelection["GSTonProcessing"]}</span>
                      <span className="sanction_text"> {`₹ ${GSTonProcessing}`}</span>
                    </div>
                    <div className="loan_second_inside">
                      {!stlFlow && <><span className="sanction_second_text">{languageSelection["kotakLifeIns"]}:</span>
                        <span className="sanction_text"> {`₹ ${InsurancePremium}`}</span></>}
                      <span className="sanction_second_text"> {languageSelection["gstPremium"]} </span>
                      <span className="sanction_text">{" "}   {`₹ ${gstInsurancePremium}`} </span>
                      <span className="sanction_second_text"> {languageSelection["DocumentationCharges"]} </span>
                      <span className="sanction_text">{" "}   {`₹ ${DocumentationCharges}`} </span>
                      <span className="sanction_second_text">{languageSelection["GSTonDocumentationCharges"]}</span>
                      <span className="sanction_text"> {`₹ ${GSTonDocCharges}`}</span>
                      {isPropertyProductAvail(this.props.loan.existingValues) ? <>
                        <span className="sanction_second_text">{languageSelection["motdCharge"]}</span>
                        <span className="sanction_text"> {`₹ ${motd_chargesAmt}`}</span>
                        <span className="sanction_second_text">{languageSelection["valuationCharge"]}</span>
                        <span className="sanction_text"> {`₹ ${legalValuation}`}</span>
                        <span className="sanction_second_text">{languageSelection["valuationChargeWithGst"]}</span>
                        <span className="sanction_text"> {`₹ ${gstLegalValuation}`}</span>
                        {/* <span className="sanction_second_text">{languageSelection["sbiFireInsurance"]}</span>
                      <span className="sanction_text"> {`₹ ${fireInsuranceCharge}`}</span>
                      <span className="sanction_second_text">{languageSelection["fireInsuranceWithGst"]}</span>
                      <span className="sanction_text"> {`₹ ${fireInsuranceWithGst}`}</span> */}

                      </> : null}
                      <span className="sanction_second_text">{languageSelection['NetDisbursementAmount']}</span>
                      <span className="sanction_text"> {`₹ ${netDisburse}`}</span>
                      <span className="sanction_second_text">{languageSelection['totalDeduction']}</span>
                      <span className="sanction_text"> {`₹ ${total_deductions}`}</span>
                      <span className="sanction_second_text">{languageSelection['bpiAmount']}</span>
                      <span className="sanction_text"> {`₹ ${bpi}`}</span>
                    </div>
                  </div>
                )}

              </div>
            </div>}</>}
      </>
    }
    return (<>
      {layout.call(this, renderChildren())}
      {this.state.modalOpen && <ModalWindow closeModal={() => console.log("modal open")} spinner={<Spinner />}>
        {""}
      </ModalWindow>}
    </>);
  }
}

const mapStateToProps = (state) => {
  return {
    loan: state.loan,
    loginReg: state.loginReg,
    customerAppFormVal: getFormValues("customerApproval")(state),
  };
};
const mapDispatchToProps = (dispatch) => {
  return {
    selectLangDispatch: (language) => dispatch(selectLanguage(language)),
    selectCountDispatch: (cnt) => dispatch(coAppCountForAddrDec(cnt)),
    decodeToValue: (data) => dispatch(decodeToValue(data)),
    getAllExistingVariable: (data) => dispatch(getAllExistingVariable(data)),
    herVikas: (data) => dispatch(herVikas(data)),
    loanApprovalProcessVarUpdate: (data) => dispatch(loanApprovalProcessVarUpdate(data)),
    getTaskForIndexLoanApproval: (data) => dispatch(getTaskForIndexLoanApproval(data)),
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
    auditLogsDatadistpatch: (data) => dispatch(auditLogsData(data)),
    customEventLoggerUpdatedistpatch: (data) => dispatch(customEventLoggerUpdate(data)),
    globalCurrentStage: (data) => dispatch(globalCurrentStage(data)),
    finalAcceptanceData: (data) => dispatch(finalAcceptanceData(data)),
  };
};

let loanApprovalWraper = compose(withRouter, connect(mapStateToProps, mapDispatchToProps))(LoanApprovalIndex);
loanApprovalWraper = reduxForm({
  form: "customerApproval",
  destroyOnUnmount: false,
})(loanApprovalWraper);
export default loanApprovalWraper;

