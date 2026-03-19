import React, { useContext, useEffect, useState, useRef } from "react";
import BackButton from "../../Helper/BackButton/BackButton";
import Button from "../../Helper/Button/Button";
import Header from "../../Helper/header/Header";
import OtpInput from "react-otp-input";
import {
  getOtp,
  verifyOtp,
  getBusinessId,
  startInstance,
  startTaskUrl,
  getCurrentTask,
  getAllValuesForParticularInstance,
  formSixtyTemplate,
  ovdDeclarationUrl,
  addressDocTemplate,
  playStoreUser, pushDataDW, digitalLoan,
  // authentication
} from "../../../constant/Api";
import { api, isStaging as IsStaging, serviceApi } from "../../../baseUrl/baseUrl";
import "./Opt.css";
import ModalWindow from "../../../Modal/Moda";
import Spinner from "../../Helper/spinner/Spinner";
import { message } from "antd";
import setAuthTokeHeaders, { setAuthTokeHeadersAndExecutionID, setCustomHeader } from "../../../baseUrl/setHeader";
import axios from "axios";
import {
  starTaskData,
  startApplicationLocation,
  startInstanceId,
  isExistingUserMobileNumberActionCreator,
  customEventLoggerUpdate,
  setInstanceIdFromDecisionLink,
  discondinueCustomerValue,
  authTokenExpire,
  auditLogsData,
  resendOtpLimit,
  kinaraPhoneDedupe,
  locationData,
  globalCurrentStage,
  webLastAccessedScreen, resetLogRegStateAction
} from "../../../store/actions/loginRegister";
import { connect, useDispatch, useSelector } from "react-redux";
import {
  a8DedupeCheckApi,
} from "../../../customeHooks/lastAccessScreen/dedupeCheck";
import { useLoginRegPage, useMainApplicantMapingValues } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import {
  a8DedupeProcessVariableUpdate,
  allProcessVarUpdateHandler,
  applicantId,
  getApiErrorResponse,
  getCurrentAppStatusHandler,

  isMobileDevice,
  leadFirstHit,
  sectionpopulatoreOutSideForm
} from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";

import {
  currentForm,
  getAllExistingVariable,
  IsJsonString,
  totalAddrDecCntAck,

} from "../../../store/actions/loanApprovalActionCreator.js";
import { initialize, reset, change } from "redux-form";
import { CustomEventLogger, documentUploadCustomeEventLogger } from "../../../CustomEventLogger/CustomEventLogger";
import KycSuccessAndFailure from "../../BusinessDetails/kycSuccessAndFailure/kycSuccessAndFailure";
import { applicationIDStore, eligibilityProcessVarUpdate, existingCustomerEligibleFailue, resetEligibilityStateValue } from "../../../store/actions/EligibilityCheck";
import { duplicateValuesCheck, resetMainAppstateVal } from "../../../store/actions/mainApplicantActionCreator";
import { coApplicantExistingCustomer, /* coApplicantHighmark, serlockReport, */ resetCoAppStateVal } from "../../../store/actions/coApplicantActionCreator";
import { processVariableUpdate } from "../../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
import Recaptcha from 'react-recaptcha';
import { addMobileCssStyles, adjustEventLogging, setExternalData } from "../../../chatBot";
import { declarationLastPage, ovdDeclarionPayload, formSixtyUpdate, generateDynamicPayload } from "../../LoanApproval/Nominee/DeclarationForm";
import { customeGet, resetStoreVal } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import CoAppContext, { localStorageAuth, localStoreAvailable, setGlobalAuth } from "../../../Context/CoAppContext";
import { isLocationEnable } from "../../IncomeVerification/Helper/helper";
import { getProcessVariable, isApplicationRejected, getEntityId } from "../../BillDiscounting/commonMethod";
import { formatDateValue } from "../../Helper/helperMethod";

// import { eligibilityProcessVarUpdate } from "../../../store/actions/EligibilityCheck";

interface Props {
  history: any;
  getInstanceID: any;
  appStartLocation: any;
  startInstanceData: any;
  startInstanceID: any;
  stateValues: any;
  resetForm: any;
  setInstanceIdFromDecisionLink: any;
  isExistingMobileNumberActionCreator: any;
  getAllExistingVariable: any;
}

function errorMessage(error: any) {
  return error.message ? error.message : error;
}
const Otp = (props: Props) => {
  //getting mbl number form mobile number component via histroy props

  const {
    history,
    appStartLocation,
    startInstanceData,
    startInstanceID,
    stateValues,
    setInstanceIdFromDecisionLink,
    resetForm,
    isExistingMobileNumberActionCreator,
    getAllExistingVariable
  } = props

  const isStaging = IsStaging;

  const loanApproval = useSelector((state: any) => state.loan);
  const coAppData = useSelector((state: any) => state.coApplicant);
  const [HeaderLabel, setHeader] = useState('')
  const pathName = history.location.pathname;
  const context = useContext(CoAppContext)
  const declarationPages = ['/coApp-otp-verify', '/enter-mainAppOvd-otp', 'coApp-otp-verify-addressDec', '/digitalForm/otp-verify']
  const coAppOtp = declarationPages.includes(history.location.pathname) ? true : false;
  let getValues = stateValues.mobileNumber.value;
  let { isExistingMobileNumber, webLast_accessed_screen, campaign } = stateValues;
  const getCampaignVal = IsJsonString(campaign.value) ? JSON.parse(campaign.value) : campaign.value;


  let mobileNumber = getValues ? getValues.toString() : "";
  let getFormType = '';
  let coAppOtpVerify = '';
  if (['/enter-mainAppOvd-otp', 'coApp-otp-verify-addressDec'].includes(history.location.pathname)) mobileNumber = loanApproval.existingValues.mobileNumber.value;
  else if (loanApproval && loanApproval.existingValues && coAppOtp && pathName !== '/digitalForm/otp-verify') {
    const { currentDecForm } = loanApproval;
    const nextPathKey = Object.keys(currentDecForm);
    const value = nextPathKey[0]
    getFormType = value;
    if (value) mobileNumber = loanApproval.existingValues[`${value}_mobileNumber`].value;
  }
  if (history.location.pathname.includes('/coApplicants/otpVerify')) {
    const custType = coAppData.coAppCount || (customeGet(coAppData, 'coAppProcessVarList.CoApp_Family.CoApp_Family_mobileNumber', null) ? '_Family' : 1);
    mobileNumber = customeGet(coAppData, `coAppProcessVarList.CoApp${custType}.CoApp${custType}_mobileNumber.value`, 'Number Not found')
    if (mobileNumber !== 'Number Not found') coAppOtpVerify = `CoApp${custType}`;


  }
  const params = new URLSearchParams(history.location.search);
  if (!mobileNumber && !params) {
    history.push("/");
  }

  // mobileNumber = 9672255333;

  //state for optValues
  const [otpVal, setoptVal] = useState<any>({ otp: "" });

  //confirm button enable disable state
  const [DisableButton, setDisableButton] = useState(true);

  //modal window open
  const [OpenModal, setOpenModal] = useState(false);

  //location error

  //set page title
  const { confirmOtpHeader, verifyProceed, resendOtp, values, otpSendTo, digitalForm, loanAppFormConsent } = useLoginRegPage();

  //dedupe api failure
  const [dedupeApiFailure, setdedupeApiFailure] = useState(false);
  const [rejected, setrejected] = useState(false)

  const [idFromDecisionLink, setIdFromDecisionLink] = useState(false)

  const [numberFromDesicionLink, setNumberFromDesicionLink] = useState<any>("")

  const [processId, setProcessId] = useState<any>("");

  const [clickResendOtp, setclickResendOtp] = useState(false);
  // vulnerabilty check
  const [isHuman, setisHuman] = useState(false);
  const [applicationSrc, setapplicationSrc] = useState('');
  const [appId, setAppId] = useState('');
  const [position, setPosition] = useState<any>({})






  //reset recaptcha
  let resetCaptch: any = useRef(null);
  const { loginRegister, incomeVerification }: any = useSelector((state: any) => {
    return {
      loginRegister: state.loginReg,
      incomeVerification: state.incomeVerification

    }
  });
  const eligibilityCheck = useSelector((state: any) => state.eligibilityContainer)
  const { totalAddrDecCnt } = loanApproval;
  const { logInRegDetails, location } = loginRegister;
  useEffect(() => {
    const notHuman = mobileNumber === '9999999999' || isStaging;
    if (eligibilityCheck && eligibilityCheck.applicationId) setAppId(eligibilityCheck.applicationId);
    if (history.location.pathname.includes('/coApplicants/otpVerify')) setHeader('Co-Applicant OTP Verification');
    if (history.location.pathname === '/digitalForm/otp-verify') setHeader(digitalForm)
    if (coAppOtp || coAppOtpVerify) {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      if (notHuman) setisHuman(true)
      let sendOtp = setTimeout(() => { if (mobileNumber !== '9999999999') ResendOtp(); }, 2000);
      return () => clearTimeout(sendOtp)
    }

    setapplicationSrc(logInRegDetails.source === 'mobile' ? "Customer Mobile App" : "Customer Web App")

    if (params.get("proccessInstanceId") !== undefined && params.get("proccessInstanceId") !== null && params.get('mobileNumber') !== null) {

      const idFromLink = params.get("proccessInstanceId");
      const linkPhoneNumber = params.get('mobileNumber');
      localStorage.clear();
      setIdFromDecisionLink(true);
      setNumberFromDesicionLink(linkPhoneNumber)
      setProcessId(idFromLink);
      ResendOtp()
    } else {
      setIdFromDecisionLink(false);
    }
    if (notHuman) setisHuman(true)
    setdedupeApiFailure(false);
    if (pathName !== "/enter-otp") dispatch(webLastAccessedScreen(pathName, pathName === "/coApp-otp-verify" ? context.currentCoAppCount : ''))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coAppOtpVerify]);

  const dispatch = useDispatch();
  //update otp func
  const updateOtp = (otp: any) => {
    setoptVal({ ...otp, otp });
  };

  // back to mobile number component
  const BackToMobileNumber = () => {
    if (loanApproval.declaration && history.location.pathname !== '/digitalForm/otp-verify') {
      const { declaration, currentDecForm } = loanApproval;
      const nextPathKey = Object.keys(currentDecForm);
      const value: any = nextPathKey[0]

      if (declaration[value]) {
        const prevVal = declaration[value];
        history.push(`${prevVal[prevVal.length - 1]}`);
        dispatch(currentForm({ [value]: prevVal[prevVal.length - 1] }));
        return
      }
    }
    history.goBack();
  };


  if (otpVal.otp.length === 6 && DisableButton) {
    setDisableButton(!DisableButton);
    window.scroll({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }

  if (otpVal.otp.length < 6 && !DisableButton) {
    setDisableButton(true);
  }

  async function ResendOtp() {
    if (pathName === '/enter-otp') {
      adjustEventLogging({ eventName: 'get_otp', eventType: 'Click', dispatch })
    }
    dispatch(resendOtpLimit(1))
    setclickResendOtp(false)
    if (mobileNumber) {
      try {
        let number = parseInt(mobileNumber);

        let response;
        if (pathName === '/digitalForm/otp-verify') {
          response = await serviceApi({
            method: 'POST',
            url: digitalLoan,
            data: {
              "mobileNumber": number,
              "lafUrl": incomeVerification.digitalFormUrl,
              "application_Id": eligibilityCheck.applicationId
            }

          })
          console.log(response)
        } else {
          response = await serviceApi({
            method: "post",
            url: `${getOtp}`,
            data: { mobile: `${number}` },
          });

        }
        if (response && response.data.status) {
          message.success("OTP sent successfully");
        } else message.info(response.data.message)
      } catch (error) {
        console.log(errorMessage(error))
      }
    }
  };


  //address proof declation 
  async function addressDeclationFlow() {
    // `${custType}_appAddrConsentGenerated`;
    const { coAppCount: custType, totalAddrDecCnt, existingValues } = loanApproval;
    const payload = totalAddrDecCnt.map((value: any) => generateDynamicPayload(existingValues, value));

    const addressDocResp = await serviceApi.post(addressDocTemplate, payload);
    if (addressDocResp.data.status) {


      const commonData = {
        [`${custType}_consentAcknowledged`]: { value: true, valueInfo: {}, type: 'Boolean' },
        [`${custType}_consentOtpVerified`]: { value: true, valueInfo: {}, type: 'Boolean' },
        [`${custType}_consentDataValidated`]: { value: true, valueInfo: {}, type: 'Boolean' },
        [`${custType}_consentMobileOTP`]: { value: otpVal.otp, valueInfo: {}, type: 'string' },
      }
      const updateVar = await allProcessVarUpdateHandler(loginRegister.setInstanceIdFromLink, commonData);
      if (updateVar) {
        const resp = await declarationLastPage(loanApproval, history); if (!resp) setOpenModal(false)
      }

    }
  }


  //ovd and form sixty flow for applicant and co applicant
  async function addressDeclation() {
    try {

      const { declaration, currentDecForm, coAppCount: custType, existingValues, } = loanApproval;
      const nextPathKey: any = Object.keys(currentDecForm);
      const value: any = nextPathKey[0]
      const findPath = nextPathKey && Object.values(currentDecForm).length && currentDecForm && currentDecForm[value] && currentDecForm[value].length && declaration[value].indexOf(currentDecForm[nextPathKey[0]]);
      if (history.location.pathname === '/coApp-otp-verify-addressDec') {
        addressDeclationFlow();
        return;
      }
      if (history.location.pathname === '/digitalForm/otp-verify') {
        const digitalFormVariables = {
          "Applicant_loanConsentOtpVerified": { value: true, type: "Boolean", valueInfo: {} },
          "Applicant_loanConsentMobileOTP": { value: otpVal.otp, type: "String", valueInfo: {} },
          "loanFormGenerated": { value: true, type: "Boolean", valueInfo: {} },
          "Applicant_loanConsentAcknowledged": { value: true, type: "Boolean", valueInfo: {} },
          "Applicant_loanConsentDataValidated": { value: true, type: "Boolean", valueInfo: {} },
        }
        const updateVar = await allProcessVarUpdateHandler(loginRegister.setInstanceIdFromLink, digitalFormVariables);
        if (!updateVar) { setOpenModal(false); return message.info('Something went wrong please try again'); }
        const submitFrmResponse = await declarationLastPage(loanApproval, history, true);
        if (!submitFrmResponse) setOpenModal(false)
        return;
      }

      if (custType) {
        // const { instanceID, locationData  = loginRegister;
        const currentType = Object.values(declaration[custType]);
        let fomr60yload: any = {}, ovdPayload: any = {};
        if (currentType.includes('/mainAppOvdDeclaration') || currentType.includes('/coApplicantOvdDeclaration')) {
          const reqPayload = await ovdDeclarionPayload(existingValues, custType, false)
          const ovdResp = await serviceApi.post(ovdDeclarationUrl, reqPayload);
          if (!ovdResp.data.status) { return message.info('Something went wrong please try again') }
          ovdPayload = {
            [`${custType}_ovdConsentGenerated`]: {
              value: true,
              valueInfo: {}, type: 'Boolean'
            }
          }
        }

        if (currentType.includes('/formSixty')) {
          const response: any = await formSixtyUpdate(existingValues, loginRegister);
          const formSixtyResp = await serviceApi.post(formSixtyTemplate, { ...response })
          if (!formSixtyResp.data.status) { return message.info('Something went wrong please try again') }
          fomr60yload = {
            [`${custType}_form60ConsentGenerated`]: {
              value: true,
              valueInfo: {},
              type: 'Boolean'
            }
          }
        }
        const commonData = {
          [`${custType}_consentAcknowledged`]: { value: true, valueInfo: {}, type: 'Boolean' },
          [`${custType}_consentOtpVerified`]: { value: true, valueInfo: {}, type: 'Boolean' },
          [`${custType}_consentDataValidated`]: { value: true, valueInfo: {}, type: 'Boolean' },
          [`${custType}_consentMobileOTP`]: { value: otpVal.otp, valueInfo: {}, type: 'string' },
          ...ovdPayload,
          ...fomr60yload
        }
        const updateVar = await allProcessVarUpdateHandler(loginRegister.setInstanceIdFromLink, commonData);
        if (!updateVar) return message.info('Something went wrong please try again')
        if (findPath !== -1 && currentDecForm[nextPathKey] && currentDecForm[nextPathKey].length && declaration[value] && declaration[value].length) {
          history.push(`${currentDecForm[value]}`)
          return
        } else {
          let addressDeclation: any = []
          Object.keys(declaration).map((value: any) => {
            if (declaration[value].includes('/addressDeclaration')) return addressDeclation.push(value); return '';
          })

          if (addressDeclation.length) {
            dispatch(totalAddrDecCntAck(addressDeclation));
            history.push('/coApp-otp-verify-addressDec');
            return;
          } else {

            const resp = await declarationLastPage(loanApproval, history); if (!resp) setOpenModal(false)
          }
        }


        // currentForm

      }
    } catch (error) {
      console.log(errorMessage(error))
      return message.info('Something went wrong please try again');

    }



  }

  function updateOtpVariable(otp: any) {
    if (coAppOtpVerify) {
      const otpVariable = {
        [`${coAppOtpVerify}_mobileOtpVerified`]: { type: 'boolean', value: true, valueInfo: {} },
        [`${coAppOtpVerify}_mobileNumber_OTP`]: { type: 'String', value: otp, valueInfo: {} },
      }
      dispatch(coApplicantExistingCustomer('', otpVariable, '', coAppOtpVerify))

      history.push('/coApplicant/coApplicantEducationStatus'); return;
    }
  }


  async function verifyCoApplicantDocumentOtp(otp: any) {
    const { existingValues } = loanApproval;
    if ((!existingValues.hasOwnProperty('CoApp_Family_panCardVar') && 'CoApp_Family_mobileNumber' in existingValues) || (getFormType && !existingValues.hasOwnProperty(`${getFormType}_panCardVar`))) {
      //form 60 logic
      const data = {
        form60_mobileOTP: { 'value': otp, type: 'String', valueInfo: {} },
        consent_form60_Verified: { 'value': true, type: 'Boolean', valueInfo: {} }
      }
      await allProcessVarUpdateHandler(loginRegister.setInstanceIdFromLink, data)
      // formSixtyHandler();
      addressDeclation()
      return;
    } else return addressDeclation()
  }

  //verify otp
  const VerifyOtp = async (locationInfo: any) => {
    try {
      let { otp } = otpVal;
      setisHuman(false);


      if (otp.length === 6) {
        if (pathName === '/digitalForm/otp-verify') mobileNumber = "91" + mobileNumber
        if (isStaging && coAppOtpVerify) return updateOtpVariable(otp)
        if (isStaging && coAppOtp) return verifyCoApplicantDocumentOtp(otp)


        api
          .post(['9999999999'].includes(mobileNumber) || isStaging ? playStoreUser : `${verifyOtp}`, { mobileNumber, otp, })
          // .post(authentication,{username:"superAdmin",password:'a8Passw0rd!'})
          .then(async (response: any) => {
            if (response.data && (response.data.authToken || response.data.data)) {
              response = response.data.authToken ? response : response.data;
              let { authToken, expireDate } = response.data;
              if (coAppOtpVerify) return updateOtpVariable(otp)
              if (coAppOtp) return verifyCoApplicantDocumentOtp(otp)
              if (localStoreAvailable()) localStorage.setItem("token", authToken);
              else setGlobalAuth(authToken);
              setAuthTokeHeaders(authToken);
              await setAuthTokeHeadersAndExecutionID(authToken, '', applicationSrc, '')
              dispatch(authTokenExpire(expireDate))
              if (idFromDecisionLink === true) {

                setInstanceIdFromDecisionLink(processId.trim());
                startInstanceID(processId.trim());
                let fetched = await api.get(`${getAllValuesForParticularInstance(processId.trim())}`);
                if (fetched) {
                  if (fetched.data.mobileNumber !== undefined) {
                    if (numberFromDesicionLink === fetched.data.mobileNumber.value) {
                      getAllExistingVariable(fetched.data);
                      if (fetched.data.businessType && fetched.data.businessType.value) dispatch(eligibilityProcessVarUpdate('bsuinessType', fetched.data.businessType.value, 'String'))
                      let getTask = await api.get(getCurrentTask(processId.trim()));
                      if (getTask.data !== undefined && getTask.data.length !== 0) {
                        if (getTask.data[0].taskDefinitionKey === "CustomerApproval") {
                          history.push("/approvedLoanCard");
                        } else if (getTask.data[0].taskDefinitionKey === "PreDisbursementQuestionnaire") {
                          history.push("/mainCoEmail")
                        } else if (getTask.data[0].taskDefinitionKey === "CustomerFinalApproval") {
                          history.push("/indexLoanSanction")
                        } else {
                          history.push("/noTask")
                        }
                      }
                    } else {
                      history.push("/")
                    }
                  }

                }


              } else {
                if (isExistingMobileNumber !== mobileNumber || ['9999999999'].includes(mobileNumber)) {
                  isExistingMobileNumber && await resetForm();
                  await resetStoreVal({
                    dispatch,
                    resetLogRegStateAction,
                    resetMainAppstateVal,
                    resetEligibilityStateValue,
                    resetCoAppStateVal

                  })

                  isExistingMobileNumberActionCreator(mobileNumber);

                  //check a8 dedupe
                  await isExistingCustomer(locationInfo, false);

                } else {
                  const { instanceID, locationData, kinaraDedupeVerify } = loginRegister;
                  if (webLast_accessed_screen && kinaraDedupeVerify) {
                    let appStatus = await getCurrentAppStatusHandler(customeGet(eligibilityCheck, 'applicationId', null));
                    if (appStatus && appStatus.state === "ACTIVE") {
                      // const getVariables: any = await getProcessVariable(String(instanceID));
                      // const existData = await getVariables || {};
                      // const stageCheck = ["Applicant Screening Inputs", "Call Center Screening"].includes(existData?.currentStage['value'])
                      // : history.push(webLast_accessed_screen);
                      await isExistingCustomer(locationInfo, true)
                    }
                    else if (appStatus && appStatus.state === "COMPLETED") {
                      isExistingMobileNumber && await resetForm();
                      await resetStoreVal({
                        dispatch,
                        resetLogRegStateAction,
                        resetMainAppstateVal,
                        resetEligibilityStateValue,
                        resetCoAppStateVal

                      })

                      isExistingMobileNumberActionCreator(mobileNumber);

                      //check a8 dedupe
                      await isExistingCustomer(locationInfo, false);
                    }
                    else if (isExistingMobileNumber === mobileNumber && instanceID && locationData) await isExistingCustomer(locationInfo, true);
                    else await isExistingCustomer(locationInfo, false)
                  }
                  else if (isExistingMobileNumber === mobileNumber && instanceID && locationData) await isExistingCustomer(locationInfo, true);
                  else if (isExistingMobileNumber === mobileNumber && (!instanceID || !locationData)) await isExistingCustomer(locationInfo, false);
                  else applicationInProgressState();
                }
              }
            }
          })
          .catch((err) => {
            console.log(err && err.response ? err.response.data.message : 'error')
            let errorResponse: any = customeGet(err, 'response.data.message', null) || { 'message': 'Something went wrong please try again' };
            setOpenModal(false);
            setoptVal({ otp: "" });
            if (IsJsonString(errorResponse)) errorResponse = JSON.parse(errorResponse);
            let maxLimitEx = errorResponse.message === 'Max limit reached for this otp verification' ? true : false;
            if (maxLimitEx) setclickResendOtp(true);
            if (clickResendOtp || maxLimitEx) resendToast();
            else if (errorResponse.message === "OTP not match") message.error("Invalid OTP please try again !");
            else message.info(errorResponse.message)
          });


      }
    } catch (error) {
      console.log(error)
    }
  };

  //get latitude and longitude locality
  const getLatLongLocality = async () => {
    try {


      // if (history.location.pathname === '/enter-otp') adjustEventLogging({ eventName: 'confirm_otp', eventType: 'Click' })

      if (clickResendOtp) return resendToast();
      if (!isHuman) return '';
      setOpenModal(true);
      if (!dedupeApiFailure && mobileNumber !== '9999999999' && !isStaging) { resetCaptch?.current?.reset(); }
      if (position && position?.coords) startApplication(position)
      else {
        isLocationEnable(
          navigator.geolocation.getCurrentPosition((position: any) => {
            startApplication(position)
          }, errorHandler, {
            enableHighAccuracy: true,
            maximumAge: Infinity,
            timeout: 7000
          }), errorHandler
        )
      }
    } catch (error) {
      setOpenModal(false);
      console.log(errorMessage(error))
      return null;
    }
  };


  async function startApplication(position: { coords: any, timestamp: string }) {
    let {
      coords: { latitude, longitude, altitude, accuracy, speed },
      timestamp,
    } = position;
    if (latitude && longitude) {
      let locality = await findLocality(latitude, longitude);

      let locationInfo: any = {
        latitude,
        longitude,
        locality,
        accuracy,
        altitude,
        speed,
        timestamp,
      };
      return dedupeApiFailure ? isExistingCustomer(locationInfo, true) : VerifyOtp(locationInfo);
    } else {
      message.error('Unable to get location. Please enable location access in your browser settings');
      setOpenModal(true);
    }

  }


  // location unable to find


  function errorHandler(error: any) {
    setOpenModal(false);
    const getErrorMsg = errorMessage(error)
    let infoMsg = getErrorMsg ? getErrorMsg.toLowerCase().includes('time') ? 'Can not get your location try again.' : getErrorMsg : '';
    message.info(infoMsg || 'Unable to get location. Please enable location access in your browser settings')
  }

  //find locality using latitu and logitute

  async function findLocality(latitude: any, longitude: any, makeApiCall = '') {
    try {
      if (location && !makeApiCall) return location;
      let localityResp = await axios.get(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=eng`);

      let { locality } = await localityResp.data;
      //store values redux store
      appStartLocation(locality);

      return locality;
    } catch (error) {
      setOpenModal(false);

    }
  }


  function applicationInProgressState() {
    history.push('/application-processing')
    setdedupeApiFailure(true);
    setOpenModal(false);
    return;
  }
  async function getApplicationIdHandler(procVar: any, params?: { startNewApp: boolean }) {
    try {
      const getExistAppId = params?.startNewApp ? '' : (customeGet(procVar, 'application_Id.value', null) || (isExistingMobileNumber === mobileNumber ? eligibilityCheck?.applicationId : ''));
      let applicationId = getExistAppId || await applicantId();
      if (!applicationId) return applicationInProgressState();
      setAppId(applicationId)
      dispatch(applicationIDStore(applicationId));
      setExternalData(applicationId, dispatch)
      return applicationId;
    } catch (error) {
      return false;
    }
  }

  async function startNewFlow({ instanceID, isVerifyKinara, locationInfo, locationData, procVar = {} }: any) {
    let getidResp: any; let applicationId: any;
    const {
      latitude, longitude, locality, accuracy, altitude, speed, timestamp
    } = locationInfo;
    let data = updateLocationData(latitude, longitude, locality, timestamp, accuracy, altitude, speed, 'new',)
    const returnUser = instanceID && procVar.hasOwnProperty("StartprocessGeolocation")
    if (returnUser) {
      getidResp = { insId: instanceID, data: locationData }
      applicationId = await getApplicationIdHandler(procVar, { startNewApp: false });
      if (!applicationId) {setOpenModal(false); return null;}

    } else {
      applicationId = await getApplicationIdHandler(procVar, { startNewApp: true });
      if (!applicationId) {setOpenModal(false); return null;}
    }
    if (!returnUser) {
      getidResp = await generateIdAndGetLocation(locationInfo, '');
      if (!getidResp) {setOpenModal(false);message.error("Unable to create application please try again."); return null;}
    }
    allProcessVarUpdateHandler(getidResp.insId,{
      mobileNumber: { type: "String", value: mobileNumber },
      application_Id: { type: "String", value: applicationId, valueInfo: {} },
      ApplicationStatus: { type: "String", value: "In-Progress", valueInfo: {} }
    })

    //******** first hit api integrate here start ********
    const firstHit_resp: any = await leadFirstHit({
      formValues: {
        mobileNumber: { value: mobileNumber, type: "string" },
        application_Id: { value: applicationId, type: "string" },
        panCardNumber: { value: '', type: "string" },
        employeeCode: { value: '', type: "string" },
        StartprocessGeolocation: { value: data.variables.StartprocessGeolocation.value, type: "string" },

      }, custType: "Applicant", entity: 'Individual'
    })
    const checkSource = customeGet(firstHit_resp, 'data.source', null);
    if (checkSource === 'KinaraWeb') return applicationInProgressState();
    if (!firstHit_resp || !firstHit_resp.status) {
      let processVariables: any = {};
      let errorObj: any = getApiErrorResponse(firstHit_resp);
      if (errorObj.flag === 'hold') return applicationInProgressState()
      setOpenModal(false);
      if (errorObj.flag === 'reject') {
        processVariables["Rejected"] = { type: "String", value: "true" }
        processVariables["RejectStage"] = { type: "String", value: "Eligibility Check" }
        processVariables["RejectStageReporting"] = { type: "String", value: "Eligibility Check" }
        processVariables["RejectedDate"] = { type: "String", value: new Date() }
        processVariables["ApplicationStatus"] = { type: "String", value: "Rejected" }
        processVariables["ApplicationRejectedBy"] = { type: "String", value: "Auto" }
        processVariables['RejectReasonObject'] = { type: 'String', value: JSON.stringify({ 'report_error_message': errorObj.errorMessage, 'report_error_obj': firstHit_resp, 'error_response_code': errorObj.code }) }
        if (customeGet(firstHit_resp, 'data.customerStatus', '') === 'Existing') dispatch(existingCustomerEligibleFailue(errorObj.errorMessage));
        // await allProcessVarUpdateHandler(instanceID, processVariables);
        // dispatch(eligibilityProcessVarUpdate('', processVariables, ''))
        setdedupeApiFailure(true);
        setOpenModal(false);
        return history.push('eligibilityCheck/eligibility-fail')

      } else {
        setdedupeApiFailure(true);
        isExistingMobileNumberActionCreator();
        message.info('Something went wrong please try again'); return '';
      }

    }
    const getCustType = customeGet(firstHit_resp, 'data.customerStatus', '');
    let firstHitProcVar: any = {
      Applicant_custEntityId: { type: "String", value: getEntityId(firstHit_resp, 'Applicant') },
      otpVerified: { type: "Boolean", value: true },
      mobileNumber: { type: "String", value: mobileNumber },
      Applicant_firstHitResp: { type: "Json", value: JSON.stringify(firstHit_resp.data) },
      customerType: { type: "String", value: getCustType === 'Existing' ? 'Existing' : 'New' },
      customerMobileNoType: { type: "String", value: customeGet(firstHit_resp, 'data.customerStatus', '') === 'Existing' ? 'Existing' : 'New' },
      showProductTypeCard: { value: getCustType !== 'Existing' ? true : false, type: 'Boolean', valueInfo: {} },
      application_Id: { type: "String", value: applicationId, valueInfo: {} },
    }
    if(firstHit_resp.data.leadId){
      firstHitProcVar["leadId"] = {type:"String", value:firstHit_resp.data.leadId };
    }
    // await dispatch(eligibilityProcessVarUpdate('', firstHitProcVar, ''));
    await mobileAndOtpPutRequest(getidResp.insId, getCustType === 'Existing' ?"exist" : 'new', firstHitProcVar);

    dispatch(kinaraPhoneDedupe(true))
    startTask(getidResp.insId, getCustType === 'Existing' ? 'Existing' : 'New', getidResp.data, applicationId, { variable: firstHitProcVar });
    //******** first hit api integrate here end ********



  }

  function customerStatus(formVal:any){
    if(formVal.hasOwnProperty('Applicant_firstHitResp')){
      const resp = typeof formVal.Applicant_firstHitResp.value === 'string' ? JSON.parse(formVal.Applicant_firstHitResp.value): formVal.Applicant_firstHitResp.value;
      return resp?.customerStatus || "New"
    } return "New"
  }


  //check if is Existing customer
  async function isExistingCustomer(locationInfo: any, isVerifyKinara?: any) {
    setOpenModal(true)
    const { locationData } = loginRegister;
    if (mobileNumber && mobileNumber.length === 10) {
      let reqBodyVal = [{ name: "mobileNumber", value: mobileNumber }];
      let response: any = await a8DedupeCheckApi(reqBodyVal);
      if (response === 'api failed') {
        setdedupeApiFailure(true);
        setOpenModal(false);
        isExistingMobileNumberActionCreator();
        message.info('Something went wrong please try again'); return '';
      }
      if (response && response.duplicateInstance) {
        let isActiveInstance = response.latestInstance && ['ACTIVE', 'COMPLETED'].includes(response.latestInstance['status']) ? response.latestInstance['id'] : false;
        if (isActiveInstance && !response.hasOwnProperty('reloginPeriodMessage')) {
          startInstanceID(String(isActiveInstance));
          let customerResp: any = await getProcessVariable(String(isActiveInstance));
          if (customerResp.applicationSource && customerResp.applicationSource.value && !["Customer Mobile App", "Customer Web App"].includes(customerResp.applicationSource.value)) {
            setOpenModal(false);
            return applicationInProgressState();
          }
          const { status, message }: { status: boolean, message: string } = isApplicationRejected(customerResp);
          if (!status && message !== 'something went wrong please try again') return applicationInProgressState();
          if (!status) return setOpenModal(false);
          if (!customerResp.hasOwnProperty('Applicant_firstHitResp')) return await startNewFlow({ instanceID: isActiveInstance, isVerifyKinara: false, locationInfo, locationData, procVar: customerResp })
          if (customerResp.hasOwnProperty('Applicant_firstHitResp') && customerStatus(customerResp) === 'Existing') return applicationInProgressState();
          if (status && message === 'allow customer to create new application') return await startNewFlow({ instanceID: '', isVerifyKinara, locationInfo, locationData })
          if (customerResp && message === 'return customer' && (response?.latestInstance?.status !== 'COMPLETED')) {
            dispatch(eligibilityProcessVarUpdate('', customerResp, ''));
            discontinueCustomer(isActiveInstance, locationInfo, customerResp);
          } else return applicationInProgressState()

          setOpenModal((Boolean(customerResp)));
        } else return applicationInProgressState()

      } else {
        await resetForm();
        await resetStoreVal({
          dispatch,
          resetLogRegStateAction,
          resetMainAppstateVal,
          resetEligibilityStateValue,
          resetCoAppStateVal

        })

        isExistingMobileNumberActionCreator(mobileNumber);

        await startNewFlow({ instanceID: '', isVerifyKinara, locationInfo, locationData })
      }
    }
  }


  ///discontinue customer info pull
  async function discontinueCustomer(insId: any, locationInfo: any, customerResp: any) {
    const stageCheck = ["Applicant Screening Inputs", "Call Center Screening"].includes(customerResp?.currentStage['value'])
    let discontinueTaskId = await api.get(getCurrentTask(insId));
    let dataObject = await discontinueTaskId.data;
    startInstanceData(dataObject[0])
    if (!stageCheck && webLast_accessed_screen) { return history.push(webLast_accessed_screen); }
    let customerData = await customerResp;


    // if (1/* discontinueTaskId && customerResp && customerData['mobileNumber']['value'] === mobileNumber && customerData['startedBy']['value'] === mobileNumber && dataObject[0].assignee === mobileNumber */) {
    if (discontinueTaskId && customerResp && customerData['mobileNumber']['value'] === mobileNumber && customerData['startedBy']['value'] === mobileNumber && dataObject[0].assignee === mobileNumber) {

      let customeEventData = ["ApplicationStatus", "customerType: customerType", "StartprocessGeolocation", "mobileNumber"];
      let customEventUpdateData: any = {}


      dispatch(applicationIDStore(customerData['application_Id']['value']));
      setExternalData(customerData['application_Id']['value'], dispatch)
      startInstanceID(insId);
      setInstanceIdFromDecisionLink(insId);
      getAllExistingVariable(customerData);
      if (customerData && customerData.businessType && customerData.businessType.value) dispatch(eligibilityProcessVarUpdate('businessType', customerData.businessType.value, 'String'))


      let { latitude, longitude, locality, accuracy, altitude, speed, timestamp } = locationInfo;

      // const appStatus = customeGet(customerData, 'ApplicationStatus.value',null) || 'New';
      // let data = updateLocationData(latitude, longitude, locality, timestamp, accuracy, altitude, speed, appStatus)

      const custType = customeGet(customerData, 'customerMobileNoType.value', 'New')
      let data = updateLocationData(latitude, longitude, locality, timestamp, accuracy, altitude, speed, custType)
      const taskDefKey = discontinueTaskId.data[0].taskDefinitionKey;
      const eventLogUpdate = await basicInformationUpdateHandler(insId, dataObject[0], custType, data, customerData['application_Id']['value'], { taskDefKey: taskDefKey, currentStage: customerData.currentStage && customerData.currentStage['value'] ? customerData.currentStage['value'] : 'Eligibility Check' });
      if (!eventLogUpdate) {
        setdedupeApiFailure(true);
        setOpenModal(false);
        isExistingMobileNumberActionCreator();
        message.info('Something went wrong please try again'); return '';
      }

      const currentStage = customerData.currentStage && customerData.currentStage['value'];

      const existCustInfo = currentStage ? currentStage.toLowerCase().replace(/[.,\s]/g, '') : ''
      const taskDefKeyVal = taskDefKey ? taskDefKey.toLowerCase().replace(/[.,\s]/g, '') : ''
      let redirectPageUrls: any = {
        customerapproval: () => history.push("/endingPage"),
        predisbursementquestionnaire: () => history.push("/mainCoEmail"),
        customerfinalapproval: () => history.push("/indexLoanSanction"),
        'existingcustomerinfo': () => {
          initialize('eligiblityCheck', { eligibilityCheck: {} });

          dispatch(eligibilityProcessVarUpdate('panCardNumber', customerData.panCardNumber.value, 'String'));
          // history.push('/eligibilityCheck/welcomeExistingCustomer');
          history.push('/application-processing')
        }
      }
      const getMethod = redirectPageUrls[taskDefKeyVal] || redirectPageUrls[existCustInfo]
      if (getMethod) return getMethod();





      // if (taskDefKey === "CustomerApproval") {
      //   history.push("/endingPage");
      //   return ''
      // }
      // if (taskDefKey === "PreDisbursementQuestionnaire") {
      //   history.push("/mainCoEmail")
      //   return ''
      // } else if (taskDefKey === "CustomerFinalApproval") {
      //   history.push("/indexLoanSanction")
      //   return ''
      // } else if (currentStage && (currentStage === "Existing Customer Info." || currentStage.includes('Existing Customer Info'))) {
      //   initialize('eligiblityCheck', { eligibilityCheck: {} });

      //   dispatch(eligibilityProcessVarUpdate('panCardNumber', customerData.panCardNumber.value, 'String'));
      //   history.push('/eligibilityCheck/welcomeExistingCustomer');
      //   return;
      // }

      let perdixStatus = ['e-stampfailed', 'e-stampcompleted', 'e-signintiated', 'e-signfailed', 'e-signpartiespending', 'e-mandateinitiated', 'e-mandatefailed', 'benificiaryfailed', 'disburmentfailed', 'disburmentcompleted'];
      const perdixStatusNewStages = ["Loan Booking Completed", "E-Stamp Initiated", "E-Stamp Failed", "E-Stamp Completed",
        "E-Sign Intiated", "E-Sign Failed", "E-Sign Completed", "E-sign parties Pending",
        "E-Mandate Initiated", "E-Mandate Failed", "E-Mandate INELIGIBLE", "Benificiary Failed",
        "Disbursement Failed", "Disbursement Failed", "Disbursement Completed", "Perdix Status"]
      // eslint-disable-next-line array-callback-return
      dispatch(eligibilityProcessVarUpdate('', customerData, ''))
      Object.keys(customerData).map((updateVariable) => {
        initialize('eligiblityCheck', { eligibilityCheck: {} });

        sectionpopulatoreOutSideForm("eligibilityCheck", updateVariable, change)

        //coapp  highmark data and sherlock data store
        // if (updateVariable.includes('CoApp')) {
        //   if (updateVariable.includes('Highmark')) {
        //     let coAppCount = 1;
        //     let baseProcVarName = updateVariable.includes('CoApp_Family') ? 'coApp1' : `coApp${coAppCount++}`;
        //     let higmarkVal = JSON.parse(customerData[updateVariable]['value'])
        //     dispatch(coApplicantHighmark(higmarkVal, baseProcVarName));
        //   }
        //   if (updateVariable.includes('Sherlock')) {
        //     let coAppCountSherlock = 1;
        //     let sherlockProcVar = updateVariable.includes('CoApp_Family') ? 'coApp1' : `coApp${coAppCountSherlock++}`;
        //     let sherlockVal = JSON.parse(customerData[updateVariable]['value']);
        //     dispatch(serlockReport(sherlockVal['RESPONSE']["SHERLOCK-REPORT"]["SHERLOCK-DETAILS"], sherlockProcVar))
        //   }
        // }

        //pancard number
        let dedupeVariables = ['panCardNumber', 'mobileNumber', 'emailAddress', 'aadharNumber', 'passportNumber', 'dlNumber', 'voterIdNumber']
        if (dedupeVariables.includes(updateVariable) && !updateVariable.includes('CoApp')) {
          let values = customerData[updateVariable]['value']
          dispatch(duplicateValuesCheck(values, updateVariable))
        }



        // if (updateVariable.includes('mobileNumber')) dispatch(duplicateValuesCheck(customerData[updateVariable]['value'], updateVariable));
        // if (updateVariable.includes('emailAddress')) dispatch(duplicateValuesCheck(customerData[updateVariable]['value'], updateVariable));
        return customeEventData.includes(updateVariable) ? customEventUpdateData[updateVariable] = customerData[updateVariable]['value'] : "";
      })
      dispatch(customEventLoggerUpdate(customEventUpdateData));
      dispatch(discondinueCustomerValue(customerData))
      if (taskDefKey === "ChooseLoanProductType") return history.push('/eligibilityCheck/lapFailfor09Stage');
      dispatch(globalCurrentStage(customerData.currentStage['value']));

      let getCurrentStateVal = currentStage?.includes('Co-Applicant') ? 'coApp' : currentStage;
      getCurrentStateVal = getCurrentStateVal?.includes('Business Screening') ? 'businessScreening' : getCurrentStateVal;
      getCurrentStateVal = taskDefKey === "RetryPerdixBDInvoiceLoan" || perdixStatus.includes(currentStage) || perdixStatusNewStages.includes(currentStage) ? 'currentStagePerdix' : getCurrentStateVal;
      const secondRedirectionPageUrl: any = {
        'Eligibility Check': () => history.push("/acknowledgement"),
        "Applicant Screening Inputs": () => history.push("/mainApplicant"),
        "Call Center Screening": () => history.push("/mainApplicant"),
        "Pre-Screening Check": () => history.push('/eligibilityCheck/customerCategory'),
        "coApp": () => history.push("/coApplicant"),
        "businessScreening": () => history.push("/businessDetails"),
        "Document Upload": () => history.push("/incomeVerification"),
        "undefinedState": () => history.push("/acknowledgement"),
        "currentStagePerdix": () => history.push("/currentStagePerdix"),

      }
      setOpenModal(false);
      const getSecRedirectPageUrl = secondRedirectionPageUrl[getCurrentStateVal] || secondRedirectionPageUrl.undefinedState;
      return getSecRedirectPageUrl()



    } else {
      if (!discontinueTaskId || !customerData) return setdedupeApiFailure(true);
      // history.push('/application-processing')
      setOpenModal(false);
      history.push('/assingedToFieldAgent')

      return;
    }
  }

  //get Business id
  const generateIdAndGetLocation = async (locationInfo: any, customerType: any) => {
    try {
      setOpenModal(true);
      let generateIdAndGetLocationRes = await api.get(getBusinessId);

      if (generateIdAndGetLocationRes.status === 200 && generateIdAndGetLocationRes.data) {
        let { id, } = generateIdAndGetLocationRes.data[0];

        //get location details from local store
        let { latitude, longitude, locality, accuracy, altitude, speed, timestamp } = locationInfo;

        const instanceResp = await processInstance(id, latitude, longitude, locality, accuracy, altitude, speed, timestamp, customerType);
        if (instanceResp) return instanceResp;
        else return false;
      }

    } catch (error) {
      console.log(errorMessage(error))
      return false;
    }
  };

  //get update locality location and so 
  function updateLocationData(latitude: any,
    longitude: any,
    location: any,
    timestamp: any,
    accuracy?: any,
    altitude?: any,
    speed?: any,
    customerType?: any) {
    let dateToString = new Date().toISOString();
    return {
      latitude: latitude,
      longitude: longitude,
      properties: {},
      variables: {
        StartprocessGeolocation: {
          type: "string",
          value: JSON.stringify({
            coords: {
              accuracy: accuracy ? accuracy : "",
              altitude: altitude ? altitude : "",
              latitude: latitude,
              longitude: longitude,
              speed: speed ? speed : "",
            },
            date: dateToString,
            locationName: location,
            timeStamp: timestamp,
            user: mobileNumber,
          }),
          valueInfo: {},
        },
        startedBy: { value: mobileNumber },
      },
    };
  }


  //get Current location  and startinstance**********START API CALL**********
  const processInstance = async (
    id: any,
    latitude: any,
    longitude: any,
    location: any,
    timestamp: any,
    accuracy?: any,
    altitude?: any,
    speed?: any,
    customerType?: any
  ) => {
    try {
      //body values
      let data = updateLocationData(latitude, longitude, location, timestamp, accuracy, altitude, speed, customerType,)
      dispatch(eligibilityProcessVarUpdate('startedBy', `${mobileNumber}`, 'String'))
      dispatch(eligibilityProcessVarUpdate('StartprocessGeolocation', `${data.variables.StartprocessGeolocation.value}`, 'String'))

      let bodyValues = JSON.stringify(data);
      let processInstanceResp = await api({ method: "post", url: `${startInstance}/${id}/start`, data: bodyValues, });
      if (processInstanceResp && processInstanceResp.data) {
        let variables = {
          mobileNumber: { type: "String", value: mobileNumber },
          application_Id: { type: "String", value: appId, valueInfo: {} },
          ApplicationStatus: { type: "String", value: "In-Progress", valueInfo: {} },
          applicationSource: { type: "String", value: applicationSrc, valueInfo: {} },
  
        }
        let startInsId = processInstanceResp.data.id;
        let bulkProcessVar = await allProcessVarUpdateHandler(startInsId, variables)  
        console.log(bulkProcessVar,"bulkProcessVar") 
        //call function start task
        //store values in redux
        const app_source = loginRegister.logInRegDetails.source === 'mobile' ? "Customer Mobile App" : "Customer Web App";
        startInstanceID(startInsId);
        setInstanceIdFromDecisionLink(startInsId)
        let token = localStorageAuth()
        setAuthTokeHeaders(token);
        setGlobalAuth(token);
        dispatch(globalCurrentStage('Eligibility Check'))
        await setAuthTokeHeadersAndExecutionID(token, startInsId, app_source, 'Eligibility Check')
        dispatch(locationData(data))
        //customer flow type process variables update
        return {
          insId: startInsId,
          data
        }

      }
    } catch (error) {
      isExistingMobileNumberActionCreator()
      setOpenModal(false);
      localStorage.clear();
      const catchErr = errorMessage(error);
      console.log(catchErr);
      if (catchErr === "Network Error") {
        message.warning(" please check your internet connection");
      }
    }
  };

  //start task ***********TASK API CALL ********* 
  const startTask = async (instanceId: any, customerType: any, startProcessData: any, applicationID?: any, rest?: any) => {
    a8DedupeProcessVariableUpdate(instanceId, true);
    try {
      let startTaskBodyValues = {
        processInstanceId: instanceId,
        assigned: true,
        active: true,
        taskDefinitionKey: isStaging ?"Activity_1b4o4dr" :"Activity_1kpk0ja",
      };
      let startTaskResp = await api({ method: "post", url: `${startTaskUrl}`, data: startTaskBodyValues, });
      let basicDetailResp = startTaskResp ? await basicInformationUpdateHandler(instanceId, startTaskResp.data[0], customerType, startProcessData, applicationID, '', rest) : false;
      if (startTaskResp && basicDetailResp) {
        startInstanceData(startTaskResp.data[0]);
        const { id, assignee } = startTaskResp.data[0];
        setCustomHeader([{ key: 'assignee', value: assignee }, { key: 'taskid', value: id }])
        if (customerType === "New") {
          //clear local storage
          await resetForm();
          if (await mobileAndOtpPutRequest(instanceId, 'newflow')) history.push("/acknowledgement");
          setOpenModal(false);
        } else {

          if (await mobileAndOtpPutRequest(instanceId, 'exist')) history.push('/application-processing')
          // if (await mobileAndOtpPutRequest(instanceId, 'exist')) history.push("/ExistingAcknowledgement");
          setOpenModal(false);
        }


      } else {
        isExistingMobileNumberActionCreator()
        localStorage.clear()
        setOpenModal(false);
      }
    } catch (error) {
      isExistingMobileNumberActionCreator()
      localStorage.clear();
      setOpenModal(false);
      console.error(errorMessage(error));
    }
  };

  // resetForm()
  //make a put request for mobile number and otpNumber and otpVerify

  const mobileAndOtpPutRequest = async (id: any, flow: string, moreInfo?: any) => {
    let { selectLanguage, mobileNumber } = stateValues;

    let variables = {
      mobileNumber: { type: "String", value: `${mobileNumber.value}`, valueInfo: {}, },
      mobileNumber_OTP: { type: "String", value: otpVal.otp, valueInfo: {}, },
      mobileOtp: { type: "String", value: otpVal.otp, valueInfo: {}, },
      userSelection: { type: "String", value: true, valueInfo: {}, },
      isOTP: { type: "String", value: true, valueInfo: {}, },
      verifyOTPButton: { type: "String", value: true, valueInfo: {}, },
      eligibility: { type: "String", value: flow !== "exist", valueInfo: {}, },
      otpVerified: { type: "boolean", value: true, valueInfo: {}, },
      eligibilityPrefferedLanguage: { type: "String", value: selectLanguage.valueInfo.currentLanguage, valueInfo: {} },
      utmMedium: { type: 'String', value: customeGet(getCampaignVal, 'utm_medium', null) ?? '', valueInfo: {} },
      applicationSource: { type: "String", value: applicationSrc, valueInfo: {} },
      campaign: { type: "String", value: campaign.value ? campaign.value : {}, valueInfo: {} },
      ApplicationStatus: { type: "String", value: "In-Progress", valueInfo: {} },
      ...(moreInfo && moreInfo)
      // currentStage: { value: flow === 'exist' ? 'Existing Customer Info.' : "Eligibility check", type: 'String', valueInfo: {} }
    };

    dispatch(eligibilityProcessVarUpdate('', variables, ''));
    let bulkProcessVar = await allProcessVarUpdateHandler(id, variables);
    return !!bulkProcessVar;

  };



  //custome event logger and processVariables Updae
  async function basicInformationUpdateHandler(instanceId: any, data: any, customerType: string, startProcessData: any, appcationId?: string, taskDefKey: any = false, rest?: { variable: any }) {
    taskDefKey = taskDefKey?.taskDefKey && taskDefKey.taskDefKey === 'loanInitiation' ? { ...taskDefKey, taskDefKey: "Loan Initialization" } : taskDefKey;
    let applicationId = appcationId ? appcationId : appId ? appId : await applicantId();
    if (!applicationId) return applicationInProgressState();;
    dispatch(applicationIDStore(applicationId));
    setExternalData(applicationId, dispatch)
    const getCampaignVal = IsJsonString(campaign.value) ? JSON.parse(campaign.value) : campaign.value;
    const getCurrentStage = taskDefKey && taskDefKey.currentStage ? taskDefKey.currentStage : 'Eligibility Check';
    let variables = {
      utmMedium: { type: 'String', value: customeGet(getCampaignVal, 'utm_medium', null) ?? '', valueInfo: {} },
      customerMobileNoType: { type: "String", valueInfo: {}, value: customerType },
      customerType: { type: "String", value: customerType, valueInfo: {} },
      application_Id: { type: "String", value: applicationId, valueInfo: {} },
      applicationSource: { type: "String", value: applicationSrc, valueInfo: {} },
      campaign: { type: "String", value: campaign.value ? campaign.value : {}, valueInfo: {} },
      ApplicationStatus: { type: "String", value: "In-Progress", valueInfo: {} },
      KinaraDedupeVerify: { type: 'boolean', value: true, valueInfo: {} },
      currentStage: { type: 'String', value: getCurrentStage, valueInfo: {} },
      customer_productCategory: { type: "String", valueInfo: {}, value: "emiBased" },
      StartprocessGeolocation: startProcessData.variables.StartprocessGeolocation,
      currentTask: { value: taskDefKey && taskDefKey.taskDefKey ? taskDefKey.taskDefKey : "Loan Initialization", type: "string" },
      stageTimestamp: { value: JSON.stringify({ [getCurrentStage]: formatDateValue(new Date()) }), type: "string" },
      ...rest?.variable
    }
    // for (let arr of Object.entries(variables)) {
    //   const [key, val]= arr;
    dispatch(eligibilityProcessVarUpdate('', variables, ''));
    // }
    let variablesUpdate = await allProcessVarUpdateHandler(instanceId, variables);
    let eventLogger = {
      currentStage: taskDefKey && taskDefKey.currentStage ? taskDefKey.currentStage : 'Eligibility Check',
      currentTask: taskDefKey && taskDefKey.taskDefKey ? taskDefKey.taskDefKey : "Loan Initialization",
      ApplicationStatus: "In-Progress",
      customerType: customerType,
      StartprocessGeolocation: startProcessData.variables.StartprocessGeolocation.value,
      mobileNumber, application_Id: applicationId, applicationSource: applicationSrc, campaign: campaign.value ? campaign.value : {}
    };

    dispatch(customEventLoggerUpdate(eventLogger));

    CustomEventLogger("loanApplicationStatus", eventLogger, data);
    CustomEventLogger("adjustEventData", stateValues?.adjustEventLogs, data);
    let auditLogDataOtp: any = await documentUploadCustomeEventLogger('OTPVerified', data)
    let updatedVarData = JSON.stringify({ [auditLogDataOtp.eventName]: auditLogDataOtp })
    let updateVar = await processVariableUpdate(instanceId, 'auditlogs', updatedVarData, 'd', 'Json');
    dispatch(auditLogsData(updatedVarData));
    serviceApi.post(pushDataDW, { ...variables, mobileNumber: { value: mobileNumber, type: 'string', valueInfo: {} } });
    return variablesUpdate && updateVar;
  }


  function resendToast() {
    message.info('Please click on Resend OTP to get the new otp')
  }

  useEffect(() => {
    if (history.location.pathname === '/enter-otp') {
      adjustEventLogging({ eventName: 'otp_screen', eventType: 'Screen view', dispatch })
    }
    isLocationEnable(navigator.geolocation.getCurrentPosition(async (position) => {
      setPosition(position)
      findLocality(position?.coords?.latitude, position?.coords?.longitude, 'makeApiCall')
    }, errorHandler, {
      enableHighAccuracy: true,
      maximumAge: Infinity
    }), () => { })

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])


  useEffect(() => {
    if (dedupeApiFailure) setisHuman(true)
    const mobileDevice = isMobileDevice();
    addMobileCssStyles(mobileDevice)
  }, [dedupeApiFailure]);

  useEffect(() => {
    if (otpVal.otp.length === 6 && isStaging) setisHuman(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otpVal.otp])


  const { retry } = useMainApplicantMapingValues();
  const digitalFrmPath = history.location.pathname === '/digitalForm/otp-verify' ? true : false;

  return (
    <>
      <Header title={HeaderLabel ? HeaderLabel : confirmOtpHeader ? confirmOtpHeader : "Register/Login"} phoneICon={pathName !== "/enter-otp"} />
      <div className="document_container otp_doc">
        <div className="md-height md-Mobile-height sm-mobileView otpContainer">
          {!dedupeApiFailure ? (
            <>
              <div className="user_mobile_number">
                {digitalFrmPath && <><p className="opt_msg digitalMsg" style={{ marginBottom: '10px' }}>
                  {loanAppFormConsent.labelOne}
                </p>
                  <p className="opt_msg digitalMsg">
                    {loanAppFormConsent.labelTwo}
                  </p></>}
                <p className="opt_msg" style={{ marginBottom: '10px' }}>{otpSendTo}</p>
                <p className="user_number">{mobileNumber}</p>
              </div>
              <div className="otp_container">
                <OtpInput
                  value={otpVal.otp}
                  onChange={updateOtp}
                  numInputs={6}
                  separator={<span>{ }</span>}
                  containerStyle={"library_input"}
                  inputStyle={`input_txt otp  `}
                  isInputNum={true}
                  shouldAutoFocus={true}
                // placeholder={''}
                />
              </div>
              {digitalFrmPath && isMobileDevice() && <div className="nextArrowBtn " style={{ textAlign: 'center', marginTop: '-2%' }}>
                <Button
                  name={dedupeApiFailure ? retry : verifyProceed}
                  appStart={getLatLongLocality}
                  color={!isHuman ? true : DisableButton}
                  smallText={values === "Tamil" ? true : false}
                  loadingNextBtn={OpenModal && !DisableButton ? true : false}
                />
              </div>}

              <div className="otp_buttons">
                <BackButton back={BackToMobileNumber} />
                <button className="Get_otp_btn" onClick={ResendOtp}>
                  {resendOtp}
                </button>
              </div>
              {(mobileNumber === '9999999999' || isStaging) ? null : <div className='captcha'>
                <Recaptcha
                  ref={resetCaptch}
                  sitekey={'6LeWDDUbAAAAABbkJeuw08pSWwWujKZyAYGx6Mzm'}
                  render="explicit"
                  onloadCallback={() => console.log('')}
                  verifyCallback={() => setisHuman(true)}
                  expiredCallback={() => setisHuman(false)}
                />

              </div>}
              {history.location.pathname.includes('/coApp-otp-verify-addressDec') && Array.isArray(totalAddrDecCnt) &&
                totalAddrDecCnt.map((value: any) => {
                  return <p className='declarationAccept'> I do hereby declare that what is stated above {value} is true to the best of my knowledge and belief</p>
                })

              }
            </>
          ) : (
            /*Rejected serlock api failued props its originally developed by serlocak api failed case here is i reuse that functionaliy that why i pass  apiFailed={'serlockApiFailed'}*/
            <KycSuccessAndFailure apiFailed={!rejected ? "serlockApiFailed" : 'Rejected'} />
          )}
        </div>
      </div>
      <div className="button_control_wraper loginpage_btn" style={{ display: digitalFrmPath && isMobileDevice() ? 'none' : '' }}>
        {!rejected && <div className="nextArrowBtn ">
          <Button
            name={dedupeApiFailure ? retry : verifyProceed}
            appStart={getLatLongLocality}
            color={!isHuman ? true : DisableButton}
            smallText={values === "Tamil" ? true : false}
            loadingNextBtn={OpenModal && !DisableButton ? true : false}
          />
        </div>}
      </div>
      {OpenModal ? (
        <ModalWindow closeModal={() => { }} spinner={<Spinner />}>
          {""}
        </ModalWindow>
      ) : (
        ""
      )}
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    stateValues: state.loginReg,
  };
};
let fomrNames = [
  'eligibilityCheck', 'mainApplicant', 'machineAndPropertyDetails', 'BusinessDetails',
  'machines', 'CommonForMainAndCoAppAndBusiness', 'mainCoEmail', 'bankDetails', 'employeeCounts',
  'property', 'coApplicant', 'GstDetails', 'GstUserDetails', 'GstOtpDetails', 'GstUploader',
  'changeLoanAmount', 'nomineeDetails'
]


const mapDispatchToProps = (dispatch: any) => {
  return {
    appStartLocation: (location: string) => dispatch(startApplicationLocation(location)),
    startInstanceData: (data: any) => dispatch(starTaskData(data)),
    setInstanceIdFromDecisionLink: (data: any) => dispatch(setInstanceIdFromDecisionLink(data)),
    getAllExistingVariable: (data: any) => dispatch(getAllExistingVariable(data)),
    startInstanceID: (id: any) => dispatch(startInstanceId(id)),
    isExistingMobileNumberActionCreator: (number: any) =>
      dispatch(isExistingUserMobileNumberActionCreator(number)),
    resetForm: () => {
      return new Promise((resolve, reject) => {
        fomrNames.map((val: any) => dispatch(reset(val)))
        setTimeout(resolve, 1500)
      })
    }
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(Otp);


