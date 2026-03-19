import React, { useEffect, useState, lazy, Suspense } from "react";
import { FormSection, getFormValues, reduxForm } from "redux-form";
import { connect, useDispatch } from "react-redux";
import {
  businessTypes,
  onlineLeadsEligibility,
  preScreeningEligibility,
  pushDataDW,
  transferFiletoContactCenter,
} from "../../constant/Api";
import { serviceApi } from "../../baseUrl/baseUrl";
import "./indexEligibilityCheck.css";
import { useHistory, useRouteMatch, useLocation, Switch, Route, Redirect } from "react-router-dom";
import {
  containerStatus,
  eligibilityCheckStatus,
  eligibilityProcessVarUpdate,
  existingCustomerEligibleFailue,
  existingCustomerValues,
  foreCloserDetailsOtherInfo,
  highmarkBasicResp as higharmRespActionCreator,
  specialBusinessCase,
  taskStatusStep, propertyCount as propertyCountAction, mdmMapping,
} from "../../store/actions/EligibilityCheck";
import {
  getSpokeValues,

  sectionpopulatore,
  allProcessVarUpdateHandler,
  customeEventLoggerUpdateVarList,

  findMultiForeClosureData,
  highmarkBasicHandler,
  propertyEligibilityCheck,
  formSubmitTastCompletionReq,
  leadEligibility,
  getPreScreeningCheckReq,
  verifyExistCus,
  handleExistCustRespData,
  leadFirstHit,
  getApiErrorResponse,
  getBusinessSectors,
  // singleVarhandler,
} from "./PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import { useEligibilityCheck, useEligibilityCheckSectionString, useExistingCustomer } from "../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { duplicateValuesCheck } from "../../store/actions/mainApplicantActionCreator";
import { emailTypeMapping, existingCustomerFieldNames } from "../../mapingValue/mapingValue";
import { CustomEventLogger } from "../../CustomEventLogger/CustomEventLogger";
import { message } from "antd";
import { getFieldValues, processVariableUpdate } from "../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
import { addMobileCssStyles, addMobileViewCssClass, adjustEventLogging, googleAnalyticsEventTracking } from "../../chatBot";
// import { individualKycCheck, UrnNumberGetting } from "../../customeHooks/lastAccessScreen/dedupeCheck";
import { customeGet, rejectApplicationProcVar, updateStageTimeStamp } from "../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import LoanType from "./LoanType";
import OwnernamePanNumber from "./OwnernamePanNumber";
import LapCardComponent from "./LapCardComponent";
// import CountIncreaseBtn from "./CountIncreaseBtn";
// import DashedInputValue from "./DashedInputValue";
import KycSuccessAndFailure from "../BusinessDetails/kycSuccessAndFailure/kycSuccessAndFailure";
import WhatisYourTypeOfMachine, { quotationSelectNoCard } from "./assetPurchaseFields";
// import { MachineText as machineTextValue } from "../../assets/languageStrings/MachineDetails/Machine";
import { globalCurrentStage, starTaskData, webLastAccessedScreen } from "../../store/actions/loginRegister";
import { debounceMethod, formatDateValue } from "../Helper/helperMethod";
import DynamicFields, { EligibilityCheckFields } from "./preEligibilitycheck";
import { IsJsonString } from "../../store/actions/loanApprovalActionCreator";
import { retrieveItem } from "../IncomeVerification/Helper/helper";
import { NumberOfTenants } from "../IncomeVerification/Helper/commonField";
import { getEntityId } from "../BillDiscounting/commonMethod";
import { setCustomHeader } from "../../baseUrl/setHeader";
function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

//lazy loading compoent 
const EligibilityStatus = lazy(() => import("./EligibilityCompleteFailure/EligibilityStatus/EligibilityStatus"));
const TaskCompletionSteps = lazy(() => import(".././Helper/TaskCompletionSteps/TaskCompletionSteps"));
const ModalWindow = lazy(() => import("../../Modal/Moda"));
const Spinner = lazy(() => import("../Helper/spinner/Spinner"));
const Button = lazy(() => import("../Helper/Button/Button"));
const SliderStatus = lazy(() => import("../Helper/statusBar/Slider"));
const Welcome = lazy(() => import("./welcome/Welcome"));
const Header = lazy(() => import("../Helper/header/Header"));
const BusinessType = lazy(() => import("./BusinessType/BusinessType"));
const HowOldYourBusiness = lazy(() => import("./howOldYourBusiness/HowOldYourBusiness"));
const MonthyTurnOver = lazy(() => import("./AverageMonthlyTurnOver/MonthyTurnOver"));
const RequiredLoadAmound = lazy(() => import("./RequiredLoanAmound/RequiredLoadAmound"));
// const PreferedMonthlyEmi = lazy(() => import("./PreferedMonthlyEmi/PreferedMonthlyEmi"));
// const MainBusinessSector = lazy(() => import("./MainBusinessSector/MainBusinessSector"));
// const SpecificBusinessSector = lazy(() => import("./SpecificBusinessSector/SpecificBusinessSector"));
// const PurposeOfYourLoan = lazy(() => import("./PurposeOfYourLoan/PurposeOfYourLoan"));
const BackButton = lazy(() => import("../Helper/BackButton/BackButton"));
const WelcomeExistingCustomer = lazy(() => import("./ExistingCustomerFlow/WelcomeExistingCustomer"));
const ForeCloseDetails = lazy(() => import("./ExistingCustomerFlow/ForeCloseDetails"));
const KycVerification = lazy(() => import("../coApplicant/KycVerification/KycVerification"));
const VerifyBusinessDetails = lazy(() => import("./ExistingCustomerFlow/verifyBusinessDetails"));


interface Props {
  containerState: any;
  eligibilitCheckData: any;
  eligibilityCheckState: any;
  taskStepCompleteStatus: any;
  formValue: any;
  reset: any;
  specialCaseHandler: any;
  duplicateValActionCreator: any;
  existingCustomerValueActionCreator: any;
  change: any;
  initialize: any;
}
const EligibilityCheck = (props: Props) => {
  const [ModalOpen, setModalOpen] = useState(false);

  //use dispatch

  const dispatch = useDispatch();

  //loading button
  const { assetPurchase, preEligibility: { preScreening } } = useEligibilityCheckSectionString();

  const [loadingBtn, setloadingBtn] = useState(false);
  const [modalChildren, setModalChildren] = useState(false);



  const isMobileDevice = (typeof window.orientation !== "undefined") || (navigator.userAgent.indexOf('IEMobile') !== -1);
  addMobileViewCssClass(isMobileDevice)
  addMobileCssStyles(isMobileDevice);
  const { lapFlow: { numberOfTenants }, foreCloseDetail: { verifyBusinessDetails, foreClouserDetails, gettingDetails } } = useExistingCustomer();

  //page translate strings
  const {
    nextBtn,
    welcomeTitle,
    eligibilityCheckTitle,
    eligibileCompleteTitle,
    eligibilityFail
  } = useEligibilityCheck();

  const {
    eligibilitCheckData: {
      form,
      loginReg,
      eligibilityContainer: {
        taskCompletionStep,
        applicationId,
        existingCustomerValue,
        processVariableUpdateList,
        highmarkBasicResp, propertyCount, foreCloserDetails

      },
      // mainApplicant
    },
    containerState: { eligibilityStatus, statusRng },
    eligibilityCheckState,
    taskStepCompleteStatus,
    // formValue,
    duplicateValActionCreator,
    existingCustomerValueActionCreator,
    initialize,
  } = props;
  const discontinueCustData = loginReg.discondinueCustomerData;

  //get instance id

  let {
    instanceID,
    mobileNumber, selectLanguage,
    data, customeEventData, pathNames: currentPathArray, webLast_accessed_screen
  } = loginReg;
  const appInstanceIdData = data

  const formValues = customeGet(form, 'eligibilityCheck.values.eligibilityCheck', {})

  //status slider
  const history = useHistory();
  let { path, url } = useRouteMatch();
  const location = useLocation();
  const { pathname } = location;

  //status bar value
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  let hideBackButton, centerAlign, tempHide, tempCenter;

  const eligibleStatusPath = `${path}/eligibilityCheckStatus`;
  const eligibleStatusFailPath = `${path}/eligibility-fail`;
  const foreClosurePath = `${path}/ForeCloseDetails`;
  const welcomeExistCustPath = `${path}/welcomeExistingCustomer`;
  const taskCompletePath = `${path}/taskCompletionSteps`;
  const businesDetailspath = `${path}/VerifyBusinessDetails`;
  const typeValInfoStr = { type: "String", valueInfo: {} }
  const typeValInfoBool = { type: "Boolean", valueInfo: {} }
  const typeValInfoJson = { type: "Json", valueInfo: {} }
  const getCustType = customeGet(processVariableUpdateList, `Applicant_dedupePhoneNo_Resp.value.body.existing_customer`, null);
  const findUserType = getCustType === 'false' ? 'New' : "Existing";
  const isNewCustomerFlow = customeGet(form, 'eligibilityCheck.values.eligibilityCheck.customerFlowType.value', 'null').toLowerCase() === 'existing' ? false : true;
  useEffect(() => {
    if (!form.eligibilityCheck) initialize({ eligibilityCheck: {} });

    if (processVariableUpdateList && form.eligibilityCheck && form.eligibilityCheck.values && pathname === welcomeExistCustPath) {
      Object.keys(processVariableUpdateList).map((value) => {
        const values = { [value]: { ...processVariableUpdateList[value] } }
        return sectionpopulatore("eligibilityCheck", { ...values }, props);

      })
    }

    if (existingCustomerValue && existingCustomerValue.businessEntity) {
      Object.keys(existingCustomerValue.businessEntity).map((value: any, inde: any) => {
        if (existingCustomerFieldNames[value] && existingCustomerValue.businessEntity[value]) {
          const procVal = existingCustomerValue.businessEntity[value].toString().trim()
          dispatch(eligibilityProcessVarUpdate([existingCustomerFieldNames[value]], procVal, "String"));

          let eligibilityUpdatedVal = {
            [existingCustomerFieldNames[value]]: {
              value: existingCustomerValue.businessEntity[value],
              type: "string",
              valueInfo: { existingCustoVal: true },
            },
          };
          return sectionpopulatore("eligibilityCheck", eligibilityUpdatedVal, props);

        } else {
          let isValidName = ["businessType", "sector", "subsector"].some((v: any) => v.includes(value));

          if (isValidName && existingCustomerValue.businessEntity[value]) {
            const getCodeVal = value === 'subsector' ? 'subSectorCode' : `${value}Code`;
            let eligibilityCheckExistingVal = {
              [value]: {
                value: existingCustomerValue.businessEntity[getCodeVal],
                type: "string",
                valueInfo: { existingCustoVal: false },
              },
            };
            dispatch(eligibilityProcessVarUpdate([value], existingCustomerValue.businessEntity[getCodeVal], "String"));
            duplicateValActionCreator(mobileNumber.value.toString(), "mobileNumber");

            return sectionpopulatore("eligibilityCheck", eligibilityCheckExistingVal, props);
          }
        }
        return "";
      });


    }

    if (discontinueCustData.hasOwnProperty('StartprocessGeolocation') && pathname.endsWith('/customerCategory')) sectionpopulatore("eligibilityCheck", discontinueCustData, props)



    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [existingCustomerValue]);
  const commonPaths = [`${path}/property_pincode`, eligibleStatusFailPath, eligibleStatusPath, `/eligibilityCheck/`, `/eligibilityCheck`, `${path}/applicationRejectedByPropertyValuation`, `${path}/applicationRejected`, foreClosurePath];

  const existingBack = pathname === welcomeExistCustPath && !currentPathArray.includes("/ExistingAcknowledgement");
  if (commonPaths.includes(pathname) || existingBack) {
    hideBackButton = "hideButton";
    centerAlign = "centerAlign_nextBtn";
  }

  const eligibilityLastPage = [eligibleStatusFailPath, eligibleStatusPath]
  useEffect(() => {
    //write iife function 
    (async function () {
      if (eligibilityLastPage.includes(pathname) && processVariableUpdateList.hasOwnProperty('highmarkBasicInitiateResponse')) delete processVariableUpdateList.startedBy
      if (!eligibilityLastPage.includes(pathname)) await allProcessVarUpdateHandler(instanceID, processVariableUpdateList);
      await serviceApi.post(pushDataDW, processVariableUpdateList);
      CustomEventLogger("adjustEventData", loginReg?.adjustEventLogs, data);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])


  // vintage next button 
  function vintageNxtBtn() {

    let { eligibilityCheck: { howOldYourBusiness }, } = form.eligibilityCheck.values,
      { Month, Year } = howOldYourBusiness.value,
      MonthConvertNum = isNaN(Month) ? 0 : parseInt(Month),
      YearConvertNum = isNaN(Year) ? 0 : parseInt(Year),
      vintageConvert = YearConvertNum * 12 + MonthConvertNum;


    ['customerMobileNoType', 'customerType'].map((value) => dispatch(eligibilityProcessVarUpdate(value, findUserType, "String")))
    if (!customeGet(processVariableUpdateList, 'customer_productType.value', null)) dispatch(eligibilityProcessVarUpdate('customer_productType', 'ltl', 'String'));
    if (formValues.emailAddress && formValues.emailAddress["value"]) {

      // eslint-disable-next-line no-useless-escape
      let isValidEmailAddress = /\@(?!(me|mac|icloud|gmail|googlemail|hotmail|live|msn|outlook|yahoo|ymail|aol)\.)/.test(formValues.emailAddress["value"]);
      dispatch(eligibilityProcessVarUpdate("emailType", isValidEmailAddress ? "EMT02" : 'EMT01', "String"));
      duplicateValActionCreator(formValues.emailAddress["value"].trim(), "emailAddress");
    }
    // let vintageResp = await vintagePutRequest(howOldYourBusiness, instanceID);
    dispatch(eligibilityProcessVarUpdate("vintage", `${vintageConvert}`, "String"));
  }
  // const customerProductCategory = customeGet(form, 'eligibilityCheck.values.eligibilityCheck.customer_productCategory.valueInfo.value', null) === 'nonEmiBased' ? true : false;





  async function updateSpokeHubData(status: any, formData: Record<string, any>) {
    if (status === 'Api failed' || status === undefined) { setModalOpen(false); return ''; }
    eligibilityCheckState(status);
    const empVerifyResp = getFieldValues(formData, 'emp_verify_resp', 'JSONString')
    let existingData = empVerifyResp && {
      employeeVerifyRespVal: empVerifyResp,
      spokeValue: {
        // employeeSpoke: getFieldValues(formData, 'employeeSpoke'),
        // spokeName: getFieldValues(formData, 'agent_spoke_Name'),
        hubId: getFieldValues(formData, 'agent_hub_Id'),
        spokeId: getFieldValues(formData, 'agent_spoke_Id'),
        employeeHub: getFieldValues(formData, 'employeeHub'),
        hubName: getFieldValues(formData, 'agent_hub_Name'),
      }
    }
    let { spokeValue, employeeVerifyRespVal }: any = existingData || await getSpokeValues(formValues.pincode.value, instanceID);
    if (status === false) { pushEligibilityStatusPage(false); setModalOpen(false); return ''; }
    if (status === true) {
      await sendSMSHandler();

      const respData = isNewCustomerFlow ? await fileTransferToContactCenter() : { status: false, message: '' };
      const isNotAssign = !respData.status || respData.message !== "File transferred to group successfully";
      const currentStgUpdate = respData.status && respData.message === "File transferred to group successfully" ? "Call Center Screening" : "Applicant Screening Inputs";
      const { id } = appInstanceIdData;
      setCustomHeader([{ key: 'assignee', value: '' }, { key: 'taskid', value: id }]);
      appInstanceIdData.assignee = ''
      dispatch(starTaskData(appInstanceIdData));
      const eligibleSuccess = {
        ...processVariableUpdateList,
        'currentStage': { value: currentStgUpdate, type: 'String', valueInfo: {} },
        stageTimestamp: {
          type: "json",
          value: JSON.stringify({ [currentStgUpdate]: formatDateValue(new Date()) }),
          valueInfo: {}
        },
        ...eligibilitySuccessVarList(),
        'onlineLeadTransfer': { type: "boolean", value: isNotAssign ? false : true, valueInfo: {} },
        ...(formData.hasOwnProperty('Applicant_firstHitResp') && {
          Applicant_firstHitResp: formData.Applicant_firstHitResp,
          Applicant_custEntityId: formData.Applicant_custEntityId
        })
      }
      if (isNotAssign && isNewCustomerFlow) {
        // variableEventLoggerUpdate(eligibleSuccess,true)
        message.info('Unable to transfer the file please try again. '); setModalOpen(false); return;

      }
      await allProcessVarUpdateHandler(instanceID, eligibleSuccess);

      dispatch(eligibilityProcessVarUpdate("currentStage", currentStgUpdate));
      dispatch(eligibilityProcessVarUpdate("stageTimestamp", updateStageTimeStamp(processVariableUpdateList, currentStgUpdate)));
      dispatch(globalCurrentStage(currentStgUpdate));
      if (!spokeValue || !employeeVerifyRespVal) { pushEligibilityStatusPage(true); setModalOpen(false); return; }
      regionNameUpdate(employeeVerifyRespVal);
    }
    dispatch(eligibilityProcessVarUpdate("emp_verify_resp", { type: 'String', valueInfo: {}, value: JSON.stringify(employeeVerifyRespVal) }));
    if (spokeValue && typeof spokeValue !== 'string') {
      if (existingCustomerValue && existingCustomerValue !== "") {
        let {
          hubId,
          hubName,
          // spokeId,
          // spokeName,
          success } = spokeValue;

        spokeNameHubNameHandler(hubId, hubName, '', '', success);
      }

      spokeCall(spokeValue, status);
    } else { spokeCall(true, status); setModalOpen(false); return ''; };

  }
  const customerFlowType = customeGet(form, 'eligibilityCheck.values.eligibilityCheck.customerFlowType.value', '');
  console.log(customerFlowType, 'customerFlowType')


  async function businessNameOwnerName() {
    if (isNewCustomerFlow) adjustEventLogging({ dispatch, eventName: 'next_business_info', eventType: 'Click' })
    setModalOpen(true)
    let { spokeValue, employeeVerifyRespVal }: any = await getSpokeValues(formValues.pincode.value, instanceID);
    if (spokeValue && typeof spokeValue !== 'string' && !existingCustomerValue && employeeVerifyRespVal) {
      regionNameUpdate(employeeVerifyRespVal);
      let { hub_id, hubname, /* spoke_id, spoke_name */ } = spokeValue;
      spokeNameHubNameHandler(hub_id, hubname, '', '', 'noNeedToUpdate');
      dispatch(eligibilityProcessVarUpdate("emp_verify_resp", { type: 'String', valueInfo: {}, value: JSON.stringify(employeeVerifyRespVal) }));

    }
    setModalOpen(false)
    if (isNewCustomerFlow) adjustEventLogging({ dispatch, eventName: 'turnover_screen', eventType: 'Screen view' })
  }

  //next  btn 
  const formValue = customeGet(form, 'eligibilityCheck.values.eligibilityCheck', null);


  async function firsthitApiReject({ processVariable, processVariableUpdateList }: any) {
    console.log(processVariable)
    dispatch(eligibilityProcessVarUpdate('', processVariable, ''))
    const allVarList = { ...processVariableUpdateList, ...processVariable };
    const variableUpdate = await allProcessVarUpdateHandler(instanceID, allVarList);
    const submitForm = variableUpdate ? await formSubmitTastCompletionReq(appInstanceIdData?.id, 'type', processVariableUpdateList?.eligibile_BusinessName?.value, 'eligibile_BusinessName', allVarList) : false;
    if (!submitForm) { message.error('Sorry... Due to some technical issues we could not complete the form. Please try again after sometime.'); return; }
    if (variableUpdate && submitForm) history.push(`${path}/eligibility-fail`);
  }

  async function checkEligibilityStatus() {
    return true
    // const varStatus = await singleVarhandler(instanceID, 'eligibility_Status');
    // if (varStatus && varStatus.value && ['true','false'].includes(varStatus.value?.toLowerCase())) {
    //   history.push('/application-processing');
    //   return null;
    // }
    // return true;
  }

  const navigateNextComponent = async ({ dataParams }: { dataParams?: any }) => {
    const { push } = history;
    switch (pathname) {
      case `${url}/reasonForLoan`:
        if (!await checkEligibilityStatus()) return null;
        if (isNewCustomerFlow) {

          adjustEventLogging({ dispatch, eventName: 'next_businessreason', eventType: 'Click' })
          adjustEventLogging({ dispatch, eventName: 'pancardinfo_screen', eventType: 'Screen view' })
        }

        if (customerFlowType === 'Existing') push(`${path}/existingNamePincode`)
        else push(`${url}/applicantName`)
        break;
      case `${path}/existingNamePincode`:

        await businessNameOwnerName(); push(`${path}/turnOver`);

        break;
      case `${url}/applicantName`:
        if (await checkEligibilityStatus() === null) return null;
        if (isNewCustomerFlow) {
          adjustEventLogging({ dispatch, eventName: 'business_info_screen', eventType: 'Screen view' })
          adjustEventLogging({ dispatch, eventName: 'next_pancardinfo', eventType: 'Click' })

        }
        const custName = getFieldValues(processVariableUpdateList, 'businessOwnerName')
        dispatch(eligibilityProcessVarUpdate('', { customerName: { value: custName, type: "string" } }, ''));

        push(`${url}/businessName`)
        break
      case `${url}/turnOver`:
        const avgMonthlyTurnover = getFieldValues(processVariableUpdateList, 'avgMonthlyTurnover')
        dispatch(eligibilityProcessVarUpdate('', { monthlyTurnOver: { value: avgMonthlyTurnover, type: "string" } }, ''));
        if (await checkEligibilityStatus() === null) return null;
        if (isNewCustomerFlow) {
          adjustEventLogging({ dispatch, eventName: 'next_turnover', eventType: 'Click' })
          adjustEventLogging({ dispatch, eventName: 'loanamount_screen', eventType: 'Screen view' })

        }
        push(`${url}/requiredLoanAmount`)
        break

      case `${url}/businessName`:
        const busName = getFieldValues(processVariableUpdateList, 'eligibile_BusinessName')
        const pincodeVal = getFieldValues(processVariableUpdateList, 'pincode')
        dispatch(eligibilityProcessVarUpdate('', { businessName: { value: busName, type: "string" }, businessPincode: { value: pincodeVal, type: 'string' } }, ''));
        if (await checkEligibilityStatus() === null) return null;

        await businessNameOwnerName()
        push(`${url}/turnOver`)
        break;
      case `${url}/requiredLoanAmount`: {
        if (await checkEligibilityStatus() === null) return null;
        if (isNewCustomerFlow) adjustEventLogging({ dispatch, eventName: 'next_loanamount', eventType: 'Click' })
        setModalOpen(true)
        const leadFirsthitRecalled = customeGet(processVariableUpdateList, 'leadFirsthitRecalled.value', null)
        let formData = { ...discontinueCustData, ...formValues, ...processVariableUpdateList }
        let app_leadId = getFieldValues(formData, 'Applicant_firstHitResp', 'JSONString', 'leadId')
        if (isNewCustomerFlow && !leadFirsthitRecalled) {
          try {

            // let panNumber = formValues.panCardNumber?.value;
            // const mobileNumber = String(customeGet(processVariableUpdateList, 'mobileNumber.value', '0'))
            // const locationVal = getFieldValues(formData, 'StartprocessGeolocation', 'JSONString');
            // let application_Id = getFieldValues(formData, `application_Id`);


            let firstHit_resp: any = await leadFirstHit({ formValues: formData, custType: "Applicant", entity: "Individual" });

            const existCustomer = customeGet(firstHit_resp, 'data.customerStatus', '') === 'Existing';

            if (!firstHit_resp || !firstHit_resp.status) {
              let errorObj: any = getApiErrorResponse(firstHit_resp);
              if (errorObj.flag === 'reject') {
                let processVariables: any = {};
                processVariables["Rejected"] = { type: "String", value: "true" }
                processVariables["RejectStage"] = { type: "String", value: "Eligibility Check" }
                processVariables["RejectStageReporting"] = { type: "String", value: "Eligibility Check" }
                processVariables["RejectedDate"] = { type: "String", value: new Date() }
                processVariables["ApplicationStatus"] = { type: "String", value: "Rejected" }
                processVariables["ApplicationRejectedBy"] = { type: "String", value: "Auto" }
                processVariables['RejectReasonObject'] = { type: 'String', value: JSON.stringify({ 'report_error_message': errorObj.errorMessage, 'report_error_obj': firstHit_resp, 'error_response_code': errorObj.code }) }
                dispatch(existingCustomerEligibleFailue(errorObj.errorUiMsg));
                await firsthitApiReject({ processVariable: processVariables, processVariableUpdateList })
                setModalOpen(false);
                return;
                // updateSpokeHubData(false)

              }
              if (errorObj.code) { throw new Error('User Application Already in Progress.') }
              throw new Error(errorObj.errorUiMsg ? errorObj.errorUiMsg : "Lead creation api failed. Please try again later.");


            }
            dispatch(eligibilityProcessVarUpdate('leadFirsthitRecalled', true, 'boolean'));
            sectionpopulatore('eligibilityCheck', { leadFirsthitRecalled: { type: 'boolean', value: true } }, props);
            let firstHitData = {
              Applicant_custEntityId: { type: 'String', value: getEntityId(firstHit_resp, 'Applicant'), valueInfo: {} },
              Applicant_firstHitResp: { type: 'Json', value: JSON.stringify(firstHit_resp.data), valueInfo: {} }
            }
            dispatch(eligibilityProcessVarUpdate('', firstHitData, ''))
            formData = { ...formData, ...firstHitData }

            if (existCustomer) {
              sectionpopulatore('eligibilityCheck', { customerType: { type: "String", value: 'Existing' } }, props);
              // history.push("/eligibilityCheck/welcomeExistingCustomer");
              history.push('/application-processing')
              setModalOpen(false)
              return;
            }
          } catch (e) {
            setModalOpen(false)
            message.error(e.message ? e.message : e)
            return;
          }
        }
        if (!app_leadId) { setModalOpen(false); return message.info('Please try again after sometime..') }
        // let { data: prescreening_resp } = await kinara_leadInfoChk(prescreeningReq, 'prescreening');
        let processVariables: any = {};
        try {
          const eligiblity_resp = await leadEligibility({ formData })
          processVariables['customer_productLimitType'] = { value: 'new_limit', type: "string", valueInfo: {} }
          if (!eligiblity_resp || !eligiblity_resp.status) {
            let errorObj: any = getApiErrorResponse(eligiblity_resp);
            if (errorObj.flag === 'reject') {
              processVariables["Rejected"] = { type: "String", value: "true" }
              processVariables["RejectStage"] = { type: "String", value: "Eligibility Check" }
              processVariables["RejectStageReporting"] = { type: "String", value: "Eligibility Check" }
              processVariables["RejectedDate"] = { type: "String", value: new Date() }
              processVariables["ApplicationStatus"] = { type: "String", value: "Rejected" }
              processVariables["ApplicationRejectedBy"] = { type: "String", value: "Auto" }
              processVariables['RejectReasonObject'] = { type: 'String', value: JSON.stringify({ 'report_error_message': errorObj.errorMessage, 'report_error_obj': eligiblity_resp, 'error_response_code': errorObj.code }) }
              dispatch(eligibilityProcessVarUpdate('', processVariables, ''))
              if (customeGet(eligiblity_resp, 'data.customerStatus', '') === 'Existing') dispatch(existingCustomerEligibleFailue(errorObj.errorMessage));
              setModalOpen(false);
              return pushEligibilityStatusPage(false)
              // updateSpokeHubData(false)

            }
            throw new Error(errorObj.errorMessage)
          }
          if (customeGet(eligiblity_resp, 'data.customerStatus', '') === 'Existing') {


            const existingVariables = await handleExistCustRespData({ eligiblityResp: eligiblity_resp.data });

            dispatch(eligibilityProcessVarUpdate('ExistingCust_full_data', existingVariables.variables.existCust_PresentInfo.value, 'Json'))

            // ExistingCust_foreLoan_Info
            // existCust_PresentInfo
            const forLoanInfo = customeGet(existingVariables, 'variables.ExistingCust_foreLoan_Info.value', '');
            const custInfo = customeGet(existingVariables, 'variables.existCust_PresentInfo.value', '');
            if (forLoanInfo) await dispatch(foreCloserDetailsOtherInfo(JSON.parse(existingVariables.variables.ExistingCust_foreLoan_Info.value)))
            if (custInfo) existingCustomerValueActionCreator(JSON.parse(existingVariables.variables.existCust_PresentInfo.value))

            processVariables = { ...processVariables, ...existingVariables.variables }
          }
          message.success('Customer eligiblity check successfully verified.');
          processVariables['Applicant_eligiblityCheckResp'] = { type: "Json", value: JSON.stringify(eligiblity_resp.data) }
          processVariables['customerEligible'] = { type: 'Boolean', value: true }
          processVariables['eligibility_Status'] = { type: 'string', value: "TRUE" }

          dispatch(eligibilityProcessVarUpdate('', processVariables, ''));
          await updateSpokeHubData(true, formData)
          // push(`${url}/preScreeningloanType`)

        } catch (error) {

          processVariables['eligibility_Status'] = { type: 'string', value: "FALSE" }
          processVariables['customerEligible'] = { type: 'Boolean', value: false }
          dispatch(eligibilityProcessVarUpdate('', processVariables, ''))
          message.error(error && error.message ? error.message : error);
          // this.setState({ goNoGoLoading: false, showAssignPopup: false })
          setModalOpen(false)

        }
      }
        break
      case `${url}/preScreeningloanType`:
        if (customeGet(form, 'eligibilityCheck.values.eligibilityCheck.customer_productType.value', null) === 'lap') dispatch(propertyCountAction(1));
        if (existingCustomerValue.businessEntity) { setModalOpen(true); push(`${url}/VerifyBusinessDetails`) }
        else push(`${url}/businessType`)
        break;
      case `${url}/businessType`:
        const businessTypeVal = customeGet(formValue, 'businessType.value', null);
        const resp = await getBusinessSectors({ dataType: 'getBusinessType', formValue });

        const getlabel = resp.find((item: any) => item.value === businessTypeVal)?.label;
        dispatch(eligibilityProcessVarUpdate('businessTypeValue', getlabel, 'string'))
        dispatch(mdmMapping({ businessType: { value: getlabel, code: businessTypeVal } }))

        push(`${url}/sector`)
        break;
      case `${url}/sector`:
        const sectorVal = customeGet(formValue, 'sector.value', null);
        const sectoreResp = await getBusinessSectors({ dataType: 'getSector', formValue });

        const sectorLabel = sectoreResp.find((item: any) => item.value === sectorVal)?.label;
        dispatch(eligibilityProcessVarUpdate('sectorValue', sectorLabel, 'string'))
        dispatch(mdmMapping({ sector: { value: sectorLabel, code: sectorVal } }))


        push(`${url}/subSector`)
        break;
      case `${url}/subSector`:
        const subsectorVal = customeGet(formValue, 'subsector.value', null);
        const subsectoreResp = await getBusinessSectors({ dataType: 'getSubSector', formValue });

        const subsectorLabel = subsectoreResp.find((item: any) => item.value === subsectorVal)?.label;
        dispatch(eligibilityProcessVarUpdate('subsectorValue', subsectorLabel, 'string'))
        dispatch(mdmMapping({ subsector: { value: subsectorLabel, code: subsectorVal } }))
        push(`${url}/businessStructure`)
        // push(`${url}/vintage`)
        break;
      case `${url}/vintage`:
        push(`${url}/annualTurnOver`)
        break;
      case `${url}/annualTurnOver`:
        push(`${url}/preferredEmi`)
        break;
      case `${url}/preferredEmi`:
        push(`${url}/loanPurpose`)
        break;
      case `${url}/loanPurpose`:
        const loanPurposeVal = customeGet(formValue, 'loanPurpose.value', null);

        const loanPurposeArr: any = retrieveItem('a8loanPurpose');
        const loanPurposeLabel = loanPurposeArr.find((item: any) => item.value === loanPurposeVal)?.label;
        dispatch(eligibilityProcessVarUpdate('loanPurposeValue', loanPurposeLabel, 'string'))
        dispatch(mdmMapping({ loanPurpose: { value: loanPurposeLabel, code: loanPurposeVal } }))

        push(`${url}/emailAddress`)
        break;
      case `${url}/emailAddress`:

        {

          // const loanPurpose = customeGet(form, 'eligibilityCheck.values.eligibilityCheck.loanPurpose.value', '');
          const emailType = getFieldValues(formValue, 'emailType');
          // emailType
          const emailTypeLabel = emailTypeMapping.find(v => v.id === emailType)?.label;
          dispatch(eligibilityProcessVarUpdate("emailTypeValue", emailTypeLabel, "String"));
          dispatch(mdmMapping({ emailType: { value: emailTypeLabel, code: emailType } }))
          dispatch(eligibilityProcessVarUpdate("loanType", "IA14", "String"));
          const prodType = customeGet(processVariableUpdateList, 'customer_productType.value', null)
          // if (loanPurpose.value === "LP011" && prodType !== 'stl' && ((existingCustomerValue && prodType === 'apl') || (!existingCustomerValue))) {
          if (prodType === 'apl') {
            dispatch(eligibilityProcessVarUpdate('customer_productType', 'apl', 'String'));

            history.push(`${path}/machineTypeQuotation`)

          } else loanPurposeElseCase();
        }


        // // const loanPurpose = customeGet(form, 'eligibilityCheck.values.eligibilityCheck.loanPurpose.value', '');
        // const emailType = getFieldValues(formValue, 'emailType');
        // // emailType
        // const emailTypeLabel = emailTypeMapping.find(v => v.id === emailType)?.label;
        // dispatch(eligibilityProcessVarUpdate("emailTypeValue", emailTypeLabel, "String"));
        // dispatch(mdmMapping({ emailType: { value: emailTypeLabel, code: emailType } }))
        // dispatch(eligibilityProcessVarUpdate("loanType", "IA14", "String"));
        // history.push(`${url}/isFemalePrimaryApp`)
        break;
      case `${url}/isFemalePrimaryApp`:
        {
          const isFemaleApp = getFieldValues(formValue, 'isFemalePrimaryApp')
          const vintage = getFieldValues(formValue, 'vintage');
          const isAplProdType = getFieldValues(processVariableUpdateList, 'customer_productType').toLowerCase() === 'apl';

          const enableSource = isFemaleApp.toLowerCase() === 'yes' && Number(vintage) >= 12 && isAplProdType
          if (isAplProdType) {
            dispatch(eligibilityProcessVarUpdate("", {
              product_sourceCategory: { value: enableSource ? 'field' : '', type: "string", valueInfo: {} },
              customer_productType: { value: 'apl', type: "string", valueInfo: {} },
            }, ""));
            return history.push(`${url}/memorandomDetails`)
          }
          loanPurposeElseCase();
        }
        break;
      case `${url}/memorandomDetails`:
        history.push(`${path}/machineTypeQuotation`)

        break;
      case `${path}/customerCategory`:
        if (existingCustomerValue.businessEntity) {
          const {
            businessName = "", businessTypeCode = "", pincodeofBusiness = "", sectorCode = "", subSectorCode = "", email = "",
          } = existingCustomerValue.businessEntity;
          const business_nameVal = businessName || "";
          sectionpopulatore('eligibilityCheck', {
            eligibile_BusinessName: { value: business_nameVal, type: "string", valueInfo: {} },
            businessType: { value: businessTypeCode, type: "string", valueInfo: {} },
            sector: { value: sectorCode, type: "string", valueInfo: {} },
            subsector: { value: subSectorCode, type: "string", valueInfo: {} },
            pincode: { value: pincodeofBusiness, type: "string", valueInfo: {} },
            emailAddress: { value: email, type: "string", valueInfo: {} },
            currentStage: { value: 'Pre-Screening Check', type: "string" }
          }, props)
          const variableDoc = {
            currentStage: { value: 'Pre-Screening Check', type: "string" },
            stageTimestamp: { value: updateStageTimeStamp(processVariableUpdateList, "Pre-Screening Check"), type: "string" },
          }
          dispatch(eligibilityProcessVarUpdate('', variableDoc, ''))
        }
        push(`${path}/preScreeningloanType`)
        break;
      case '/eligibilityCheck/requiredLoanForRejectCase':
        const loanAmtvalue = formValues.loanAmount.value;
        dispatch(eligibilityProcessVarUpdate('loanAmount', loanAmtvalue, "String"));
        const variableUpdate = await allProcessVarUpdateHandler(instanceID, { ...processVariableUpdateList, 'loanAmount': { value: loanAmtvalue, type: 'String', valueInfo: {} } });
        const submitForm = variableUpdate ? await formSubmitTastCompletionReq(appInstanceIdData?.id, 'type', processVariableUpdateList.eligibile_BusinessName.value, 'eligibile_BusinessName') : false;
        if (!submitForm) { message.error('Sorry... Due to some technical issues we could not complete the form. Please try again after sometime.'); return; }
        if (variableUpdate && submitForm) history.push(`/endingPage`);
        break
      case "/eligibilityCheck":
      case '/eligibilityCheck/lanPincodeEmail':
        let { eligibilityCheck: { eligibile_BusinessName, emailAddress, pincode }, } = form.eligibilityCheck.values;
        setloadingBtn(true);
        setModalOpen(true);
        processVariableUpdate(instanceID, 'currentStage', "Eligibility Check");
        dispatch(globalCurrentStage('Eligibility Check'));
        dispatch(eligibilityProcessVarUpdate("eligibile_BusinessName", eligibile_BusinessName));
        dispatch(eligibilityProcessVarUpdate("customer_productValidated", true, 'Boolean'));
        dispatch(eligibilityProcessVarUpdate("pincode", pincode.value, "String"));
        if (selectLanguage) {
          dispatch(eligibilityProcessVarUpdate("eligibilityPrefferedLanguage", selectLanguage.valueInfo.currentLanguage, "String"));
        }
        if (emailAddress && emailAddress["value"]) {
          let emailTypes = emailAddress.valueInfo.hasOwnProperty("emailType") ? emailAddress.valueInfo["emailType"] : "EMT01";
          dispatch(eligibilityProcessVarUpdate('emailAddress', emailAddress['value'].trim(), 'String'));
          dispatch(eligibilityProcessVarUpdate("emailType", emailTypes, "String"));
          duplicateValActionCreator(emailAddress["value"], "emailAddress");
        }

        duplicateValActionCreator(mobileNumber.value.toString(), "mobileNumber");
        const flowType = customeGet(processVariableUpdateList, 'customer_productType.value', null)

        if (pathname.includes('/eligibilityCheck') && flowType === 'lap') history.push(`${url}/property_category`);
        else {
          let { spokeValue, employeeVerifyRespVal }: any = await getSpokeValues(formValues.pincode.value, instanceID);
          if (spokeValue && typeof spokeValue !== 'string' && !existingCustomerValue && employeeVerifyRespVal) {
            regionNameUpdate(employeeVerifyRespVal);
            let { hub_id, hubname, /* spoke_id, spoke_name */ } = spokeValue;
            spokeNameHubNameHandler(hub_id, hubname, '', '', 'noNeedToUpdate');
            dispatch(eligibilityProcessVarUpdate("emp_verify_resp", { type: 'String', valueInfo: {}, value: JSON.stringify(employeeVerifyRespVal) }));

          }

          history.push("/eligibilityCheck/businessType");
        }
        setloadingBtn(false);
        setModalOpen(false);

        break;
      case "/eligibilityCheck/businessType":
        // history.push("/eligibilityCheck/mainSector");
        history.push("/eligibilityCheck/businessStructure");
        break;
      case "/eligibilityCheck/businessStructure":



        //  *********
        setModalOpen(true);
        let { eligibilityCheck: { businessType, sector, subsector } } = form.eligibilityCheck.values;

        let data = {
          table_name: "business-sectors",
          column_name: "additional_business_kyc",
          filter: {
            business_type: businessType.value,
            sector: sector.value,
            sub_sector: subsector.value,
          },
        };

        let special_cases = await serviceApi({
          url: businessTypes,
          method: "post",
          data: data,
        });

        let isSpecialCase = await special_cases.data.data[0];
        // specialBusinessType(instanceID, isSpecialCase);
        dispatch(eligibilityProcessVarUpdate("Applicant_OtherBusRegProof", isSpecialCase, "String"));

        props.specialCaseHandler(isSpecialCase);
        //  *********
        dispatch(eligibilityProcessVarUpdate('businessStructure', customeGet(form, 'eligibilityCheck.values.eligibilityCheck.businessStructure', ''), ''))
        history.push(`${path}/vintage`);
        setModalOpen(false);
        break;
      case "/eligibilityCheck/mainSector":
        history.push("/eligibilityCheck/specificSector");
        break;
      case "/eligibilityCheck/specificSector":
        // setloadingBtn(true);
        // setModalOpen(true);
        // let { eligibilityCheck: { businessType, sector, subsector, businessStructure } } = form.eligibilityCheck.values;
        // const businessTypeData = {
        //   businessType: { value: businessType.value, ...typeValInfoStr },
        //   sector: { value: sector.value, ...typeValInfoStr },
        //   subsector: { value: subsector.value, ...typeValInfoStr },
        //   businessStructure: { value: businessStructure.value, ...typeValInfoStr }
        // }
        // dispatch(eligibilityProcessVarUpdate("", businessTypeData, ''));

        // let data = {
        //   table_name: "business-sectors",
        //   column_name: "additional_business_kyc",
        //   filter: {
        //     business_type: businessType.value,
        //     sector: sector.value,
        //     sub_sector: subsector.value,
        //   },
        // };

        // let special_cases = await serviceApi({
        //   url: businessTypes,
        //   method: "post",
        //   data: data,
        // });

        // let isSpecialCase = await special_cases.data.data[0];
        // // specialBusinessType(instanceID, isSpecialCase);
        // dispatch(eligibilityProcessVarUpdate("Applicant_OtherBusRegProof", isSpecialCase, "String"));

        // props.specialCaseHandler(isSpecialCase);

        // setloadingBtn(false);
        // setModalOpen(false);
        // if (!customerProductCategory) history.push("/eligibilityCheck/howOldYourBusiness");
        // else {
        //   vintageNxtBtn()
        //   history.push("/eligibilityCheck/averageTurnOver");
        // }

        break;
      case "/eligibilityCheck/howOldYourBusiness":
        setloadingBtn(true);
        setModalOpen(true);

        vintageNxtBtn()

        setloadingBtn(false);
        setModalOpen(false);
        history.push("/eligibilityCheck/averageTurnOver");

        break;
      case "/eligibilityCheck/averageTurnOver":
        setloadingBtn(true);
        setModalOpen(true);

        let { eligibilityCheck: { avgMonthlyTurnOver }, } = form.eligibilityCheck.values;
        // let annualTurnOverResp = await annualTurnOver(avgMonthlyTurnOver, instanceID);
        dispatch(eligibilityProcessVarUpdate("annualTurnOver", avgMonthlyTurnOver.value, "String"));

        setloadingBtn(true);
        setloadingBtn(false);
        setModalOpen(false);
        history.push("/eligibilityCheck/requiedLoanAmound");

        break;
      case "/eligibilityCheck/requiedLoanAmound":
        dispatch(globalCurrentStage('Eligibility Check'));
        setloadingBtn(true);
        setModalOpen(true);

        let { eligibilityCheck: { loanAmount } } = form.eligibilityCheck.values;
        const requiredLoanAmt = {
          loanAmount: { value: loanAmount.value, ...typeValInfoStr },
          currentTask: { value: 'Loan Initialization', ...typeValInfoStr },
          currentStage: { value: 'Eligibility Check', ...typeValInfoStr }
        }
        dispatch(eligibilityProcessVarUpdate("", requiredLoanAmt, ""));

        setloadingBtn(false);
        setModalOpen(false);
        history.push("/eligibilityCheck/preferredEmi");

        break;
      case `${url}/noOfTenants`:

        const notOfTenantsVal = dataParams?.value || getFieldValues(formValues, `property_noOfTenants_${propertyCount}`)
        dispatch(eligibilityProcessVarUpdate(`property_noOfTenants_${propertyCount}`, notOfTenantsVal, 'string'))

        push(`${url}/property_isApplicantOwner`)
        break;
      // case "/eligibilityCheck/preferredEmi":
      //   setloadingBtn(true);
      //   setModalOpen(true);

      //   let { eligibilityCheck: { loanTerm } } = form.eligibilityCheck.values;
      //   // let loanTermResp = await loanTermReq(loanTerm, instanceID);
      //   dispatch(eligibilityProcessVarUpdate("loanTerm", loanTerm.value, "String"));

      //   history.push("/eligibilityCheck/PurposeOfYourLoan");
      //   setloadingBtn(false);
      //   setModalOpen(false);

      //   break;
      case '/eligibilityCheck/ownerPanCardNumber':
        {
          googleAnalyticsEventTracking();
          setModalOpen(true)
          let { eligibilityCheck: { businessOwnerName } } = form.eligibilityCheck.values;
          let applicationDynamicId = applicationId;
          dispatch(eligibilityProcessVarUpdate("businessOwnerName", businessOwnerName.value, "String"));
          const panNumber = customeGet(form.eligibilityCheck.values, 'eligibilityCheck.panCardNumber.value', null);
          if (panNumber) dispatch(eligibilityProcessVarUpdate("panCardNumber", panNumber, "String"));
          if (applicationDynamicId) {
            let status = await checkEligibility(applicationDynamicId);
            await updateSpokeHubData(status, {})
          }
        }
        break;
      // case "/eligibilityCheck/PurposeOfYourLoan":
      //   loanPurpose
      //   let { eligibilityCheck: { loanPurpose } } = form.eligibilityCheck.values;
      //   dispatch(eligibilityProcessVarUpdate("loanPurpose", loanPurpose));
      //   dispatch(eligibilityProcessVarUpdate("loanType", "IA14", "String"));
      //   const prodType = customeGet(processVariableUpdateList, 'customer_productType.value', null)
      //   if (loanPurpose.value === "Machine Purchase" && prodType !== 'stl' && ((existingCustomerValue && prodType === 'apl') || (!existingCustomerValue))) {
      //     dispatch(eligibilityProcessVarUpdate('customer_productType', 'apl', 'String'));



      //     history.push(`${path}/machineTypeQuotation`)

      //   } else loanPurposeElseCase();
      //   break;
      case `${path}/machineTypeQuotation`:
        loanPurposeElseCase();
        break;
      case eligibleStatusPath:
        history.push({
          pathname: taskCompletePath,
          state: {
            status: taskCompletionStep.stepOne.data,
            current: taskCompletionStep.stepOne.value,
          },
        });
        break;
      case taskCompletePath:
        if (eligibilityStatus) {
          dispatch(eligibilityProcessVarUpdate('currentStage', 'Pre-Screening Check'))
          history.push(`${path}/customerCategory`)
        } else history.push("/customer-care");
        break;
      case welcomeExistCustPath:
        try {
          debugger;

          setModalOpen(true);

          let panNumber = formValues.panCardNumber;
          dispatch(eligibilityProcessVarUpdate("panCardNumber", panNumber.value, 'string'));

          const verificationStatus: any = await verifyExistCus({
            panCardNumber: String(panNumber.value),
            mobileNumber: String(customeGet(processVariableUpdateList, 'mobileNumber.value', '0')),
            props, formData: { ...formValues, ...processVariableUpdateList }
          })


          if (verificationStatus && verificationStatus.status) history.replace('/eligibilityCheck/reasonForLoan');
          if (verificationStatus?.rejected) {
            const {
              // status,
              message,
              processVariables
            } = verificationStatus;

            dispatch(existingCustomerEligibleFailue(message))
            await firsthitApiReject({ processVariable: processVariables, processVariableUpdateList })
            return;
          }

          const { Applicant_firstHitResp, existingCustomer = true } = verificationStatus;
          let existingCustFirstHitReq = {
            Applicant_firstHitResp: { value: JSON.stringify(Applicant_firstHitResp.data), type: 'Json' },
            Applicant_custEntityId: { value: getEntityId(Applicant_firstHitResp, 'Applicant'), type: 'string' },
            customerFlowType: { value: existingCustomer ? 'Existing' : 'New', type: 'string' }
          }
          dispatch(eligibilityProcessVarUpdate("", existingCustFirstHitReq, ""));
        } catch (error) { } finally { setModalOpen(false); }



        break;
      case foreClosurePath:
        setModalOpen(true)
        history.push("/mainApplicant/documentLists-existing");
        break;
      case businesDetailspath:
        {
          const { businessStructure: businessStructureVal } = form.eligibilityCheck.values;
          let { businessTypeCode: businessType = "", sectorCode: sector = "", subSectorCode: subSector = "" } = existingCustomerValue.businessEntity;

          let businessData = [
            { value: businessType, path: 'businessType' }, { value: sector, path: 'sector' }, { path: 'subSector', value: subSector }
          ]
          let emptyPath = '';
          for (let item of businessData) {
            if (!item?.value) { emptyPath = item.path; break; }

          }
          if (emptyPath) return history.push(`${path}/${emptyPath}`)
          else if (!businessStructureVal || !businessStructureVal.value || 1 > 0) history.push('/eligibilityCheck/businessStructure')
          else history.push(`${path}/vintage`)
          // history.push(`${path}/howOldYourBusiness`);
        }
        break;
      case `${path}/property_occupencyType`:

        history.push(`${path}/property_ownershipType`);
        break;
      case `${path}/property_ownershipType`:
        history.push(`${path}/property_isApplicantOwner`);
        break;
      case `${path}/property_isApplicantOwner`:
        history.push(`${path}/property_ownerRelation`);
        break
      // case `${path}/property_ownerRelation`:
      //   history.push(`${path}/property_value`);
      //   break;
      case `${path}/property_value`:
        updateProcessVarInRedux(`property_approxValue_${propertyCount}`)
        history.push(`${path}/property_currentLoanPresent`);
        break;
      case `${path}/lap-coOwnerAge`:
        history.push(`${path}/propertyValue-status`);
        break;
      case `${path}/propertyValue-status`:
        history.push(`${path}/property_pincode`);
        break;
      case `${path}/property_coOwnersCount`:
        updateProcessVarInRedux(`property_coownerCount_${propertyCount}`)
        history.push(`${path}/lap-coOwnerAge`);
        break;
      case `${path}/property_youngestCoOwnerAge`:
        updateProcessVarInRedux(`property_coownerBelowMinAge_${propertyCount}`)
        history.push(`${path}/property_oldestCoOwnerAge`)
        break;
      case `${path}/property_oldestCoOwnerAge`:
        updateProcessVarInRedux(`property_coownerAboveMaxAge_${propertyCount}`)
        history.push(`${path}/property_pincode`);
        break;
      case `${path}/property_pincode`:
        // `property_approxValue_${1}`
        updateProcessVarInRedux(`property_pincode_${propertyCount}`)
        // const originalDoc = getFieldValues(formValues, `property_originalDocsPresent_${propertyCount}`)
        history.push(`${path}/isPropertyGiftDeed`)
        // await spokeDetailsUpdateHandler('lap', originalDoc)
        // history.push(`${path}/property_originalDocsPresent`);
        break;
      default:
        history.push(path);
        break;
    }

  };

  function loanPurposeElseCase() {
    // if (existingCustomerValue) {
    const flowType = customeGet(processVariableUpdateList, 'customer_productType.value', null)
    if (flowType === 'lap') history.push("/eligibilityCheck/property_category");
    else {
      setModalOpen(true)
      updateLeadEligibility().then(resp => {
        setModalOpen(false);
      }).catch(e => setModalOpen(false))

    }
    // }

  }

  async function updateLeadEligibility() {

    const preEligibilityVariables: any = {};
    try {
      const formData = { ...discontinueCustData, ...formValues, ...processVariableUpdateList };
      const request = getPreScreeningCheckReq(formData);
      let app_leadId = getFieldValues(formData, 'Applicant_firstHitResp', 'JSONString', 'leadId');
      if (!app_leadId) { setModalOpen(false); return message.info('Please try again after sometime') }
      const { data: prescreening_resp }: any = await serviceApi.post(preScreeningEligibility, request);
      if (!prescreening_resp || !prescreening_resp.status) {
        let errorObj: any = getApiErrorResponse(prescreening_resp);
        if (errorObj.flag === 'reject') {
          preEligibilityVariables["Rejected"] = { type: "String", value: "true" }
          preEligibilityVariables["RejectStage"] = { type: "String", value: "Pre-Screening Check" };
          preEligibilityVariables["RejectStageReporting"] = { type: "String", value: "Pre-Screening Check" }
          preEligibilityVariables["RejectedDate"] = { type: "String", value: new Date() };
          preEligibilityVariables["ApplicationStatus"] = { type: "String", value: "Rejected" }
          preEligibilityVariables["ApplicationRejectedBy"] = { type: "String", value: "Auto" };
          preEligibilityVariables['RejectReasonObject'] = { type: 'String', value: JSON.stringify({ 'report_error_message': errorObj.errorMessage, 'report_error_obj': prescreening_resp, 'error_response_code': errorObj.code }) };
          dispatch(eligibilityProcessVarUpdate('', preEligibilityVariables, ''))
          // customEventLogger("loanApplicationStatus", this.props.formValues, this.props);
          // dataPushtoDW(this.props.formValues);
          history.push(`${path}/applicationRejected`)
        }
        throw new Error(errorObj.errorUiMsg ? errorObj.errorUiMsg : errorObj.errorMessage);
      }
      message.success('Customer pre-screening check successfully verified.');
      preEligibilityVariables['Applicant_prescreeningResp'] = { type: "Json", value: JSON.stringify(prescreening_resp.data) };
      preEligibilityVariables['preScreening_Status'] = { type: 'String', value: "TRUE" };
      preEligibilityVariables['preScreening_ErrReason'] = { type: 'String', value: "" };
      preEligibilityVariables['preScreeningEligible'] = { type: 'Boolean', value: true };
      dispatch(eligibilityProcessVarUpdate('', preEligibilityVariables, ''))
      if (existingCustomerValue) history.push(foreCloserDetails ? foreClosurePath : "/mainApplicant/documentLists-existing");
      else history.push("/mainApplicant");
      return true;
      // customEventLogger("loanApplicationStatus", this.props.formValues, this.props);
      // dataPushtoDW(this.props.formValues);
    } catch (error) {
      preEligibilityVariables['preScreening_ErrReason'] = { type: 'String', value: error && error.message ? error.message : JSON.stringify(error) }
      preEligibilityVariables['preScreening_Status'] = { type: 'String', value: "FALSE" };
      preEligibilityVariables['preScreeningEligible'] = { type: 'Boolean', value: false }
      dispatch(eligibilityProcessVarUpdate('', preEligibilityVariables, ''))
      message.error(error && error.message ? error.message : error);
      // if (existingCustomerValue) history.push("/mainApplicant/documentLists-existing");
      // else history.push("/mainApplicant");
      return false;
      // this.setState({ goNoGoLoading: false, showAssignPopup: false })
    }
  }

  const updateProcessVarInRedux = (variName: any, condition = 0) => {
    if (!condition) dispatch(eligibilityProcessVarUpdate(variName, customeGet(form, `eligibilityCheck.values.eligibilityCheck.${variName}.value`, null), 'String'));
    else {
      const variableval = customeGet(form, `eligibilityCheck.values.eligibilityCheck.${variName}.value`, null);
      let condtionVal = condition === 18 ? variableval > 18 ? "NO" : "YES" : variableval < 70 ? "NO" : "YES";
      dispatch(eligibilityProcessVarUpdate(variName, condtionVal, 'String'))
    }
  }


  //spoke details update handler for existing customer flow stl and ltl
  const spokeDetailsUpdateHandler = async (flowType: string, docPresent?: string) => {
    setModalOpen(true);
    await sleep(1000)
    let { eligibilityCheck: { loanPurpose } } = form.eligibilityCheck.values;
    dispatch(eligibilityProcessVarUpdate("loanPurpose", loanPurpose));

    dispatch(eligibilityProcessVarUpdate("loanType", "IA14", "String"));
    if ((existingCustomerValue && existingCustomerValue.businessEntity) || isNewCustomerFlow) {
      eligibilityCheckState(existingCustomerValue.applicantDetails);
      let { spokeValue, employeeVerifyRespVal }: any = await getSpokeValues(
        formValues.pincode.value,
        instanceID
      );
      if (!spokeValue || !employeeVerifyRespVal) { setModalOpen(false); return; }
      regionNameUpdate(employeeVerifyRespVal);
      if (spokeValue) {
        if (flowType === 'lap') await labEligiblityHandler(docPresent);
        else spokeCall(spokeValue, true);
        //this code has been added when new dedupe api integration 
        let { hub_id, hubname, /* spoke_id, spoke_name */ } = spokeValue;
        spokeNameHubNameHandler(hub_id, hubname, '', '', true);
      } else return setModalOpen(false)
    } else {
      history.push('/eligibilityCheck/ownerPanCardNumber');
    }
    setModalOpen(false)
  }


  //lap eligibility handler for existing customer flow
  async function labEligiblityHandler(originalProp: any) {
    let preEligibilityVariables: any = {};
    try {

      const eligibileStatusReq = await propertyEligibilityCheck({ ...formValues, ...processVariableUpdateList, ...(typeof originalProp === 'object' && { ...originalProp }) }, propertyCount, originalProp);
      const request = getPreScreeningCheckReq({ ...formValues, ...processVariableUpdateList });
      request['lapDetails'] = eligibileStatusReq;
      const { data: prescreening_resp }: any = await serviceApi.post(preScreeningEligibility, request);
      if (!prescreening_resp || !prescreening_resp.status) {
        let errorObj: any = getApiErrorResponse(prescreening_resp);

        if (errorObj.flag === 'reject') {
          preEligibilityVariables["Rejected"] = { type: "String", value: "true" }
          preEligibilityVariables["RejectStage"] = { type: "String", value: "Pre-Screening Check" };
          preEligibilityVariables["RejectStageReporting"] = { type: "String", value: "Pre-Screening Check" }
          preEligibilityVariables["RejectedDate"] = { type: "String", value: new Date() };
          preEligibilityVariables["ApplicationStatus"] = { type: "String", value: "Rejected" }
          preEligibilityVariables["ApplicationRejectedBy"] = { type: "String", value: "Auto" };
          preEligibilityVariables['RejectReasonObject'] = { type: 'String', value: JSON.stringify({ 'report_error_message': errorObj.errorMessage, 'report_error_obj': prescreening_resp, 'error_response_code': errorObj.code }) };
          dispatch(eligibilityProcessVarUpdate('', preEligibilityVariables, ''))
          // customEventLogger("loanApplicationStatus", this.props.formValues, this.props);
          // dataPushtoDW(this.props.formValues);
        }
        if (propertyCount === 1) history.push(`${path}/property_otherPropertyStatus`);
        else {
          history.replace(`${path}/preScreeningloanType`);
          // sectionpopulatore('eligibilityCheck', { loanAmount: { type: 'String', value: '', valueInfo: {} } }, props);
          sectionpopulatore('eligibilityCheck', { customer_productType: { type: 'String', value: undefined, valueInfo: {} } }, props);
        }


        throw new Error(errorObj.errorUiMsg ? errorObj.errorUiMsg : errorObj.errorMessage);
      }


      message.success(' Property Eligibility check has been verified.');
      preEligibilityVariables[`propertyEligibility${propertyCount}_Status`] = { type: 'String', value: "TRUE" };
      preEligibilityVariables[`propertyEligibility${propertyCount}_ErrReason`] = { type: 'String', value: "" };
      // HandleRejectStatusVariables(this.props, 'RESET', {});
      // customEventLogger("loanApplicationStatus", this.props.formValues, this.props);
      // dataPushtoDW(this.props.formValues);
      // propparam.map(prop_param => getFieldValues(formValues, `${prop_param}_${propertyCount}`) ? fieldPopulator(prop_param, { type: 'String', value: getFieldValues(formValues, `${prop_param}_${propertyNo}`) }) : null);
      preEligibilityVariables[`propertyEligibility_Status`] = { type: 'String', value: "TRUE" };
      preEligibilityVariables[`propertyEligibility_ErrReason`] = { type: 'String', value: "" };
      preEligibilityVariables['preScreeningEligible'] = { type: 'Boolean', value: true };
      const resetRejectVar: any = rejectApplicationProcVar('', {});
      for (let key in processVariableUpdateList) if (key.endsWith(propertyCount)) resetRejectVar[key.replace(`_${propertyCount}`, '')] = { ...processVariableUpdateList[key] };
      console.log(resetRejectVar)
      dispatch(eligibilityProcessVarUpdate('', { ...preEligibilityVariables, ...resetRejectVar }, ''))
      // dispatch(eligibilityProcessVarUpdate('', resetRejectVar));
      spokeCall(true, prescreening_resp.status);
      return prescreening_resp
    } catch (error) {
      let apiError = error && error.message && IsJsonString(error.message) && JSON.parse(error.message).message ? JSON.parse(error.message).message : error.message;
      console.error(apiError)
      message.error(`Property ${propertyCount} Eligibility Check Failed`);
      preEligibilityVariables[`propertyEligibility${propertyCount}_Status`] = { type: 'String', value: "FALSE" };
      preEligibilityVariables[`propertyEligibility_Status`] = { type: 'String', value: "FALSE" };
      preEligibilityVariables[`propertyEligibility_ErrReason`] = { type: 'String', value: error && error.message ? error.message : JSON.stringify(error) };
      preEligibilityVariables[`propertyEligibility${propertyCount}_ErrReason`] = { type: 'String', value: error && error.message ? error.message : JSON.stringify(error) };
      preEligibilityVariables['preScreeningEligible'] = { type: 'Boolean', value: false };
      dispatch(eligibilityProcessVarUpdate('', preEligibilityVariables, ''))
    }




  }
  function regionNameUpdate(value: any) {
    const getRegionName = value?.regions[0]?.regionName || '';
    const hubId = value?.hubs[0]?.hubId || '';
    const hubName = value?.hubs[0]?.hubName || '';
    const state_name = value?.states[0]?.stateName || '';
    dispatch(eligibilityProcessVarUpdate('regionName', getRegionName, 'String'))
    dispatch(eligibilityProcessVarUpdate('hubId', hubId, 'String'))
    dispatch(eligibilityProcessVarUpdate('employeeHub', hubName, 'String'))
    dispatch(eligibilityProcessVarUpdate('propertryState', state_name, 'String'))
  }

  let nextBtnTxt = nextBtn;
  if (eligibilityLastPage.includes(pathname)) nextBtnTxt = eligibilityStatus === false ? "Details" : nextBtnTxt;
  if (pathname === foreClosurePath && isMobileDevice) nextBtnTxt = 'Accept';



  //existing customer foreclouser router
  async function existingCustForeClouser(checkEligibilityExist: any, getCurrentFlow: string, inditualKyc: any, skipForeCloure = false) {
    setModalOpen(true)
    if (checkEligibilityExist.data && checkEligibilityExist['data']['foreclose_data'] && checkEligibilityExist['data']['foreclose_data'][0]) {
      let foreCloseDetail: any = [];
      // foreCloseDetail.push(checkEligibilityExist['data']['foreclose_data'][0]);
      checkEligibilityExist['data']['foreclose_data'].map((value: any) => foreCloseDetail.push(value))
      dispatch(eligibilityProcessVarUpdate("ExistingCust_foreclose_Details", JSON.stringify(foreCloseDetail), 'Json'));
      if (!skipForeCloure) return;


      let foreCloseData = checkEligibilityExist['data']['foreclose_data'];

      const foreCloserData: any = await findMultiForeClosureData(foreCloseData)
      if (foreCloserData.includes(false)) { setModalOpen(false); return; }

      dispatch(foreCloserDetailsOtherInfo([]))
      const storeForecloserData: any = [];
      let forCloserDateObject: any = {};
      const procVarupdateData: any = [];
      await foreCloserData.map(async (foreCloserResp: any) => {
        forCloserDateObject = {};
        if (foreCloserResp['data'] && foreCloserResp.data.transactionSummary) {
          let foreCloserTransaction = foreCloserResp.data.transactionSummary;
          procVarupdateData.push(foreCloserResp['data'])
          Object.keys(foreCloserTransaction).map((value: any) => {
            if (value === 'accountId') forCloserDateObject['Account_ID'] = foreCloserTransaction[value]
            if (value === 'part7') {
              forCloserDateObject['Foreclosure_Charges'] = foreCloserTransaction[value]
              forCloserDateObject['Account_Loan_Outstanding'] = (foreCloserResp['data']['linkedAccountPayOffAmountWithDue']) - (foreCloserTransaction[value]);
            }
            return '';
          })
          if (foreCloserResp.data.hasOwnProperty('linkedAccountPayOffAmountWithDue')) forCloserDateObject['Total_Foreclosure_Deductions'] = foreCloserResp['data']['linkedAccountPayOffAmountWithDue']
          //set fore closer store date to redux
          storeForecloserData.push(forCloserDateObject)

        } else { setModalOpen(false); message.info('Fore loan info is not available. Please try again later') }
      })
      dispatch(eligibilityProcessVarUpdate('ExistingCust_foreLoan_Info', JSON.stringify(procVarupdateData), 'Json'))
      await dispatch(foreCloserDetailsOtherInfo(storeForecloserData))
      const dedupeResp = await detailedDededupeApiCall(getCurrentFlow, inditualKyc.body.business_urn, true)
      if (dedupeResp) history.push(foreClosurePath)
      setModalOpen(false)
    } else {/*  message.info('Please provide valid pancard number'); setModalOpen(false); */
      if (!skipForeCloure) return;
      await detailedDededupeApiCall(getCurrentFlow, inditualKyc.body.business_urn); setModalOpen(false)
    }
  }



  //detailed deduped api call and route some logic

  async function detailedDededupeApiCall(existingData: object | any, urnNumber: string, forAvail = false) {


    const businessUrn = existingData.businessDetails.find((val: object | any) => val.businessURN === urnNumber);
    let completeTime = new Date().toLocaleString()
    taskStepCompleteStatus("stepOne", { value: 1, data: completeTime, });
    processVariableUpdate(instanceID, 'taskCompletionStatus', JSON.stringify({ eligibilityCheck: completeTime }), 'String');
    if (businessUrn && businessUrn.applicantDetails) {
      let updateData: any = {}
      const businessDetails = { ...businessUrn };
      delete businessDetails.applicantDetails; delete businessDetails.coApplicantDetails;
      updateData['businessEntity'] = businessDetails
      updateData['applicantDetails'] = businessUrn.applicantDetails[0]
      updateData['coApplicantDetails'] = businessUrn.coApplicantDetails;

      const { applicantDetails, coApplicantDetails, ...restBusUrnData } = businessUrn;

      const stringifyUpdateData = JSON.stringify(updateData);
      const existingData: any = {
        existCust_PresentInfo: { value: stringifyUpdateData, ...typeValInfoJson },
        existCust_PresentInfo_Original: { value: stringifyUpdateData, ...typeValInfoJson },
        Applicant_existCustUrnData: { value: JSON.stringify({ ...updateData['applicantDetails'] }), ...typeValInfoJson },
        Applicant_existBusUrnData: { value: JSON.stringify({ ...restBusUrnData }), ...typeValInfoJson },
      }
      // if you add existing customer addtion deletion part then you have to command the below code 
      if (updateData['businessEntity'].businessRegisteredAs.includes('Private') || updateData['businessEntity'].businessRegisteredAs.includes('Partnership')) {
        updateData['coApplicantDetails'].map((value: any, index: any) => {
          return existingData[`CoApp${index + 1}_existCustUrnData`] = { value: JSON.stringify({ value }), ...typeValInfoJson }
        })
      } else existingData.CoApp_Family_existCustUrnData = { value: JSON.stringify({ ...updateData['coApplicantDetails'][0] }), ...typeValInfoJson }
      // if you add existing customer addtion deletion part then you have to command the code code 
      existingCustomerValueActionCreator(updateData);
      if (!forAvail) { setModalOpen(true); history.push(businesDetailspath); }
      existingData.existCust_isAvailable = { value: true, ...typeValInfoBool }
      dispatch(eligibilityProcessVarUpdate('', existingData, ''));

      return true
    } else if (!businessUrn.applicantDetails[0]) {
      dispatch(eligibilityProcessVarUpdate('currentStage', "Eligibility Check", 'String'));
      history.push('/eligibilityCheck')
      return false;
    } else if (!businessUrn) {
      message.info('something went wrong')
      history.goBack()
    }

    setModalOpen(false)
  }


  function eligibilitySuccessVarList() {
    return {
      'onlineLeadTransfer': { type: "boolean", value: true, valueInfo: {} },
      'applicationType': { type: "String", value: "onlineLead", valueInfo: {} },
      'Rejected': { type: "String", value: "false", valueInfo: {} },
      'ApplicationStatus': { type: "String", value: 'In-Progress', valueInfo: {} },
      'RejectedDate': { type: 'string', value: '', valueInfo: {} },
      'eligibility_Status': { type: 'string', value: 'TRUE', valueInfo: {} },
      "RejectStage": { type: 'String', value: '', valueInfo: {} },
      "RejectStageReporting": { type: 'String', value: '', valueInfo: {} },
      "RejectReasonObject": { type: 'String', value: '', valueInfo: {} },
      "ApplicationRejectedBy": { type: 'String', value: '', valueInfo: {} },
      "customerEligible": { ...typeValInfoBool, value: true },
    }
  }


  //eligibility check
  const checkEligibility = async (applicationDynamicId: any) => {
    try {
      //fom values

      const {
        pincode,
        businessType,
        sector,
        subsector,
        avgMonthlyTurnOver,
        loanAmount, eligibile_BusinessName, businessOwnerName, loanTerm, loanPurpose
      } = formValues;

      const data: any = {
        "pincode": pincode.value,
        "name": businessOwnerName.value,
        "mobileNumber": customeGet(processVariableUpdateList, 'mobileNumber.value', null),
        "panCardNumber": customeGet(form, `eligibilityCheck.values.eligibilityCheck.panCardNumber.value`, null)
      }
      if (highmarkBasicResp) {
        data.highmarkBasicRedirectURL = highmarkBasicResp.highmarkBasicRedirectURL
        data.highmarkBasicReportId = highmarkBasicResp.highmarkBasicReportId
        data.highmarkBasicOrderId = highmarkBasicResp.highmarkBasicOrderId
      }
      const highmarkVal: any = await highmarkBasicHandler(data)
      if (!highmarkVal.status) { message.info('Something went wrong please try again...'); return 'Api failed'; }
      if (highmarkVal && highmarkVal.status && !highmarkVal.xml) {
        if (highmarkVal.status && highmarkVal.highmarkBasicRedirectURL) {
          dispatch(higharmRespActionCreator(highmarkVal))
        }
        message.info('Please try again later')
        return 'Api failed';
      }


      let eligibityData: any = {
        business_type: businessType.value,
        business_main_sector: sector.value,
        business_specific_sector: subsector.value,
        business_pincode: pincode.value,
        average_annual_turnover: avgMonthlyTurnOver.value,
        required_loan_amount: loanAmount.value,
        application_id: applicationDynamicId,
        mobile_number: mobileNumber.value,
        business_name: eligibile_BusinessName.value,
        applicant_name: businessOwnerName.value,
        vintage_months: customeGet(processVariableUpdateList, 'vintage.value', null),
        preferred_monthly_EMI: loanTerm.value,
        loan_purpose: loanPurpose.value,
        app_highmark_score_A8: highmarkVal.score,
        applicant_highmark_XML: highmarkVal.xml,
        product_type: customeGet(processVariableUpdateList, 'customer_productType.value', "ltl"),
        businessStructure: customeGet(processVariableUpdateList, 'businessStructure.value', "")

      };
      const emailAddr = customeGet(processVariableUpdateList, 'emailAddress.value', null);
      if (emailAddr) {
        eligibityData.emailAddress = emailAddr;
        eligibityData.email_type = customeGet(processVariableUpdateList, 'emailType.value', null);

      }

      let bodyValue = JSON.stringify(eligibityData);
      return serviceApi({
        method: "post",
        url: onlineLeadsEligibility,
        data: bodyValue,
      })
        .then((response) => {
          let { status } = response.data;

          let eligiblityStatusData: any = eligibilitySuccessVarList();
          if ((!status && response.data.error_response_code) || !status) {

            eligiblityStatusData = {
              ...eligiblityStatusData,
              "customerEligible": { ...typeValInfoBool, value: false },
              'onlineLeadTransfer': { type: "boolean", value: false, valueInfo: {} },
              'Rejected': { type: "String", value: 'true', valueInfo: {} },
              'ApplicationStatus': { type: "String", value: 'Rejected', valueInfo: {} },
              'RejectedDate': { type: 'string', value: new Date(), valueInfo: {} },
              'eligibility_Status': { type: 'string', value: 'FALSE', valueInfo: {} },
              RejectStage: { type: "String", value: "Eligibility check", valueInfo: {} },
              RejectStageReporting: { type: "String", value: "Eligibility check", valueInfo: {} },
              RejectReasonObject: { type: "String", value: JSON.stringify(response.data), valueInfo: {} },
              ApplicationRejectedBy: { type: "String", value: `Auto`, valueInfo: {} },
              "isRejectedData": { type: 'String', value: JSON.stringify({ ...response.data, rejectedData: new Date() }), valuInfo: {} }

            }
          }
          dispatch(eligibilityProcessVarUpdate('', eligiblityStatusData, ''))


          eligibilityCheckState(status);
          if (response.data.data) {
            let completeTime = new Date().toLocaleString()
            taskStepCompleteStatus("stepOne", { value: status ? 1 : 0, data: completeTime, });
            processVariableUpdate(instanceID, 'taskCompletionStatus', JSON.stringify({ eligibilityCheck: completeTime }), 'String');

            eligibilityCheckState(status);
            return response.data.status;

          } else {
            if (response.data && response.data.report_error_message) message.info(response.data.report_error_message)
            if (response.data.message === "Technical Error (201) - Please try again after some time") {
              message.info(response.data.message)
              return 'Api failed'
            }
            return response.data.status === false && !response.data && response.data.message.incldes('Technical') ? 'Api failed' : response.data.status;
          }
        })
        .catch((error) =>
          error.message === "Network Error"
            ? console.error("Please check your internet connection")
            : console.log(error)
        );
    } catch (error) {
      console.log(error)
      setModalOpen(false);
      return 'Api failed'
    }
  };


  async function sendSMSHandler() {
    return true
    // NBC-I1 check kinara zoho portal
    // await serviceApi.post(eligibileSucMsg, { "mobileNumber": mobileNumber.value, "stageName": "Eligibility Check" });
  }
  async function fileTransferToContactCenter() {
    try {
      const isTransfer = await serviceApi.post(transferFiletoContactCenter, { taskId: loginReg.data.id });
      return isTransfer.data;
    } catch (error) {
      return { status: false, message: "" };
    }
  }

  function spokeNameHubNameHandler(
    hub_id: string,
    hubname: string,
    spoke_id: any,
    spoke_name: any,
    status: boolean | string
  ) {
    let spokeInfoDetails = JSON.stringify({
      hubInfo: { hubId: hub_id, hubName: hubname },
      // spokeInfo: { spokeCode: spoke_id, spokeName: spoke_name },
    });
    let employeeDetails: any = {
      "agentBranchInfo": { value: spokeInfoDetails, ...typeValInfoJson },
      ...(status !== 'noNeedToUpdate' && { "customerEligible": { value: status, ...typeValInfoBool } }),
      isEmpSpoke: { value: true, ...typeValInfoBool },
      isEmpHub: { value: true, ...typeValInfoBool },
      "hubname": { value: hubname, ...typeValInfoStr },

    }
    try {
      [
        // "employeeSpoke",
        // "agent_spoke_Name",
        "agent_hub_Id",
        // "agent_spoke_Id",
        "employeeHub",
        "agent_hub_Name",
        // "agent_spoke_Id",
      ].map((variables: any) => {
        // if (variables === "employeeSpoke" || variables === "agent_spoke_Name") return employeeDetails[variables] = { value: spoke_name, ...typeValInfoStr }
        if (variables === "agent_hub_Id") return employeeDetails[variables] = { value: hub_id, ...typeValInfoStr }
        else if (variables === "employeeHub" || variables === "agent_hub_Name") return employeeDetails[variables] = { value: hubname, ...typeValInfoStr }
        // else if (variables === "agent_spoke_Id") return employeeDetails[variables] = { value: spoke_id, ...typeValInfoStr }
        return ''
      });
      dispatch(eligibilityProcessVarUpdate("", employeeDetails, ""));
    } catch (error) { }
  }

  const spokeCall = async (spokeValue: any, status: any) => {
    pushEligibilityStatusPage(status)
    setModalOpen(false);

  };

  function pushEligibilityStatusPage(status: boolean) {
    let lapLocation = ['/property_pincode', '/isPropertyGiftDeed', '/propGiftRegSixtyDaysBefore'].some((path) => pathname.includes(path))
    if (status && lapLocation) {
      if (existingCustomerValue) history.push(foreCloserDetails ? foreClosurePath : "/mainApplicant/documentLists-existing");
      else history.push("/mainApplicant");
    } else history.push(status ? eligibleStatusPath : eligibleStatusFailPath);
    // history.push(eligibleStatusPath);

  }


  let headerTitle = eligibilityCheckTitle,
    statusAndNextHide = "";
  // heater title
  const loanTypeSelect = [`${url}/loanType`, `${url}/chooseProductType`, `${url}/chooseProductType-newFlow`];
  if ([`${path}/applicationRejectedByPropertyValuation`, `${path}/applicationRejected`].includes(pathname)) headerTitle = 'Application Rejected';
  if (pathname === loanTypeSelect[0]) headerTitle = preScreening;
  if (pathname === "/eligibilityCheck") { headerTitle = eligibilityCheckTitle || welcomeTitle; }
  if (eligibilityStatus && (eligibilityLastPage.includes(pathname) || pathname === taskCompletePath)
    // if (eligibilityStatus && (pathname === eligibleStatusPath || pathname === taskCompletePath)
  ) {
    headerTitle = eligibileCompleteTitle;
    tempCenter = "tempCenter";
    // tempHide = "tempHide";
  }
  // if ((!eligibilityStatus && (pathname === eligibleStatusPath || pathname === taskCompletePath)) || pathname === `${path}/property_otherPropertyStatus`) {

  const isLastPageUrl = eligibilityLastPage.includes(pathname)
  if ((!eligibilityStatus && (isLastPageUrl || pathname === taskCompletePath)) || pathname === `${path}/property_otherPropertyStatus`) {
    headerTitle = eligibilityFail;
    // tempHide = "tempHide";
    tempCenter = "tempCenter";
    // tempHide = "tempHide";
  }
  const updatePaths = pathname === eligibleStatusPath || pathname === `${url}/businessType`;

  async function variableEventLoggerUpdate(variables = {}, status = false) {
    await sleep(700)
    const getAllVariable = (Object.keys(variables).length && variables) || processVariableUpdateList;
    let processUpdateResp: any = await allProcessVarUpdateHandler(instanceID, getAllVariable);
    let CustomUpdateVariables: any = {}
    // eslint-disable-next-line array-callback-return
    Object.keys(getAllVariable).map((processVarName: any, index: any) => {
      if (customeEventLoggerUpdateVarList.includes(processVarName)) {
        CustomUpdateVariables[processVarName] = customeGet(processVariableUpdateList, `${processVarName}.value`, '') || '';
      }
    })
    const eligibleStatus = (status || eligibilityStatus)
    // ApplicationStatus:"In-Progress"
    let customLogData = {
      ...customeEventData, ...CustomUpdateVariables,
      'ApplicationStatus': eligibleStatus || pathname === `${url}/businessType` ? "In-Progress" : 'Rejected',
      'eligibility_Status': eligibleStatus ? 'TRUE' : 'FALSE'
    }
    CustomEventLogger('loanApplicationStatus', customLogData, data)



    if (!processUpdateResp && pathname !== `${url}/businessType`) history.goBack();

  }
  useEffect(() => {
    if (updatePaths) {
      variableEventLoggerUpdate()
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [updatePaths]);

  if (pathname === foreClosurePath) headerTitle = foreClouserDetails;
  if (pathname === "/eligibilityCheck/exitingCustomerCheck")
    headerTitle = gettingDetails;
  if (pathname === businesDetailspath)
    headerTitle = verifyBusinessDetails;
  if (props.containerState.nextBtn === "hideThisBtn") {
    tempHide = "tempHide";
    statusAndNextHide = "StatusNextHide";
  }
  if (loanTypeSelect.includes(pathname)) tempHide = 'tempHide'

  let eligibilityStatusHideBtn = parseInt(statusRng) > 100 ? 'next_button_hide' : "",
    backBtnCenter = eligibilityStatusHideBtn && statusAndNextHide ? 'horizontalCenterAlign' : ''




  const goBackHandler = () => {
    if (!isMobileDevice) return history.goBack();
    let currenPath = pathname;
    let pathIndex = currentPathArray.findIndex((value: any) => value === currenPath);
    history.push(`${currentPathArray[pathIndex - 1]}`);
  }
  const commonHeaderLap = [`${path}/property_ownershipType`, `${path}/property_category`, `${path}/property_occupencyType`, `${path}/property_isApplicantOwner`, `${path}/property_ownerRelation`, `${path}/isPropertyGiftDeed`, `${path}/propGiftRegSixtyDaysBefore`, `${path}/noOfTenants`]
  const loanAgainstProp = [`${path}/property_coOwnersCount`, `${path}/noOfTenants`, `${path}/property_pincode`, `${path}/property_originalDocsPresent`, `${path}/property_youngestCoOwnerAge`, `${path}/property_oldestCoOwnerAge`]
  if ([...commonHeaderLap, ...loanAgainstProp].includes(pathname)) headerTitle = preScreening;
  //property details header
  const properyDetailsHeader = [`${path}/property_value`, `${path}/property_currentLoanPresent`]
  if (properyDetailsHeader.includes(pathname)) headerTitle = preScreening;
  const welcomePage = pathname === '/eligibilityCheck' ? 'eligible' : '';
  const backBtnPathArr = [foreClosurePath];
  const statusBar = [...eligibilityLastPage, taskCompletePath];
  // const statusBar = [eligibleStatusPath, taskCompletePath];
  const LapCardPath = [...commonHeaderLap, `${path}/noOfTenants`, `${path}/property_currentLoanPresent`, `${path}/property_originalDocsPresent`, `${path}/property_otherPropertyStatus`, `${path}/lapFailfor09Stage`]
  const requiredLoanAmt = [`${path}/property_value`, `${path}/requiedLoanAmound`, `${path}/property_youngestCoOwnerAge`, `${path}/property_oldestCoOwnerAge`];
  const hideNextButton = LapCardPath.includes(pathname) ? 'next_button_hide' : '';
  //quoation selection v
  interface param {
    value: String,
    type: String,
    valueInfo: any
  }

  function quotationSelection(value: param) {
    if (value.value.toLowerCase() === 'no') {
      setModalOpen(true);
      setModalChildren(true);
    }
  }

  const quotationPopupModal = () => {
    setModalOpen(false);
    setModalChildren(false);
  }
  // const currentLang: any = selectLanguage.valueInfo.currentLanguage;
  // const machinelanguage: any = machineTextValue;
  // const { secureSemiSecure: { machineDetails, detailsOfPurchase } } = machinelanguage[currentLang];



  //set header for pre eligiblity 
  // preScreening  
  const preEligibility = ['machineTypeQuotation', 'propertyValue-status', 'lap-coOwnerAge', 'preScreeningloanType', 'customerCategory', 'businessStructure', 'vintage', 'annualTurnOver', 'preferredEmi', 'loanPurpose', 'emailAddress', 'machineTypeQuotation', 'businessType', 'sector', 'subSector', 'property_category'];
  if (preEligibility.some(v => pathname.endsWith(`/${v}`))) headerTitle = preScreening;

  const hideFooter = [`${path}/applicationRejected`, `${path}/eligibility-fail`].includes(pathname);
  return (
    <>
      <Suspense fallback={<div>Loading ...</div>}>
        <Header title={headerTitle} phoneICon={true} />
      </Suspense>
      <div>
        <div className={`document_container isSliderTopTrue ${welcomePage}`}>
          <Suspense fallback={<div>Loading ...</div>}>
            <div className="status_slider_top" id={eligibilityStatusHideBtn}>
              {/* {isLastPageUrl || pathname === taskCompletePath ? ("") : (<SliderStatus step={5} value={statusRng} />)} */}
              {pathname === eligibleStatusPath || pathname === taskCompletePath ? ("") : (<SliderStatus step={5} value={statusRng} />)}

            </div>
          </Suspense>
          <form>
            <FormSection name="eligibilityCheck">
              <Suspense fallback={<div>Loading ...</div>}>
                <Switch>

                  <Route exact path={[`${url}`, `${url}/lanPincodeEmail`]} render={() => <Welcome />} />
                  <Route exact path={loanTypeSelect} render={() => <LoanType foreClouserData={existingCustForeClouser} propertyCount={propertyCount} {...props} />} />
                  <Route path={`${path}/noOfTenants`} render={() => <NumberOfTenants callBackFun={navigateNextComponent} label={numberOfTenants} name={`property_noOfTenants_${propertyCount}`} />} />
                  <Route path={`${path}/businessStructure`} render={() => <BusinessType variableName={'businessStructure'} />} />
                  {requiredLoanAmt.map((pathName: string) => <Route path={pathName} key={pathName} render={() => <RequiredLoadAmound propertyCount={propertyCount} />} />)}
                  {/* <Route path={`${path}/PurposeOfYourLoan`} component={PurposeOfYourLoan} /> */}
                  {/* <Route path={`${path}/mainSector`} component={MainBusinessSector} />
                  <Route path={`${path}/specificSector`} component={SpecificBusinessSector} /> */}
                  <Route path={`${path}/howOldYourBusiness`} component={HowOldYourBusiness} />
                  <Route path={`${path}/averageTurnOver`} component={MonthyTurnOver} />
                  <Route path={[`${path}/requiedLoanAmound`, `${path}/requiredLoanForRejectCase`,]} component={RequiredLoadAmound} />
                  {/* <Route path={`${path}/preferredEmi`} component={PreferedMonthlyEmi} /> */}
                  <Route path={`${path}/ownerPanCardNumber`} component={OwnernamePanNumber} />
                  {/* <Route path={`${path}/property_coOwnersCount`} render={() => <CountIncreaseBtn formValue={customeGet(form, 'eligibilityCheck.values.eligibilityCheck', null)} dontHaveBtn={true} count={propertyCount} />} /> */}
                  {/* <Route path={`${path}/property_pincode`} render={() => <DashedInputValue formValue={customeGet(form, 'eligibilityCheck.values.eligibilityCheck', null)} minLength={6} flowCnt={propertyCount} />} /> */}
                  {LapCardPath.map((path: string,) => <Route path={path} key={path} render={() => <LapCardComponent callBackFunction={spokeDetailsUpdateHandler} propertyCount={propertyCount} />} />)}
                  <Route
                    exact
                    path={eligibilityLastPage}
                    render={() => <EligibilityStatus />}
                  />
                  <Route path={taskCompletePath} component={TaskCompletionSteps} />
                  <Route path={[`${path}/applicationRejectedByPropertyValuation`, `${path}/applicationRejected`]} render={() => < KycSuccessAndFailure apiFailed={"Rejected"} />} />
                  {/* exiting customer routers */}

                  <Route
                    path={welcomeExistCustPath}
                    render={() => <WelcomeExistingCustomer parentProps={props} />}
                  />
                  <Route path={foreClosurePath} component={ForeCloseDetails} />
                  <Route
                    path={`${path}/exitingCustomerCheck`}
                    render={() => (
                      <KycVerification successTickMark={true} currentStage={"Existingeligibility"} />
                    )}
                  />
                  <Route
                    path={businesDetailspath}
                    render={() => <VerifyBusinessDetails toggleModal={(val: boolean) => setModalOpen(val)} />}
                  />
                  <Route path={`${path}/machineTypeQuotation`} render={() => <WhatisYourTypeOfMachine Language={selectLanguage.valueInfo.currentLanguage} callBack={(v: param) => quotationSelection(v)} />} />
                  <div className="md-height welcom_wraper sm-mobileView fitMblView">
                    {EligibilityCheckFields(url, propertyCount).map((items) => {
                      let { names, isRequired, component, buttonRange, backBtn, path_name } = items;
                      return <Route exact key={path_name} path={path_name} render={() => {
                        debounceMethod({
                          callBack: function () {

                            const formVal = customeGet(form, 'eligibilityCheck.values.eligibilityCheck', null);
                            const errorObj = customeGet(form, 'eligibilityCheck.syncErrors.eligibilityCheck', null);
                            if (path_name.endsWith('/emailAddress') && getFieldValues(formVal, 'emailAddress') !== '') isRequired = true;
                            if (path_name.endsWith('/memorandomDetails')) {
                              const optedForMoratorium = getFieldValues(formVal, 'optedForMoratorium')?.toLowerCase() === 'yes';
                              names = optedForMoratorium ? ['optedForMoratorium', 'optedMoratoriumInDays'] : ['optedForMoratorium'];
                            }
                            const isValidPage = (!isRequired && (!errorObj || names.every(varName => !errorObj.hasOwnProperty(varName)))) || (formVal && names.every((varName: string) => formVal[varName] && formVal[varName].value && (!errorObj || !errorObj.hasOwnProperty(varName))))
                            if (props.containerState.nextBtn !== isValidPage) dispatch(containerStatus(backBtn, buttonRange, isValidPage));
                            if (path_name !== webLast_accessed_screen) dispatch(webLastAccessedScreen(path_name, ''))
                            if (isValidPage) {
                              let variables: any = {}
                              let oldVariable: any = {};
                              let compareNewVal: any = {};
                              names.forEach((v: any) => {
                                let type = formVal[v] && formVal[v].type.toLowerCase();
                                let value = getFieldValues(formVal, v)
                                variables[v] = { type: ['string', 'json'].includes(type) ? type : 'string', value, valueInfo: {} }
                                oldVariable[v] = processVariableUpdateList[v] && processVariableUpdateList[v].value;
                                compareNewVal[v] = value;
                              })
                              if (JSON.stringify(oldVariable) !== JSON.stringify(compareNewVal)) {
                                if (!getFieldValues(formVal, 'emailAddress') && path_name.endsWith('/emailAddress')) {
                                  names.forEach((item) => variables[item] = { type: 'string', value: '', valueInfo: {} })
                                  sectionpopulatore("eligibilityCheck", { ...variables }, props);
                                }
                                dispatch(eligibilityProcessVarUpdate('', variables, ''));
                              }
                            }
                            return;
                          }, delay: 250
                        })
                        return component.map(cName => <DynamicFields key={cName} fieldType={cName} {...props} />)
                      }} />
                    })}
                  </div>
                  <Redirect to="/eligibilityCheck" />
                </Switch>
              </Suspense>
            </FormSection>
          </form>
        </div>
        {hideFooter ? null : <Suspense fallback={<div>Loading ...</div>}>

          <div className={`button_control_wraper ${statusAndNextHide} ${backBtnCenter}`}>
            <div className={`back_button_wraper ${hideBackButton}`}>
              {" "}
              <BackButton text={backBtnPathArr.includes(pathname) ? true : false} back={goBackHandler} />
            </div>
            <div className={`status_slider status_slider_bottom_responsive ${tempHide}`} id={eligibilityStatusHideBtn}>
              {statusBar.includes(pathname) ? ("") : (<SliderStatus step={5} value={statusRng} />)}
            </div>
            <div className={`nextArrowBtn ${centerAlign} ${tempHide} ${hideNextButton}`} tabIndex={1}>
              <Button
                name={nextBtnTxt}
                color={props.containerState.nextBtn ? false : true}
                forawardArr={nextBtnTxt === 'Accept' ? false : true}
                appStart={navigateNextComponent}
                loadingNextBtn={loadingBtn}
              />
            </div>

            <div></div>
          </div>
        </Suspense>}
        {/* modal window open when eligibilitycheck api call */}
        <Suspense fallback={<div>Loading ...</div>}>
          {ModalOpen ? (
            <ModalWindow closeModal={() => setModalOpen(!modalChildren)} spinner={modalChildren ? null : <Spinner />}>
              {modalChildren && quotationSelectNoCard({ text: assetPurchase ? assetPurchase?.quotationNoTxt : '', callBack: quotationPopupModal })}
            </ModalWindow>
          ) : (
            ""
          )}</Suspense>
      </div>
    </>
  );
};

// getting values

const mapStateToProps = (state: any) => {
  return {
    containerState: state.eligibilityContainer,
    eligibilitCheckData: state,
    formValue: getFormValues("eligibilityCheck")(state),
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    eligibilityCheckState: (status: any) => dispatch(eligibilityCheckStatus(status)),
    taskStepCompleteStatus: (stepNum: any, value: any) => dispatch(taskStatusStep(stepNum, value)),
    specialCaseHandler: (status: any) => dispatch(specialBusinessCase(status)),

    duplicateValActionCreator: (val: any, varName: string) =>
      dispatch(duplicateValuesCheck(val, varName)),
    existingCustomerValueActionCreator: (value: any) => dispatch(existingCustomerValues(value)),
  };
};
let connectWraper = connect(mapStateToProps, mapDispatchToProps)(EligibilityCheck);

//redux form
const eligibilityCheckWraper = reduxForm({
  form: "eligibilityCheck",
  destroyOnUnmount: false,
})(connectWraper);
export default eligibilityCheckWraper;
