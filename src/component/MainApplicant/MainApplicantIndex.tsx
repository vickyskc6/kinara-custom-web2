import React, { useEffect, useState } from "react";
import "./MainApplicant.css";
import { FormSection, reduxForm, getFormValues, unregisterField, reset } from "redux-form";
import { useHistory, useRouteMatch, useLocation, Switch, Route, Redirect } from "react-router-dom";
import Button from "../Helper/Button/Button";
import BackButton from "../Helper/BackButton/BackButton";
import SliderStatus from "../Helper/statusBar/Slider";
import HighestQualification from "./HighestQualification/HighestQualification";
import BusinessRegistered from "./BusinessRegistered/BusinessRegistered";
import CoApplicantProceed from "./CoApplicantProceed/CoApplicantProceed";
import ChooseCoApplicant from "./ChooseCoApplicant/ChooseCoApplicant";
import DocumentList from "./DocumentList/DocumentList";
import UploadPanAdhar from "./UploadPanAdhar/UploadPanAdhar";
import Header from "../Helper/header/Header";
import Gender from "./Gender/Gender";
import CurrentResidentAddress from "./CurrentResidentAddress/CurrentResidentAddress";
import CurrentResidentProof from "./CurrentResidentProof/CurrentResidentProof";
import AddressProofDocument from "./AddressProofDocument/AddressProofDocument";
import ShowCurrentAddress from "./showCurrentAddress/ShowCurrentAddress";
// import { containerStatus } from '../../store/actions/EligibilityCheck'
import { message, Tooltip } from "antd";
import { connect, useDispatch, useSelector } from "react-redux";
import ModalWindow from "../../Modal/Moda";
import ExitAlertCart from "../Helper/ExitAlertCart/ExitAlertCart";
import {
  addressProofDocs,
  existingCustomerMainApp,
  mainAPPlicantExitCard,
} from "../../mapingValue/mapingValue";
import { useCoApplicantLabels, useMainApplicantMapingValues } from "../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import EndApplication from "./endApplicant/EndApplication";
import {

  panVerifyHandler,
  currentResiAddressUpdate,
  variableDeletion,
  switchToExistingCustomer,
  resetFormValue,
  addressProofDocumentValueCheck,
  inputDateFormateChange,
  // gettingIdProofNumber,
  // reduxPayload,
  // UrnRespHandler,
  rejectAppWhenDocNotHave,
  customeGet,
  getISODate,
  getImageGcsUrl,
  checkProdUrl,


} from "./PutRequestForMainApplicant/PutRequestForMainApplicant";
import HowManyPartnersYouHave from "./howManyPartnersYouHave/howManyPartnersYouHave";
import AadharCard from "./AadharCardUpdate/AadharCard";
import AddressProofDocSecond from "./AddressProofDocSecond/AddressProofDocSecond";
import {
  deletionCount,
  duplicateValuesCheck,
  getAddressBasedOnPincode,
  highMakDataHandler,
  mainApplicantCompleteStatus,
  mainApplicantProcessVarList,
  missingDocuValues,
  missingPanVal,
  newCoAppAddCnt,
  reporteeCountUpdate,
  reporteeCurrentCountUpdate,
  resetMainAppstateVal,
  serlocKData,
} from "../../store/actions/mainApplicantActionCreator";
import {
  customeEventTillBusinessDetailsData,
  getFieldValues,
  imageUpdateFormateHandler,
  processVariableUpdate,
  updateEventLogger,
} from "../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
import Spinner from "../Helper/spinner/Spinner";
import {
  dlVerifyHadler,
  panAndAdharVerify,
  passportVerifyHandler,
  voterIdVerifyHandler,
} from "../coApplicant/putRequestForCoApplicant/putRequestForCoApplicant";
import KycSuccessAndFailure from "../BusinessDetails/kycSuccessAndFailure/kycSuccessAndFailure";
import {
  allProcessVarUpdateHandler,
  getApiErrorResponse,
  iswebCameAvailable,
  leadFirstHit,
  sectionpopulatore,
} from "../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import FatherNameGetting from "./BusinessRegistered/FatherNameGetting";
import { CustomEventLogger, documentUploadCustomeEventLogger } from "../../CustomEventLogger/CustomEventLogger";
import { auditLogsData, customEventLoggerUpdate, globalCurrentStage, resetLogRegStateAction } from "../../store/actions/loginRegister";
import UserImageCapture from "../Helper/UserImageCapture/UserImageCapture";
import WebCameAccess from "./UploadPanAdhar/WebCameAccess";
import { eligibilityProcessVarUpdate, existingCustomerValues, mdmMapping, resetEligibilityStateValue } from "../../store/actions/EligibilityCheck";
import { resetCoAppStateVal } from "../../store/actions/coApplicantActionCreator";
import { addMobileCssStyles, addMobileViewCssClass } from "../../chatBot";
import IdProofValueUpdate from "./IdProofValueUpdate/IdProofValueUpdate";
import { GetcityStateNameBasedOnPinNumber } from "./getStatecityBasedOnpinNumber/getStatecityBasedOnpinNumber";
import GetAadharAddress from "./GetAadharAddress/GetAadharAddress";
// import { individualKycCheck, mobileNumDedupe } from "../../customeHooks/lastAccessScreen/dedupeCheck";
import OvdAddressProofDeclation from "../LoanApproval/formSixty/ovdAddressDeclaration";
import CoAppAddDeletion from "../coApplicant/coApp.addition.deletion/CoAppAddDeletion";
import AdditonDeletionDoc from "../coApplicant/coApp.addition.deletion/AdditonDeletionDoc";
import RemovalReason from "../coApplicant/coApp.addition.deletion/RemovalReason";
import LapCardComponent from "../ElegibilityCheck/LapCardComponent";
import CountIncreaseBtn from "../ElegibilityCheck/CountIncreaseBtn";
import { MainAppContext } from "../../Context/CoAppContext";
import { serviceApi } from "../../baseUrl/baseUrl";
import { pushDataDW } from "../../constant/Api";
import { allFieldShouldEmpty, bureauCustomerScreening, DirectReporteeDetails, dynamicReportee, generateReporteeDetailsList, getEntityId, ManageReportee, YeOrNoComponent } from "../BillDiscounting/commonMethod";
import { combinedLabel } from "../Helper/form/antdRf/antdRF";


interface Props {
  containerButtonControls: any;
  formValue: any;
  loginRegState: any;
  currentResiAddress: any;
  eligibilityCheckFormValuesGet: any;
  hightMarkStoreRedux: any;
  serlocakReportData: any;
  duplicateValActionCreator: any;
  change: any;
  initialize: any;
}

const MainApplicantIndex = (props: Props) => {
  let {
    containerButtonControls,
    formValue,
    loginRegState,
    currentResiAddress: { currentResiAddress, },

    duplicateValActionCreator,
  } = props;
  const history = useHistory();
  let { path } = useRouteMatch();
  const location = useLocation();

  let {
    statusRng,
    nextBtn,
    backBtn,
    existingCustomerValue,
    processVariableUpdateList, applicationId,
  } = containerButtonControls;


  //process instance id
  let { instanceID, data, customeEventData, pathNames: currentPathArray, auditLogData } = loginRegState;

  const [exitCard, setexitCard] = useState<boolean>();
  const [processVariable, setProcessVariable] = useState({})

  //api loading

  const [apiLoading, setapiLoading] = useState(false);

  const mainApplicantProcessVal: any = useSelector((state: any) => state.mainApplicant);
  const { reporteeCount = 1, reporteeCurrentCount = 1 } = mainApplicantProcessVal

  let isMobileDeviceAvail = (typeof window.orientation !== "undefined") || (navigator.userAgent.indexOf('IEMobile') !== -1);
  addMobileViewCssClass(isMobileDeviceAvail)
  addMobileCssStyles(isMobileDeviceAvail)
  let iswebCameAvail: any = iswebCameAvailable()
  const mainAppProcVarList = mainApplicantProcessVal.mainApplicantProcessVarList;
  //if stl flow we have to skip sherlock api
  const getloanType = customeGet(processVariableUpdateList, 'customer_productType.value', null);
  const findFlow = existingCustomerValue && existingCustomerValue.applicantDetails ? existingCustomerValue.applicantDetails : "newFlow"
  const businessName = processVariableUpdateList && processVariableUpdateList.eligibile_BusinessName.value;
  // const mobileNumber = customeGet(processVariableUpdateList, 'mobileNumber.value', '');
  useEffect(() => {
    const processUpdate = async () => {
      let payload = { ...mainAppProcVarList, ...processVariable }
      const customerInfoValidated = { Applicant_customerInfoValidated: { value: true, type: 'boolean', valueInfo: {} }, }
      // if ('firstHit api') {
      //   try {
      //     // payload = { ...payload, ...dedupeResp, ...verifyStatus, ...urnDataResp, ...mainAppProcVarList, ...customerInfoValidated, ...showCoApp };
      //     // dispatch(mainApplicantProcessVarList('', showCoApp, ''));
      //     let firstHit_resp: any = await leadFirstHit({ formValues: { ...processVariableUpdateList, ...payload }, custType: "Applicant", entity: "" });
      //     if (!firstHit_resp || !firstHit_resp.status) {
      //       let errorObj: any = getApiErrorResponse(firstHit_resp);
      //       if (errorObj.flag === 'reject') {
      //         payload["Rejected"] = { type: "String", value: "true" }; payload["RejectStage"] = { type: "String", value: customeGet(payload, 'currentStage.value', '') };
      //         payload["RejectStageReporting"] = { type: "String", value: customeGet(payload, 'currentStage.value', '') }; payload["RejectedDate"] = { type: "String", value: new Date() };
      //         payload["ApplicationStatus"] = { type: "String", value: "Rejected" }; payload["ApplicationRejectedBy"] = { type: "String", value: "Auto" };
      //         payload['RejectReasonObject'] = { type: 'String', value: JSON.stringify({ 'report_error_message': errorObj.errorMessage, error_response_code: errorObj.code, 'report_error_obj': errorObj }) };

      //         // customEventLogger("loanApplicationStatus", this.props.formValues, this.props);
      //         // dataPushtoDW(this.props.formValues);
      //       }
      //       throw new Error(errorObj.errorUiMsg ? errorObj.errorUiMsg : "Lead creation api failed. Please try again later.")
      //     }

      //     if ((!findFlow || findFlow === 'newFlow') && customeGet(firstHit_resp, 'data.stage', '') === 'FirstHit' && customeGet(firstHit_resp, 'data.customerStatus', '') === 'Existing') {
      //       message.info("User is existing Customer.Redirecting for verification.");
      //       setTimeout(async () => {
      //         switchToExitCust()
      //       }, 4500)
      //       return;
      //     } else if ((!findFlow || findFlow === 'newFlow') && customeGet(firstHit_resp, 'data.stage', '') !== 'FirstHit' && customeGet(firstHit_resp, 'data.customerStatus', '') === 'Existing') {
      //       throw new Error('Unable to Verify. Please try again later.')
      //     }

      //     payload[`Applicant_firstHitResp`] = { type: "Json", value: JSON.stringify(firstHit_resp.data) };
      //     payload[`Applicant_custEntityId`] = { type: "String", value: getEntityId(firstHit_resp, 'Applicant') };
      //     payload[`Applicant_kycsDedupeVerified`] = { type: 'Boolean', value: true };
      //     const showCoApp = { showCoApplicantCard: { value: true, valueInfo: {}, type: "Boolean" }, showPartner_CoApp1: { value: true, valueInfo: {}, type: "boolean" } }
      //     payload = { ...payload, ...showCoApp }
      //     dispatch(mainApplicantProcessVarList('', showCoApp, ''));
      //     message.success("Dedupe Check - Kyc dedupe check success.");

      //     // return true;


      //   } catch (error) {
      //     console.log(error);
      //     payload[`Applicant_kycsDedupeVerified`] = { type: 'Boolean', value: false };
      //     message.error(error && error.message ? error.message : error);
      //     await allProcessVarUpdateHandler(instanceID, payload);
      //     setapiLoading(false);
      //     return false;
      //   }


      // }
      let updateResp = await allProcessVarUpdateHandler(instanceID, payload);
      if (updateResp) {
        const nextBtnShow = [`${path}/addressProofDocSecond`,
        `${path}/showCurrentAddress`, `${path}/selectRmList`, `${path}/selectRmReason`, `${path}/addtionDeletionDocs`, `${path}/proceedToAddNxtCoApp`,
        `${path}/newCoAppCnt`, `${path}/addtionProofDoc`,
        `${path}/currenResidentAddressProof`,
        `${path}/addressProofDocuments`,
        `${path}/apiFailed`, `${path}/addressOvdAcknowledgement`,
        `${path}/missingDocValue`, `${path}/showOvdCurrentAddress`, `${path}/missingOvdDocValue`, `${path}/manageReportee`, `${path}/reportManagementName`]
        if (nextBtnShow.includes(location.pathname)) {
          if (existingCustomerValue.applicantDetails) {
            const data: any = {
              ...customerInfoValidated
            }
            let updateExistVar = await allProcessVarUpdateHandler(instanceID, data);
            if (updateExistVar) {
              setapiLoading(false)
              if (getloanType !== 'lap') { history.push(`${path}/wantDoDeleteCoApp`); return; }
              if (getloanType === 'lap') { history.push(`${path}/isThisCoAppAlsoCoOwner/1`); return }
            }
          } else history.push("/coApplicant");
        }

        setapiLoading(false);
        // let CustomUpdateVariables: any = { ...customeEventData },
        let mainApplicantProcessVarList = mainAppProcVarList;

        let mainAppHighmakData = mainApplicantProcessVal.highMakData,
          storeCreditValues = { Applicant_credit_Score: mainAppHighmakData["credit_score"] };
        dispatch(customEventLoggerUpdate(storeCreditValues));
        let CustomUpdateVariables = await customeEventTillBusinessDetailsData(customeEventData, processVariableUpdateList, mainApplicantProcessVarList,)
        CustomEventLogger("loanApplicationStatus", { ...CustomUpdateVariables, Applicant_credit_Score: mainAppHighmakData["credit_score"] }, data);
      } else setapiLoading(false)
    };
    if (mainApplicantProcessVal.mainApplicantCompleteStatus === true) {
      setapiLoading(true);
      processUpdate();
    }
    const appDedupeResp = customeGet(processVariableUpdateList, 'Applicant_dedupePhoneNo_Resp.value', null)
    if (appDedupeResp) {
      dispatch(mainApplicantProcessVarList('Applicant_dedupePhoneNo_Resp', JSON.stringify(appDedupeResp), "Json"));
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mainApplicantProcessVal.mainApplicantCompleteStatus]);
  //process variable update dispatch function

  const dispatch = useDispatch();
  //


  ///set current stage
  useEffect(() => {
    processVariableUpdate(instanceID, 'currentStage', "Applicant Screening Inputs");
    dispatch(globalCurrentStage("Applicant Screening Inputs"))
    updateEventLogger(data, "Applicant Screening Inputs");
    dispatch(eligibilityProcessVarUpdate('currentStage', "Applicant Screening Inputs"))

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  //language strings
  let {
    businessRegistrationTitle,
    kycMainApplicantTitle,
    DocumentListTitle,
    nextButton,
    retry,
    uploadAadharAndPanToolTip,
    existingAdharToolTip,
    KycPrimaryPartner,
    kycPrimaryDirector, kycpartnerAndDir
  } = useMainApplicantMapingValues(),
    nextBtnValue: any;
  const { coAppDeletion, heading } = useCoApplicantLabels()

  //dynamic button values
  let smalltextVal = ['மீண்டும் முயற்சிக்கவும்', 'మళ్ళీ ప్రయత్నించండి']
  if (location.pathname === "/mainApplicant/apiFailed") {
    nextBtnValue = retry;
  } else {
    nextBtnValue = nextButton;
  }

  //existing customer values
  useEffect(() => {
    dispatch(mainApplicantCompleteStatus(false));
    if (existingCustomerValue.applicantDetails && formValue === undefined) {
      props.initialize({ mainApplicant: {} });
    }
    (async function () {
      setapiLoading(true);
      if (existingCustomerValue.applicantDetails && dockListpage) {
        const ExistingCustAppData = existingCustomerValue.applicantDetails;
        let applicantKeys = Object.keys(ExistingCustAppData);
        const addressProofAdhar = ExistingCustAppData.addressProof === "Aadhar Card" ? true : false;
        for (let value of applicantKeys) {
          if (['applicantAadharFront', 'applicantAadharBack'].includes(value)) {
            let variable = existingCustomerMainApp(value, addressProofAdhar ? 'aadhaar' : 'Resi');
            if (variable) {
              if (!ExistingCustAppData[value] || customeGet(formValue, `mainApplicant.mainApplicant.${variable}`, null)) { continue; }
              let imageExistUrl = checkProdUrl(ExistingCustAppData[value]);
              const imgResp: any = await getImageGcsUrl(imageExistUrl);
              if (!imgResp) { continue; }
              let payloads = {
                [variable]: {
                  value: ExistingCustAppData?.addressProofNo || '',
                  type: value.endsWith('Front') ? "aadhaar front bottom" : "aadhaar back",
                  valueInfo: {
                    imageUrl: imgResp.url,
                    address: {
                      houseNumber: addressProofAdhar ? ExistingCustAppData.doorNo : '',
                      city: addressProofAdhar ? ExistingCustAppData.district : '',
                      line1: '',
                      line2: '',
                      street: addressProofAdhar ? ExistingCustAppData.street : '',
                      locality: addressProofAdhar ? ExistingCustAppData.locality : '',
                      landmark: addressProofAdhar ? ExistingCustAppData.landmark : '',
                      district: addressProofAdhar ? ExistingCustAppData.district : '',
                      state: addressProofAdhar ? ExistingCustAppData.state : '',
                      pin: ExistingCustAppData.pincode,
                    },
                    imageInfo: {
                      imageName: imgResp.contentType.replace('/', '.'),
                      imageType: imgResp.contentType
                    }
                  }
                }
              }
              sectionpopulatore("mainApplicant", payloads, props);
              dispatch(mainApplicantProcessVarList(variable === 'adharCard' ? "aadharVar" : "aadharBackVar", imgResp.imageUrl, "String"));

              continue;
            }

          }
          if (value === 'applicantPanCard' && ExistingCustAppData.panNumber && !customeGet(formValue, `mainApplicant.mainApplicant.panCardVar`, null)) {
            if (!ExistingCustAppData[value]) continue;
            let imageExistUrl = checkProdUrl(ExistingCustAppData[value]);
            const imgResp: any = await getImageGcsUrl(imageExistUrl);
            if (!imgResp) continue;
            let payloads = {
              panCardVar: {
                value: ExistingCustAppData.panNumber || '',
                type: 'Pancard',
                valueInfo: {
                  fullName: ExistingCustAppData.customerName,
                  Dob: ExistingCustAppData.dob,
                  fatherName: ExistingCustAppData.fatherName,
                  imageUrl: await imgResp.url,
                  name: 'Applicant PanCard',
                  type: imgResp.contentType,
                  imageInfo: {
                    imageName: imgResp.contentType.replace('/', '.'),
                    imageType: imgResp.contentType
                  }, parserResp: {},

                },

              }
            };
            sectionpopulatore("mainApplicant", payloads, props);
            continue;
          }
          if (existingCustomerMainApp(value, 'Resi') && ExistingCustAppData[value] && (!customeGet(mainAppProcVarList, `${existingCustomerMainApp(value, 'Resi')}.value`, null) || existingCustomerMainApp(value, 'Resi') === 'panCardNumber')) {
            let existingValues = existingCustomerValue.applicantDetails[value];
            if (value === "dob") existingValues = new Date(existingValues).toISOString();
            if (value === 'gender' && existingValues) {
              let genderValName = `${existingCustomerMainApp(value, 'Resi')}Value`;
              dispatch(mainApplicantProcessVarList(genderValName, existingValues, 'string'))
              existingValues = existingValues.toLowerCase() === 'male' ? 'GN001' : 'GN002';
              dispatch(mdmMapping({ [genderValName]: { value: existingValues === 'GN001' ? 'MALE' : "FEMALE", code: existingValues } }))
            }

            let processVarVal = {
              [existingCustomerMainApp(value, 'Resi')]: {
                value: existingValues,
                type: "String",
                valueInfo: { existingCustoVal: existingValues.toString().length < 4 ? false : true },
              }
            };
            dispatch(mainApplicantProcessVarList(existingCustomerMainApp(value, 'Resi'), existingValues, "String", value === "dob" ? existingValues : ExistingCustAppData[value]));
            sectionpopulatore("mainApplicant", processVarVal, props);
          }

        };

        if (existingCustomerValue.businessEntity.businessRegisteredAs) {
          let processVarBusinessName: any, businessRegValue = '';
          const businessRegisteredAs = existingCustomerValue.businessEntity.businessRegisteredAs;
          if (businessRegisteredAs === "Proprietorship" || businessRegisteredAs === " One Person Company") {
            processVarBusinessName = "LC001";
            businessRegValue = "Proprietorship / One Person Company";
            dispatch(mainApplicantProcessVarList("Co_Applicant_Count", '1', "String"));
          } else if (businessRegisteredAs && businessRegisteredAs.toLowerCase().startsWith("partnership")) {
            processVarBusinessName = 'LC002';
            businessRegValue = "Partnership Firm";

          } else if (businessRegisteredAs && businessRegisteredAs.toLowerCase().startsWith("private")) {
            businessRegValue = "Private Limited Company";
            processVarBusinessName = 'LC003';
          }
          const businessRegAs = existingCustomerMainApp("businessRegisteredAs", "Resi");
          let businessRegisteredPvt = {
            [businessRegAs]: {
              value: processVarBusinessName,
              type: "String",
              valueInfo: { existingCustoVal: true, value: processVarBusinessName },
            }
          };
          sectionpopulatore("mainApplicant", businessRegisteredPvt, props);
          let coApplicantCount = existingCustomerValue.coApplicantDetails.length;

          sectionpopulatore("No_Of_Partner", { value: coApplicantCount, type: "String", valueInfo: { existingCustoVal: true } }, props);
          //business reg type
          dispatch(mainApplicantProcessVarList([businessRegAs], processVarBusinessName, "String"));
          dispatch(mainApplicantProcessVarList([`${businessRegAs}Value`], businessRegValue, "String"));
          dispatch(mdmMapping({ [businessRegAs]: { value: businessRegValue, code: processVarBusinessName } }))


          const businessType = existingCustomerValue["businessEntity"]["businessRegisteredAs"]
          if (businessType !== "Proprietorship" || businessType !== " One Person Company") {
            dispatch(mainApplicantProcessVarList("No_Of_Partner", `${parseInt(coApplicantCount) + 1}`, "String"));
            dispatch(mainApplicantProcessVarList("Co_Applicant_Count", `${parseInt(coApplicantCount)}`, "String"));
          }
        }

      }


      setapiLoading(false)
    })()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const mainAppReduxFormVal = formValue && formValue.mainApplicant ? formValue.mainApplicant : '';
  const businessRegisterType = customeGet(formValue, `mainApplicant.businessRegistered.value`, null);

  function tempVariableToPermenant(variable: string) {
    let panImageFomate = imageUpdateFormateHandler(mainAppReduxFormVal[variable]);
    const rmTemp = variable.replace('temp', '');
    dispatch(mainApplicantProcessVarList(rmTemp, panImageFomate, "String"));
  };

  async function generatebureau() {
    try {

      const eligibilityVar = { ...processVariableUpdateList, application_Id: { value: applicationId, type: 'string', valueInfo: {} } }
      const bureaueScreeningRes = await bureauCustomerScreening({ customerType: 'Applicant', formValue: { ...eligibilityVar, ...formValue["mainApplicant"], ...mainAppProcVarList } });
      if (!bureaueScreeningRes || (!bureaueScreeningRes.status && !bureaueScreeningRes.data)) { throw new Error(bureaueScreeningRes.message ? bureaueScreeningRes.message : "") }

      dispatch(mainApplicantProcessVarList(`Applicant_customerScreenResult`, { valueInfo: {}, type: 'String', value: JSON.stringify(bureaueScreeningRes.data) }));
      const bureaueStatus = customeGet(bureaueScreeningRes, 'data.application_status', '');
      if (!bureaueScreeningRes.status && bureaueStatus === 'hold') { throw new Error(bureaueScreeningRes.data.reason ? bureaueScreeningRes.data.reason : "") }

      if (!bureaueScreeningRes.status && bureaueStatus === 'reject') {
        const reason = customeGet(bureaueScreeningRes, 'data.reason', null)
        const response = await rejectAppWhenDocNotHave('otherReason', reason, "Applicant Screening Inputs", loginRegState, businessName, history,)
        if (response) { setapiLoading(false); throw new Error('Application rejected'); };
      }
      const reportId = customeGet(bureaueScreeningRes, 'data.crif.reportId', '');
      if (!bureaueScreeningRes.status && reportId) {
        dispatch(mainApplicantProcessVarList(`Applicant_bureauReportId`, { type: 'String', value: reportId, valueInfo: {} }));
        throw new Error('unable to get the report.')
      }
      if (bureaueScreeningRes.status) {
        dispatch(mainApplicantProcessVarList(`Applicant_bureauReportId`, { type: 'String', value: '', valueInfo: {} }));
        dispatch(mainApplicantProcessVarList(`Applicant_customerScreenStatus`, { type: 'Boolean', value: true, valueInfo: {} }));
        dispatch(mainApplicantProcessVarList(`Applicant_crifGenerated`, { type: 'Boolean', value: true, valueInfo: {} }));
      }
      return bureaueScreeningRes.status && bureaueScreeningRes.message.includes('successfully');
    } catch (error) {
      dispatch(mainApplicantProcessVarList(`Applicant_customerScreenStatus`, { type: 'Boolean', value: false }));
      dispatch(mainApplicantProcessVarList(`Applicant_crifGenerated`, { type: 'Boolean', value: false }));
      message.info(error && error.message ? error.message : error)
      setapiLoading(false);
      if (error && error.message === 'Application rejected') return 'Application rejected';

      return false;
    }
  }

  const notSinglePersonFlow = businessRegisterType !== "LC001";
  const SinglePersonFlow = businessRegisterType === "LC001";

  const reporteeDetailsPath = [`${path}/reportManagementName`, `${path}/doyouwantAddNewReportee`, `${path}/manageReportee`]
  async function reporteeScreenCompleteHanlder() {
    setapiLoading(true);
    const fistApiStatus = await firstHitHanlder();
    if (!fistApiStatus) {
      if(fistApiStatus === false)history.push(`${path}/apiFailed`);
      return setapiLoading(false);
    }
    let mainAppCompleteResp = await maiApplicantCompleteHandler();
    let b18resp = await b18CompleteHandler();
    const bureauResp = await generatebureau();
    if (bureauResp === 'Application rejected') return;

    const reporteeVar = generateReporteeDetailsList({ formValue: mainAppReduxFormVal, count: reporteeCount, custType: 'Applicant' });
    setProcessVariable((prev) => ({
      ...prev,
      Applicant_reportee_details_list: { value: JSON.stringify(reporteeVar), type: "Json", valueInfo: {} }
    }))
    if (mainAppCompleteResp && b18resp && bureauResp) {
      dispatch(mainApplicantCompleteStatus(true));
      setapiLoading(false);
      // } else history.goBack()
    } else {
      history.push(`${path}/apiFailed`);

      setapiLoading(false);
    }
  }
  const nextBtnHandler = async () => {
    switch (location.pathname) {
      case reporteeDetailsPath[0]:
        if (reporteeCurrentCount === 1) {

          const optionalFields = dynamicReportee({ count: 1, custType: 'Applicant' });
          const emptyFieldCheck = allFieldShouldEmpty({ formValue: mainAppReduxFormVal, fields: optionalFields });
          if (emptyFieldCheck) await reporteeScreenCompleteHanlder()
          else history.push(reporteeDetailsPath[1]);
        } else history.push(reporteeDetailsPath[1])
        break

      case reporteeDetailsPath[1]:
        const addReportee = mainAppReduxFormVal[`addMoreReportee${reporteeCurrentCount}`]?.value?.toLowerCase();
        if (addReportee === 'no') {
          history.push(`${path}/manageReportee`)
          dispatch(reporteeCountUpdate(reporteeCurrentCount))
          return;
        }
        else if (reporteeCount !== reporteeCurrentCount) dispatch(reporteeCurrentCountUpdate(reporteeCurrentCount + 1))
        else dispatch(reporteeCountUpdate(reporteeCount + 1))
        history.push(reporteeDetailsPath[0])
        break;
      case `${path}/manageReportee`:
        await reporteeScreenCompleteHanlder()
        break;
      case '/mainApplicant':
        history.push(`${path}/highestEducationLevel`);
        break;
      case '/mainApplicant/highestEducationLevel':
        if (existingCustomerValue.applicantDetails) history.push("/mainApplicant/coApplicantProceed");
        else {
          if (notSinglePersonFlow) history.push("/mainApplicant/howManyPartnersYouHave");
          else {
            history.push("/mainApplicant/coApplicantProceed");
            sectionpopulatore("mainApplicant", { 'No_Of_Partner': { value: '0', valueInfo: {}, type: "String" } }, props);
          }

        }
        break;
      case docListPaths[0]:
      case docListPaths[1]:
        if (existingCustomerValue && !existingCustomerValue.applicantDetails.fatherName) history.push("/mainApplicant/fathersNames");
        else if (!mainAppReduxFormVal.educationStatus || existingCustomerValue) history.push("/mainApplicant/highestEducationLevel");
        else history.push("/mainApplicant/uploadAdharAndPan");

        break;
      case "/mainApplicant/fathersNames":
        dispatch(mainApplicantProcessVarList("Applicant_fatherName", mainAppReduxFormVal.Applicant_fatherName));
        if (!mainAppReduxFormVal.educationStatus) history.push("/mainApplicant/highestEducationLevel");
        else history.push("/mainApplicant/uploadAdharAndPan");

        break;
      case "/mainApplicant/howManyPartnersYouHave":
        // setapiLoading(true);
        if (mainAppReduxFormVal && mainAppReduxFormVal["No_Of_Partner"]["value"]) {
          let numberOfPartners = mainAppReduxFormVal["No_Of_Partner"]["value"];
          dispatch(mainApplicantProcessVarList("No_Of_Partner", `${parseInt(numberOfPartners)}`, "String"));
          dispatch(mainApplicantProcessVarList("Co_Applicant_Count", `${parseInt(numberOfPartners) - 1}`, "String"));
          history.replace(findFlow === 'newFlow' ? docListPaths[1] : docListPaths[0])

        }

        break;
      case "/mainApplicant/uploadAdharAndPan":
        setapiLoading(true);
        let panAndAadharUpdate = [];
        let existingPanNum = true;
        let checkPanDedupe: any;
        const missingData: any = {}
        let missingFillField = false;
        const pancardMissVal = mainApplicantProcessVal.pancardMissVal
        dispatch(mainApplicantProcessVarList("currentStage", "Applicant Screening Inputs", "String"));
        dispatch(mainApplicantProcessVarList("Applicant_isPanAvailable", 'YES', "String"));
        if (customeGet(mainAppReduxFormVal, "temppanCardVar.type", null)) tempVariableToPermenant('temppanCardVar')

        if (formValue && mainAppReduxFormVal && mainAppReduxFormVal.panCardVar) {

          let { value, valueInfo } = mainAppReduxFormVal.panCardVar;
          //check all pancard values is present or not
          if (!value) missingData.panCardNumber = false;
          for (let [key, value] of Object.entries(valueInfo)) {
            if (!value) missingData[key] = false;
          }

          if (missingData && Object.keys(missingData).length) {
            if (!pancardMissVal) dispatch(missingPanVal(missingData))
            checkPanDedupe = true;
            panAndAadharUpdate.push(true);
            existingPanNum = true;

          } else {
            const { dedupeVal, isExistingPan, panVerifyResp } = await panCardNumberUpdateHandler();
            if (dedupeVal === 'apilFailed') { message.info('Something went wrong please try again'); return; }
            checkPanDedupe = dedupeVal;
            panAndAadharUpdate.push(panVerifyResp);
            existingPanNum = isExistingPan;
          }
          const reduxPanMissState = mainApplicantProcessVal.pancardMissVal;
          if (reduxPanMissState && Object.keys(reduxPanMissState).length) missingFillField = true;

        } else {
          if (mainAppReduxFormVal.adharCard && (!mainAppReduxFormVal.adharCard.value || mainAppReduxFormVal.adharCard.value.length !== 12)) {
            missingData.aadharNumber = false;
            dispatch(missingPanVal(missingData))
          }
        }

        if (formValue && mainAppReduxFormVal && mainAppReduxFormVal.adharCard && existingPanNum) {


          dispatch(mainApplicantProcessVarList("Applicant_aadhaarAvailable", "YES", "String"));
          let { type, valueInfo, value } = mainAppReduxFormVal.adharCard;


          duplicateValActionCreator(value, `mainApplicant_aadharNumber`);

          dispatch(mainApplicantProcessVarList("aadharNumber", value, "String"));
          const aadharType = type === "aadhaar back" ? "aadharBackVar" : "aadharVar"

          dispatch(mainApplicantProcessVarList(aadharType, imageUpdateFormateHandler(mainAppReduxFormVal.adharCard), "String"));

          dispatch(mainApplicantProcessVarList(`${aadharType}_Masked`, valueInfo.maskImg, 'string'));

          if ((type === "aadhaar back" || type === "aadhaar front bottom") && !valueInfo.address) {
            // aadharBackVar
            // panAndAadharUpdate.push(aadharImageUpdateResp);

            if (panAndAadharUpdate.includes(false)) setapiLoading(false);
            else { history.push("/mainApplicant/adharCard"); setapiLoading(false); }
          } else if (1 > 2 && type === "aadhaar front top" && valueInfo.address && valueInfo.gender) {
            // history.push("/mainApplicant/showCurrentAddress");
            if (panAndAadharUpdate.includes(false)) setapiLoading(false);
            else {
              aadharCardMainAppSingleUploadHandler()

              dispatch(mainApplicantProcessVarList("aadharBackVar", imageUpdateFormateHandler(mainAppReduxFormVal.adharCard), "String"));

              // console.log(aadharCardVarDocResp);
              if (Object.keys(missingData).length || missingFillField) history.push('/mainApplicant/aadharMissvalue')
              else if (isMobileDeviceAvail) history.push('/mainApplicant/applicantImage')
              else if (iswebCameAvail) history.push('/mainApplicant/applicantImage')
              else history.push(`${path}/getAadharAddressFromUser`);

              setapiLoading(false);
            }
          } else {
            if (panAndAadharUpdate.includes(false)) setapiLoading(false);
            else {
              history.push("/mainApplicant/adharCard");
              setapiLoading(false);
            }

            // history.push("/mainApplicant/adharCard");
          }
        } else if (existingPanNum) {

          dispatch(mainApplicantProcessVarList("Applicant_aadhaarAvailable", "NO", "String"));

          // panAndAadharUpdate.push(aadharNotAvailResp);
          if (panAndAadharUpdate.includes(false)) setapiLoading(false);
          else {
            if (Object.keys(missingData).length || missingFillField) history.push('/mainApplicant/aadharMissvalue')
            else if (!mainAppReduxFormVal.adharCard) history.push(`${path}/ovdDocumentList`);
            else if (isMobileDeviceAvail || iswebCameAvail) history.push('/mainApplicant/applicantImage')
            // else if (iswebCameAvail) history.push('/mainApplicant/applicantImage')
            else history.push("/mainApplicant/gender");
            setapiLoading(false);
          }
        } else {
          setapiLoading(false);
          message.info(checkPanDedupe === 'api failure' ? 'something went wrong!' : !existingPanNum ? 'This pan number belongs to existing customer' : '')
        }

        break;
      case "/mainApplicant/adharCard":
        setapiLoading(true);
        let aadharAnotherType = mainAppReduxFormVal.aadharCardAnotherSide["type"];
        let aadharFrntType = mainAppReduxFormVal.adharCard["type"];
        const aadharTypeNext = aadharAnotherType === "aadhaar back" || aadharFrntType.toLowerCase().includes('front') ? "aadharBackVar" : "aadharVar"
        dispatch(mainApplicantProcessVarList(aadharTypeNext, imageUpdateFormateHandler(mainAppReduxFormVal.aadharCardAnotherSide), "String"));
        dispatch(mainApplicantProcessVarList(`${aadharTypeNext}_Masked`, mainAppReduxFormVal.aadharCardAnotherSide.valueInfo.maskImg, 'string'));
        let aadharFirstPage =
          mainAppReduxFormVal.aadharCardAnotherSide.valueInfo.parserResp,
          aadharSecPage = mainAppReduxFormVal.adharCard.valueInfo.parserResp,
          coAppAdharBothParser = [];
        coAppAdharBothParser.push(aadharFirstPage, aadharSecPage);


        dispatch(mainApplicantProcessVarList("aadharVar_docParseResp", JSON.stringify(coAppAdharBothParser), "String"));

        // if (aadharCardVarBothSideDocResp) 
        const missingVal = mainApplicantProcessVal.aadharMissVal;
        const missingValPan = mainApplicantProcessVal.pancardMissVal;
        if (missingVal || (missingValPan && Object.keys(missingValPan).length)) history.push('/mainApplicant/aadharMissvalue')
        else aadharMissingRoutehandler()
        setapiLoading(false);

        await allProcessVarUpdateHandler(instanceID, mainAppProcVarList);
        break;
      case '/mainApplicant/aadharMissvalue':
        setapiLoading(true);
        const aadharMissFormVal = mainAppReduxFormVal;
        const pincodeVal = aadharMissFormVal.Applicant_aadharPincode;
        const aadharNumUpdate = aadharMissFormVal.Applicant_aadharNumber;
        let pancardVal: any = mainAppReduxFormVal.panCardVar;
        const pancardMissValAvail = mainApplicantProcessVal.pancardMissVal;
        if (aadharNumUpdate || pancardMissValAvail.aadharNumber) {
          duplicateValActionCreator(aadharNumUpdate.value, `mainApplicant_aadharNumber`);

          dispatch(mainApplicantProcessVarList("aadharNumber", aadharNumUpdate.value, "String"));
        }
        let lengthOfMissingVal = Object.keys(pancardMissValAvail).length;
        if (pancardMissValAvail && (!pancardMissValAvail.hasOwnProperty('aadharNumber') && lengthOfMissingVal > 1)) {
          if (pancardMissValAvail.hasOwnProperty('fatherName') || (aadharMissFormVal && aadharMissFormVal.Applicant_fatherName)) pancardVal.valueInfo.fatherName = aadharMissFormVal.Applicant_fatherName.value;
          if (pancardMissValAvail.hasOwnProperty('fullName') || (aadharMissFormVal && aadharMissFormVal.businessOwnerName)) pancardVal.valueInfo.fullName = aadharMissFormVal.businessOwnerName.value;
          if (pancardMissValAvail.hasOwnProperty('Dob') || (aadharMissFormVal && aadharMissFormVal.dateOfBirth)) pancardVal.valueInfo.Dob = inputDateFormateChange(aadharMissFormVal.dateOfBirth.value);
          if (pancardMissValAvail.hasOwnProperty('panCardNumber') || (aadharMissFormVal && aadharMissFormVal.panCardNumber)) pancardVal.value = aadharMissFormVal.panCardNumber.value;

        }
        sectionpopulatore("mainApplicant", pancardVal, props);
        if (pincodeVal) {
          let resp: any = await GetcityStateNameBasedOnPinNumber(pincodeVal.value);
          let validResp = typeof resp === 'string' ? message.info(resp) : '';
          if (validResp) { setapiLoading(false); return '' };
          let { division, region, taluk, district, state }: any = resp;
          dispatch(getAddressBasedOnPincode({ division, region, taluk, district, state }));
        };
        if (mainApplicantProcessVal.pancardMissVal && (!pancardMissValAvail.hasOwnProperty('aadharNumber') && lengthOfMissingVal > 1)) {
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { panVerifyResp } = await panCardNumberUpdateHandler();
          if (!panVerifyResp) { setapiLoading(false); return '' };
        }
        aadharMissingRoutehandler();
        setapiLoading(false)
        await allProcessVarUpdateHandler(instanceID, mainAppProcVarList);
        break;
      case '/mainApplicant/applicantImage':
        dispatch(mainApplicantProcessVarList('Applicant_photo', imageUpdateFormateHandler(mainAppReduxFormVal.applicantPhoto), "String"))
        if ((formValue && mainAppReduxFormVal && mainAppReduxFormVal.adharCard && mainAppReduxFormVal.adharCard.valueInfo && mainAppReduxFormVal.adharCard.valueInfo.gender) ||
          (formValue && mainAppReduxFormVal && mainAppReduxFormVal.adharCardAnotherSide && mainAppReduxFormVal.adharCardAnotherSide.valueInfo && mainAppReduxFormVal.adharCardAnotherSide.valueInfo.gender)
        ) history.push(`${path}/getAadharAddressFromUser`)
        else history.push("/mainApplicant/gender");
        await allProcessVarUpdateHandler(instanceID, mainAppProcVarList);
        break;
      case "/mainApplicant/gender":

        if (customeGet(mainAppReduxFormVal, 'Applicant_otherIdProof.value', null)) {
          history.push(`${path}/getOvdAddressFromUser`);
          setapiLoading(false);
          return;
        }

        //gender
        dispatch(mainApplicantProcessVarList("gender", mainAppReduxFormVal.gender.value, "String"));
        dispatch(mainApplicantProcessVarList("addressType", "D05", "String"));

        // if (addrTypeResp && gender) {
        if (formValue && mainAppReduxFormVal.adharCard) {
          history.push(`${path}/getAadharAddressFromUser`);
          setapiLoading(false);
        } else {
          history.push(`${path}/curentResitentAddress`);
          setapiLoading(false);
        }
        // } else setapiLoading(false);
        break;
      case `${path}/getAadharAddressFromUser`:
        history.push(`${path}/showCurrentAddress`)
        break;
      case `${path}/getOvdAddressFromUser`:

        history.push("/mainApplicant/showOvdCurrentAddress")
        break;
      case `${path}/showOvdCurrentAddress`:
      case "/mainApplicant/showCurrentAddress":
        setapiLoading(true);
        const ovtFlow = location.pathname === `${path}/showOvdCurrentAddress` ? true : false;
        const varName = {
          isCurrentAddr: !ovtFlow ? 'Applicant_aadhaarAddrMatch' : 'Applicant_IdAddrCurrentMatch',
          addrType: !ovtFlow ? 'aadhaar' : 'ovdId'
        }

        const dynamicName = [
          `Applicant_${varName.addrType}_AddrHNo`,
          `Applicant_${varName.addrType}_AddrLine_1`,
          `Applicant_${varName.addrType}_AddrLine_2`,
          `Applicant_${varName.addrType}_AddrStreet`,
          `Applicant_${varName.addrType}_AddrLandMark`,
          `Applicant_${varName.addrType}_AddrPincode`,
          `Applicant_${varName.addrType}_AddrLocality`];


        const {
          [dynamicName[0]]: { value: houseNumber },
          [dynamicName[1]]: { value: line1 },
          [dynamicName[2]]: { value: line2 },
          [dynamicName[3]]: { value: street },
          [dynamicName[4]]: { value: landMark },
          [dynamicName[5]]: { value: pin },
          [dynamicName[6]]: { value: locality } } = mainAppReduxFormVal
        let genderVal = formValue["mainApplicant"]["gender"]["value"];

        if (['male', 'female'].includes(genderVal.toLowerCase())) genderVal = genderVal.toLowerCase() === 'male' ? 'GN001' : 'GN002'

        dispatch(mainApplicantProcessVarList("gender", genderVal, "String"));
        if (
          /*  isThisYourCurrentAddress && */
          mainAppReduxFormVal[varName.isCurrentAddr].value === "Yes" &&
          houseNumber &&
          street &&
          pin &&
          line1 &&
          line2 && landMark && locality
        ) {

          const idProofVal = customeGet(mainAppProcVarList, 'Applicant_otherIdProof.value', null)
          if (idProofVal) dispatch(mainApplicantProcessVarList('Applicant_AddrDocsProof', idProofVal, 'String'));
          setapiLoading(true);
          await deleteAdddrDocDel();
          if (businessRegisterType === "LC003") { setapiLoading(false); return history.push(reporteeDetailsPath[0]) }
          const fistApiStatus = await firstHitHanlder();
          if (!fistApiStatus) {
            if(fistApiStatus === false)history.push(`${path}/apiFailed`);
            return setapiLoading(false);
          }
          let mainAppCompleteResp = await maiApplicantCompleteHandler();
          let b18resp = await b18CompleteHandler();
          const bureauResp = await generatebureau();
          if (bureauResp === 'Application rejected') return;
          if (mainAppCompleteResp && b18resp && bureauResp) {
            dispatch(mainApplicantCompleteStatus(true));
            setapiLoading(false);
            // } else history.goBack()
          } else {
            history.push(`${path}/apiFailed`);

            setapiLoading(false);
          }
        } else {
          if (existingCustomerValue && existingCustomerValue.applicantDetails) {

            let ResiAddr: any = {}
            dynamicName.map(variable => {
              const updateResi = variable.replace(varName.addrType, 'Resi');
              return ResiAddr[updateResi] = { value: '', type: 'String', valueInfo: {} }
            })
            sectionpopulatore("mainApplicant", ResiAddr, props);
            dispatch(mainApplicantProcessVarList("", ResiAddr, ""));
          }
          history.push("/mainApplicant/curentResitentAddress");
          setapiLoading(false);
        }
        break;
      case "/mainApplicant/curentResitentAddress":
        setapiLoading(true);

        let currentResi: any = await currentResiAddressUpdate(mainAppReduxFormVal, currentResiAddress, instanceID, "Resi");
        Object.keys(currentResi).map((proceVarName: any) => {
          return dispatch(mainApplicantProcessVarList(proceVarName, currentResi[proceVarName]));
        });

        if (mainAppReduxFormVal.Applicant_aadhaarAddrMatch && mainAppReduxFormVal.Applicant_aadhaarAddrMatch.value === "Yes") {
          let currenResiAddrToSetAadhar: any = await currentResiAddressUpdate(mainAppReduxFormVal, currentResiAddress, instanceID, "aadhaar");

          Object.keys(currenResiAddrToSetAadhar).map((proceVarName: any) => {
            return dispatch(mainApplicantProcessVarList(proceVarName, currenResiAddrToSetAadhar[proceVarName]));
          });
        }
        if (currentResi) {
          setapiLoading(false);
          history.push(`${path}/currenResidentAddressProof`);
        } else setapiLoading(false);

        // currentResiAddressUpdate()
        break;
      case `${path}/ovdDocumentList`:
      case `${path}/currenResidentAddressProof`:
        const variableName = location.pathname === `${path}/ovdDocumentList` ? "Applicant_otherIdProof" : 'Applicant_AddrDocsProof';
        let mainAppCurrResiAddProof = mainAppReduxFormVal[variableName].valueInfo.value;
        if (mainAppCurrResiAddProof === 'doNotHave') {
          setapiLoading(true);

          const businessName = processVariableUpdateList && processVariableUpdateList.eligibile_BusinessName.value;
          const reason = 'main applicant address prood document not available'
          const response = await rejectAppWhenDocNotHave('doNotHave', reason, "Applicant Screening Inputs", loginRegState, businessName, history,)
          if (response) setapiLoading(false);
          return;
        }
        const ExistingCustAppData = existingCustomerValue && existingCustomerValue.applicantDetails;
        if (ExistingCustAppData) {
          const ovdAddress: any = {}
          for (let key of Object.keys(ExistingCustAppData)) {
            ovdAddress[existingCustomerMainApp(key, 'ovdId', true)] = {
              value: ExistingCustAppData[key],
              type: 'String',
              valueInfo: {}
            }
          }
          console.log(ovdAddress)
          sectionpopulatore("mainApplicant", ovdAddress, props);
          dispatch(mainApplicantProcessVarList("", ovdAddress, ""));
        }
        dispatch(mainApplicantProcessVarList(variableName, mainAppReduxFormVal[variableName].value, "String"));

        if (variableName.includes('Applicant_otherIdProof')) history.push("/mainApplicant/ovdaddressProofDocuments");
        else history.push("/mainApplicant/addressProofDocuments");
        break;
      case `${path}/ovdaddressProofDocuments`:
      case `${path}/addressProofDocuments`:

        const proofType: any = location.pathname === `${path}/ovdaddressProofDocuments` ? "Applicant_otherIdProof" : 'Applicant_AddrDocsProof';
        const addrproofType: any = location.pathname !== `${path}/addressProofDocuments` ? 'Applicant_AddrDocsProof' : 'Applicant_otherIdProof';

        setapiLoading(true);
        let addressType = mainAppReduxFormVal[proofType].value;
        let uploaderName: any;
        let docDeleteList: any = []
        // eslint-disable-next-line array-callback-return
        addressProofDocs.map((value: any) => {
          const ovdtype = customeGet(mainAppReduxFormVal, `${addrproofType}.value`, null)
          if (value["proofVal"].toLowerCase()?.replace(/\s/g, '') === addressType.toLowerCase()?.replace(/\s/g, '')) uploaderName = value;
          else if (ovdtype && ovdtype !== value["proofVal"]) {
            if (mainAppReduxFormVal.hasOwnProperty(value.name)) {
              dispatch(unregisterField('mainApplicant', value.name))
              sectionpopulatore('mainApplicant', { [value.name]: { value: '', type: 'String', valueInfo: {} } }, props);
            }
            if (mainAppProcVarList.hasOwnProperty(value.name)) docDeleteList = [...docDeleteList, `${value.name}_docParseResp`, value.name]
            if (value.name.includes('Applicant_AddrProofBankStatement_Img' || 'Applicant_AddrProofRentalAgreement_Img') || value.name.includes('Applicant_AddrProofUtilityBill_Img')) return '';
            if (mainAppReduxFormVal.hasOwnProperty(value.name2)) {
              sectionpopulatore('mainApplicant', { [value.name2]: { value: '', type: 'String', valueInfo: {} } }, props);
              dispatch(unregisterField('mainApplicant', value.name2))
            }
            if (mainAppProcVarList.hasOwnProperty(value.NumUpdate)) docDeleteList = [...docDeleteList, `${value.name2}`, `${value.NumUpdate}`]
            if (value.name.includes('passport') && mainAppProcVarList.hasOwnProperty('passportDoi' || 'passportFileNumber')) docDeleteList = [...docDeleteList, 'passportDoi', 'passportFileNumber']
            // break;
          }

        });
        //delete these variable local storage as well as camunda
        docDeleteList.map((variable: any) => dispatch(resetMainAppstateVal({ value: variable })));
        if (docDeleteList.length) await allProcessVarUpdateHandler(instanceID, docDeleteList, true)
        const fileName = uploaderName["name"]
        let imageInfo: any = mainAppReduxFormVal[fileName];
        dispatch(mainApplicantProcessVarList(fileName, imageUpdateFormateHandler(imageInfo), "String"));
        const docType = fileName === "voterIdsecondIdVar" || fileName === "passportsecondIdVar" ? true : false;

        if (docType) {
          // address proof document number update 
          if (mainAppReduxFormVal[fileName]["value"])
            duplicateValActionCreator(mainAppReduxFormVal[fileName]["value"], uploaderName["NumUpdate"]);
          //mobile num update
          setapiLoading(false);
          if (docType && proofType.includes('Applicant_otherIdProof')) return history.push("/mainApplicant/ovdaddressProofDocSecond");
          history.push("/mainApplicant/addressProofDocSecond");
        } else {
          if (fileName === "dlsecondIdVar") {
            const dlFront = mainAppReduxFormVal['dlsecondIdVar']
            sectionpopulatore("mainApplicant", { dlsecondBackIdVar: { ...dlFront } }, props);
            setTimeout(() => addressProofDocRouteHandler(), 2000)
          } else {
            // if (!mainAppReduxFormVal.adharCard) { setapiLoading(false); history.push("/mainApplicant/addressOvdAcknowledgement"); }
            // else {
            dispatch(mainApplicantProcessVarList('Applicant_otherIdAcknowledged', true, "Boolean"));
            sectionpopulatore("mainApplicant", { Applicant_otherIdAcknowledged: { value: true, type: 'Booelan', valueInfo: {} } }, props);
            const fistApiStatus = await firstHitHanlder();
            if (!fistApiStatus) {
              if(fistApiStatus === false)history.push(`${path}/apiFailed`);
              return setapiLoading(false);
            }
           
            let b18resp = await b18CompleteHandler();
            let mainAppCompleteResp = await maiApplicantCompleteHandler();
            const bureauResp = await generatebureau();
            if (bureauResp === 'Application rejected') return;
            if (mainAppCompleteResp && b18resp && bureauResp) {
              dispatch(mainApplicantCompleteStatus(true));
              //processVaruableudate flo
              setapiLoading(false);
            } else {
              history.push(`${path}/apiFailed`);
              setapiLoading(false);
            }
          }
        }

        break;
      case `${path}/addressOvdAcknowledgement`:
        await completeHandler();
        break;
      case `${path}/addressProofDocSecond`:
      case `${path}/ovdaddressProofDocSecond`:
        addressProofDocRouteHandler()

        break;
      case `${path}/missingDocValue`:
      case `${path}/missingOvdDocValue`:
        const varType = location.pathname.includes('missingOvdDocValue') ? 'Applicant_otherIdProof' : 'Applicant_AddrDocsProof'

        setapiLoading(true)
        {
          let docDetailAddress = mainAppReduxFormVal[varType].value;
          let mainAppAddrProofDoc = mainAppReduxFormVal;
          let uploaderNameSec;
          // eslint-disable-next-line array-callback-return
          addressProofDocs.map((value: any) => { if (value["proofVal"] === docDetailAddress) uploaderNameSec = value; });
          documnetSecondPageUpdate(uploaderNameSec, mainAppAddrProofDoc)
        }
        break;
      case `${path}/apiFailed`:
        setapiLoading(true);

        const fistApiStatus = await firstHitHanlder();
        if (!fistApiStatus) {
          if(fistApiStatus === false)history.push(`${path}/apiFailed`);
          return setapiLoading(false);
        }
        let mainAppCompleteRespRetry = await maiApplicantCompleteHandler();
        let b18respRetry = await b18CompleteHandler();
        const bureauResp = await generatebureau();
        if (bureauResp === 'Application rejected') return;
        if (mainAppCompleteRespRetry && b18respRetry && bureauResp) {
          await dispatch(mainApplicantCompleteStatus(true));
          setapiLoading(false);
        } else {
          // history.push(`${path}/apiFailed`);
          setapiLoading(false);
        }
        break;
      // coapplicant addition and deletion routes
      case `${path}/selectRmList`:
        dispatch(deletionCount(0));
        history.push(`${path}/selectRmReason`)
        break
      case `${path}/selectRmReason`:

        history.push(`${path}/addtionDeletionDocs`)
        break;
      case `${path}/addtionDeletionDocs`:
        const { coAppDelList, coAppCurrentList } = mainApplicantProcessVal;
        const getCurrCnt = coAppDelList[coAppCurrentList + 1]
        if (getCurrCnt) {
          dispatch(deletionCount(coAppCurrentList + 1));
          history.push(`${path}/selectRmReason`)
        } else {

          const { businessEntity: { businessRegisteredAs } } = existingCustomerValue;
          if (getloanType === 'lap') { addtionDeletion(); return; }
          businessRegisteredAs.includes('Proprietorship') ? addtionDeletion('NO') : history.push(`${path}/doYouWantAddCoApp`)
        }
        break;
      case `${path}/proceedToAddNxtCoApp`:
        history.push(`${path}/newCoAppCnt`);
        break;
      case `${path}/newCoAppCnt`:
        dispatch(newCoAppAddCnt(1));
        if (getloanType === 'lap') {
          // CoApp${urlParam.id}_coownerOfHouse
          let noAppPartner = customeGet(processVariableUpdateList, 'existCust_PresentInfo_Original.value', null) || customeGet(processVariableUpdateList, 'existCust_PresentInfo.value', null);
          const count = noAppPartner.coApplicantDetails.length;
          const isNoSelected = new Array(count).fill('coApp').some((value, index) => customeGet(mainAppProcVarList, `CoApp${index + 1}_coownerOfHouse.value`, null) === 'NO');

          if (isNoSelected) history.push(`${path}/wantDoDeleteCoApp`);
          else addtionDeletion();
          return
        }
        if (notSinglePersonFlow) history.push(`${path}/addtionProofDoc`);

        break;
      case `${path}/addtionProofDoc`:

        const totalNewCoAppCnt = customeGet(formValue, `mainApplicant.existCust_newCoAppCount.value`, null);
        dispatch(mainApplicantProcessVarList('existCust_newCoAppCount', totalNewCoAppCnt, 'String'))
        const { newCoAppAddCnt: currentCnt } = mainApplicantProcessVal
        if (currentCnt < totalNewCoAppCnt) { dispatch(newCoAppAddCnt(currentCnt + 1)); history.push(`${path}/addtionProofDoc`) }
        else {
          addtionDeletion();
        }
        break;
      default:
        history.push("/mainApplicant");
        break;
    }
  };
  async function addtionDeletion(param?: any) {
    let totalNewCoAppCnt = +customeGet(formValue, `mainApplicant.existCust_newCoAppCount.value`, null) ?? 0;
    const totalDelCnt = customeGet(mainApplicantProcessVal, `coAppDelList`, null) ? mainApplicantProcessVal.coAppDelList : 0;
    let noAppPartner = customeGet(processVariableUpdateList, 'existCust_PresentInfo_Original.value', null) || customeGet(processVariableUpdateList, 'existCust_PresentInfo.value', null);
    // const coAppCnt = customeGet(formValue, `mainApplicant.Co_Applicant_Count.value`, null);
    noAppPartner = noAppPartner?.coApplicantDetails?.length;
    const currCoAppCnt = (noAppPartner - Number((totalDelCnt && totalDelCnt.length) || 0)) + totalNewCoAppCnt || 1;
    dispatch(mainApplicantProcessVarList('No_Of_Partner', `${currCoAppCnt + 1}`, 'String'))
    dispatch(mainApplicantProcessVarList('Co_Applicant_Count', `${currCoAppCnt}`, 'String'));
    let latestDataUpdate: any = {
      No_Of_Partner: { value: `${currCoAppCnt + 1}`, type: 'String', valueInfo: {} },
      Co_Applicant_Count: { value: `${currCoAppCnt}`, type: 'String', valueInfo: {} },

    }
    if (param) latestDataUpdate['existCust_coAppNewAdd'] = { value: param, valueInfo: {}, type: 'String' }
    if (totalNewCoAppCnt) latestDataUpdate['existCust_newCoAppCount'] = { value: totalNewCoAppCnt, valueInfo: {}, type: 'String' }

    const cloneExistVal = { ...existingCustomerValue };
    const getObjLen = cloneExistVal.coApplicantDetails && (cloneExistVal.coApplicantDetails[cloneExistVal.coApplicantDetails.length - 1].hasOwnProperty('mobileNumber') || cloneExistVal.coApplicantDetails[0].hasOwnProperty('mobileNumber')) ? true : false;
    //  < currCoAppCnt;
    const getCustType = SinglePersonFlow && getloanType !== 'lap' ? 'CoApp_Family' : 'CoApp';
    const filterVal = getObjLen && totalDelCnt ? cloneExistVal.coApplicantDetails.map((value: any, index: any) => ({ ...value, coAppRegType: `${index + 1}` })).filter((value: any) => !totalDelCnt.includes(parseInt(value.coAppRegType))).map((value: any, index: any) => ({ ...value, customerIndex: `CoApplicant${index + 1}`, coAppRegType: `${getCustType}${index + 1}` })) : cloneExistVal.coApplicantDetails;
    let coOwnerHouse: any = []

    filterVal.map((value: any, index: any) => {
      const ownerType = customeGet(mainApplicantProcessVal, `mainApplicantProcessVarList.${value.coAppRegType}_coownerOfHouse.value`, null) === 'YES' || !value.hasOwnProperty('customerName') ? true : false;
      if (ownerType) return coOwnerHouse.push(`CoApp${index + 1}`)
      return '';
    });
    const addNewFile = getObjLen && totalNewCoAppCnt && currCoAppCnt !== filterVal.length ? new Array(totalNewCoAppCnt).fill('new') : filterVal;
    if (getObjLen && Array.isArray(addNewFile) && totalNewCoAppCnt && currCoAppCnt !== filterVal.length) addNewFile.map(() => filterVal.push({}));
    dispatch(existingCustomerValues({ ...cloneExistVal, coApplicantDetails: filterVal.length ? filterVal : [{}] }));
    coOwnerHouse = coOwnerHouse.length ? coOwnerHouse : [`CoApp1`];
    //check business type 
    function appRelation() {
      return businessRegisterType === "LC002" ? 'partner ' : businessRegisterType === "LC003" ? "Director" : '';


    }
    filterVal.forEach((element: any, index: number) => {
      if ('customerName' in element) filterVal[index] = { ...element, ...(getloanType && getloanType === 'lap' && { app_relation: appRelation() }) }
    });
    const data: any = {
      existCust_PresentInfo: { valueInfo: {}, type: "Json", value: JSON.stringify({ ...cloneExistVal, coApplicantDetails: filterVal }) },
      existCust_coAppInfoValidated: { valueInfo: {}, type: "Boolean", value: true },
      showExistCoAppInfoCard: { valueInfo: {}, type: "Boolean", value: true },
      property_ownerCustType: { valueInfo: {}, type: "Json", value: JSON.stringify(coOwnerHouse) },
    }
    const prsentInfo = JSON.stringify({ ...cloneExistVal, coApplicantDetails: filterVal });
    dispatch(mainApplicantProcessVarList('existCust_PresentInfo', prsentInfo, 'Json'))
    dispatch(mainApplicantProcessVarList('property_ownerCustType', JSON.stringify(coOwnerHouse), 'Json'))
    dispatch(eligibilityProcessVarUpdate('existCust_PresentInfo', prsentInfo, 'Json'))
    sectionpopulatore("eligibilityCheck", { existCust_PresentInfo: { value: prsentInfo, valueInfo: {}, type: 'Json' } }, props);
    if (filterVal[0] && filterVal[0].hasOwnProperty('mobileNumber')) {
      if (cloneExistVal['businessEntity'].businessRegisteredAs.includes('Private') || cloneExistVal['businessEntity'].businessRegisteredAs.includes('Partnership') || getloanType === 'lap') {
        filterVal.map((value: any, index: any) => {
          if (!value.hasOwnProperty('mobileNumber')) return '';
          latestDataUpdate[`CoApp${index + 1}_existCustUrnData`] = { value: JSON.stringify({ ...value }), valueInfo: {}, type: "Json" }
          const urnData = JSON.stringify({ ...value })
          dispatch(eligibilityProcessVarUpdate(`CoApp${index + 1}_existCustUrnData`, urnData, 'Json'));
          sectionpopulatore("eligibilityCheck", { CoApp_Family_existCustUrnData: { value: urnData, valueInfo: {}, type: 'Json' } }, props);
          return dispatch(mainApplicantProcessVarList(`CoApp${index + 1}_existCustUrnData`, urnData, 'Json'));
        })
        const getDelType = totalDelCnt && totalDelCnt.map((value: any) => `CoApp${value}`)
        if (getDelType) latestDataUpdate['existCust_deleteCoAppTypes'] = { value: JSON.stringify(getDelType), type: 'String', valueInfo: {} };
        latestDataUpdate['showPartner_CoApp1'] = { value: true, type: 'boolean', valueInfo: {} };
        dispatch(mainApplicantProcessVarList('showPartner_CoApp1', true, 'boolean'))
      } else {
        latestDataUpdate[`CoApp_Family_existCustUrnData`] = { value: JSON.stringify({ ...filterVal[0] }), valueInfo: {}, type: "Json" }
        const coAppUrnData = JSON.stringify({ ...filterVal[0] });
        dispatch(mainApplicantProcessVarList(`CoApp_Family_existCustUrnData`, coAppUrnData, 'Json'));
        dispatch(eligibilityProcessVarUpdate(`CoApp_Family_existCustUrnData`, coAppUrnData, 'Json'));
        sectionpopulatore("eligibilityCheck", { CoApp_Family_existCustUrnData: { value: coAppUrnData, valueInfo: {}, type: 'Json' } }, props);

        dispatch(mainApplicantProcessVarList(`existCust_coAppNewAdd`, 'YES', 'String'));
        latestDataUpdate['existCust_deleteCoAppTypes'] = { value: JSON.stringify(['CoApp_Family']), type: 'String', valueInfo: {} }
        latestDataUpdate['showCoApplicantCard'] = { value: true, type: 'Boolean', valueInfo: {} }
        if (totalNewCoAppCnt) latestDataUpdate['existCust_coAppNewAdd'] = { value: 'NO', valueInfo: {}, type: 'String' }
        latestDataUpdate['existCust_coAppNewAdd'] = { value: 'NO', valueInfo: {}, type: 'String' }
        latestDataUpdate['existCust_coAppDelete'] = { value: 'NO', valueInfo: {}, type: 'String' }
        dispatch(mainApplicantProcessVarList("showCoApplicantCard", true, "boolean"));
      }
      const updateData = await allProcessVarUpdateHandler(instanceID, { ...mainAppProcVarList, ...latestDataUpdate, ...data });
      if (updateData) { history.replace(`/coApplicant/documentLists`) };
    } else {
      const custType = cloneExistVal['businessEntity'].businessRegisteredAs.includes('Private') || cloneExistVal['businessEntity'].businessRegisteredAs.includes('Partnership') || getloanType === 'lap' ? 'CoApp1' : 'CoApp_Family';
      latestDataUpdate[`${custType}_existCustUrnData`] = { value: JSON.stringify({}), valueInfo: {}, type: "Json" }
      dispatch(mainApplicantProcessVarList(`${custType}_existCustUrnData`, JSON.stringify({}), 'Json'));
      dispatch(eligibilityProcessVarUpdate(`${custType}_existCustUrnData`, JSON.stringify({}), 'Json'));
      dispatch(mainApplicantProcessVarList(`existCust_coAppNewAdd`, 'YES', 'String'));
      dispatch(mainApplicantProcessVarList(`existCust_PresentInfo`, '', 'String'));
      dispatch(eligibilityProcessVarUpdate(`existCust_PresentInfo`, '', 'String'));
      sectionpopulatore("eligibilityCheck", { existCust_PresentInfo: { value: '', valueInfo: {}, type: 'Json' } }, props);
      sectionpopulatore("eligibilityCheck", { [`${custType}_existCustUrnData`]: { value: JSON.stringify({}), valueInfo: {}, type: 'Json' } }, props);


      latestDataUpdate['existCust_PresentInfo'] = { value: '', type: 'String', valueInfo: {} }
      latestDataUpdate['existCust_deleteCoAppTypes'] = { value: JSON.stringify([`${custType}`]), type: 'String', valueInfo: {} }
      latestDataUpdate['existCust_coAppNewAdd'] = { value: 'YES', valueInfo: {}, type: 'String' }
      latestDataUpdate['existCust_newCoAppCount'] = { value: '1', valueInfo: {}, type: 'String' }
      if (custType !== 'CoApp_Family') {
        dispatch(mainApplicantProcessVarList('showPartner_CoApp1', true, 'boolean'))
        latestDataUpdate['showPartner_CoApp1'] = { value: true, type: 'boolean', valueInfo: {} };
      } else {
        latestDataUpdate['showCoApplicantCard'] = { value: true, type: 'Boolean', valueInfo: {} }
        dispatch(mainApplicantProcessVarList("showCoApplicantCard", true, "boolean"));
      }
      dispatch(existingCustomerValues({ ...cloneExistVal, coApplicantDetails: filterVal.length ? filterVal : [{}] }));

      const updateDataResp = await allProcessVarUpdateHandler(instanceID, { ...mainAppProcVarList, ...latestDataUpdate, ...data });
      if (updateDataResp) history.push('/coApplicant')
    }
  }

  //address proof doc second page and dl front page route handler 
  async function addressProofDocRouteHandler() {
    setapiLoading(true);
    const ovdAddrFlow = location.pathname.includes('ovd');
    const varName: any = ovdAddrFlow ? "Applicant_otherIdProof" : 'Applicant_AddrDocsProof';
    //address proof docs infor update
    let uploaderNameSec: any,
      // apiCompleteArr = [],
      docDetailAddress = mainAppReduxFormVal[varName].value,
      mainAppAddrProofDoc = mainAppReduxFormVal;

    addressProofDocs.forEach((value: any) => { if (value["proofVal"] === docDetailAddress) uploaderNameSec = value; });

    const addProofFirstPage = mainAppAddrProofDoc[uploaderNameSec.name]["valueInfo"]["parserResp"];
    let addProofSecondtPage;
    if (mainAppAddrProofDoc[uploaderNameSec.name2]) addProofSecondtPage = mainAppAddrProofDoc[uploaderNameSec.name2].valueInfo.parserResp;
    else addProofSecondtPage = addProofFirstPage
    const docsBothSideParseResp = [];
    docsBothSideParseResp.push(addProofFirstPage, addProofSecondtPage);
    dispatch(mainApplicantProcessVarList(`${uploaderNameSec.name}_docParseResp`, JSON.stringify(docsBothSideParseResp), "String"));

    const missingValue = addressProofDocumentValueCheck(uploaderNameSec, mainAppAddrProofDoc);
    if (Object.keys(missingValue).length) {
      dispatch(missingDocuValues(missingValue))
      if (ovdAddrFlow) history.push(`${path}/missingOvdDocValue`);
      else history.push(`${path}/missingDocValue`);
      setapiLoading(false);
      return '';

    } else await documnetSecondPageUpdate(uploaderNameSec, mainAppAddrProofDoc)
  }



  ///pancard values missing so i have to update this variable two separate places
  async function panCardNumberUpdateHandler() {
    let { value, valueInfo: { fullName, Dob, fatherName, parserResp }, } = mainAppReduxFormVal.panCardVar;

    const checkPanDedupe: any = 'NewFlow';/*  await ExistingCustomerPanNumber(value, applicationId); */
    if (checkPanDedupe === 'apiFailure') { setapiLoading(false); return { dedupeVal: 'apilFailed' } };
    let applicantPanVerifyData = checkPanDedupe && checkPanDedupe === 'NewFlow' ? true : false;
    const existingPanNum = applicantPanVerifyData;
    //existing customer pan number 
    if (!existingPanNum) {

      switchToExitCust()

      // history.push("/contactUs-kinaraExistingCustomer")

      setapiLoading(false);
      return;
    }
    dispatch(mainApplicantProcessVarList("applicantDedupeVerified", applicantPanVerifyData, "boolean"));

    duplicateValActionCreator(value, `mainApplicant_panCardNumber`);

    let parVerifyReps = existingCustomerValue.applicantDetails ? true : await panVerifyHandler(Dob, fullName, value, instanceID, data, "applicant_PANVerified_Resp");

    //audit logs event logger fired
    let auditLogDataResp: any = await documentUploadCustomeEventLogger('mainApplicantIdProof', data, auditLogData);
    let updatedVar = JSON.stringify({ [auditLogDataResp.eventName]: auditLogDataResp, ...auditLogData })
    let updateVar = await processVariableUpdate(instanceID, 'auditlogs', updatedVar, 'd', 'Json');
    dispatch(auditLogsData(updatedVar))
    if (!updateVar || !auditLogData) return message.info('Something went wrong  try again ')

    let panImageFomate = imageUpdateFormateHandler(mainAppReduxFormVal.panCardVar);
    dispatch(mainApplicantProcessVarList("panCardVar", panImageFomate, "String"));
    dispatch(mainApplicantProcessVarList("panCardNumber", value, "String"));
    dispatch(mainApplicantProcessVarList("Applicant_fatherName", fatherName, "String"));
    dispatch(mainApplicantProcessVarList("businessOwnerName", fullName, "String"));
    dispatch(mainApplicantProcessVarList("panCardVar_docParseResp", JSON.stringify([{ ...parserResp }]), "String"));
    let dobValue = Dob && Object.keys(parserResp).length ? getISODate(Dob) : Dob ? new Date(Dob).toISOString() : '';
    if (Dob) dispatch(mainApplicantProcessVarList("dateOfBirth", dobValue, "String", Dob));


    // panAndAadharUpdate.push(parVerifyReps);
    return {
      dedupeVal: checkPanDedupe,
      isExistingPan: existingPanNum,
      panVerifyResp: parVerifyReps

    }
  }

  //current address resi address yes then address proof type and document should be delete 
  async function deleteAdddrDocDel() {
    let addressType = mainAppReduxFormVal.Applicant_AddrDocsProof && mainAppReduxFormVal.Applicant_AddrDocsProof.value;
    if (!addressType) return '';
    let docDeleteList: any = ['Applicant_AddrDocsProof'];
    dispatch(unregisterField('mainApplicant', 'Applicant_AddrDocsProof'))
    sectionpopulatore('mainApplicant', { Applicant_AddrDocsProof: { value: '', type: 'String', valueInfo: {} } }, props);
    // eslint-disable-next-line array-callback-return
    addressProofDocs.map((value: any) => {
      if (value["proofVal"].toLowerCase().replaceAll(' ', '') === addressType.toLowerCase().replaceAll(' ', '')) {
        if (mainAppReduxFormVal.hasOwnProperty(value.name)) {
          dispatch(unregisterField('mainApplicant', value.name))
          sectionpopulatore('mainApplicant', { [value.name]: { value: '', type: 'String', valueInfo: {} } }, props);
        }
        if (mainAppProcVarList.hasOwnProperty(value.name)) docDeleteList = [...docDeleteList, `${value.name}_docParseResp`, value.name]
        if (value.name.includes('RentalAgreement' || 'BankStatement')) return '';
        if (mainAppReduxFormVal.hasOwnProperty(value.name2)) {
          sectionpopulatore('mainApplicant', { [value.name2]: { value: '', type: 'String', valueInfo: {} } }, props);
          dispatch(unregisterField('mainApplicant', value.name2))
        }
        if (mainAppProcVarList.hasOwnProperty(value.NumUpdate)) docDeleteList = [...docDeleteList, `${value.name2}`, `${value.NumUpdate}`]
        if (value.name.includes('passport') && mainAppProcVarList.hasOwnProperty('passportDoi' || 'passportFileNumber')) docDeleteList = [...docDeleteList, 'passportDoi', 'passportFileNumber']
      }

    });
    //delete these variable local storage as well as camunda
    if (docDeleteList.length) {
      docDeleteList.map((variable: any) => dispatch(resetMainAppstateVal({ value: variable })));
      await allProcessVarUpdateHandler(instanceID, docDeleteList, true)
    }
  }


  useEffect(() => {
    const variable = { ...processVariableUpdateList, ...mainAppProcVarList };
    allProcessVarUpdateHandler(instanceID, variable);
    serviceApi.post(pushDataDW, variable);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname])

  async function switchToExitCust() {
    const gettingPhoneResp = { ...mainAppProcVarList.Applicant_dedupeKycIndividual_Resp }
    let deletionResp = await variableDeletion(instanceID);
    if (deletionResp) {
      history.push('/existingCustomerMsg');
      window.addEventListener("popstate", () => { history.go(1); });
      window.history.pushState(null, '', window.location.href);
      window.history.pushState(null, '', window.location.href);
      switchToExistingCustomer(dispatch, resetLogRegStateAction, resetMainAppstateVal, resetEligibilityStateValue, resetCoAppStateVal)
      let formNames = ['eligibilityCheck', 'mainApplicant', 'coApplicant']
      resetFormValue(dispatch, reset, formNames);
      dispatch(customEventLoggerUpdate({ ...customeEventData, customerType: 'Existing' }));
      dispatch(mainApplicantProcessVarList('Applicant_dedupeKycIndividual_Resp', gettingPhoneResp.value, 'String'))
    } else message.info('Something went wrong, please try again');
  }

  //aadhar card next page or aadhar missing page route handler
  function aadharMissingRoutehandler() {
    if (!mainAppReduxFormVal.hasOwnProperty('adharCard')) history.push('/mainApplicant/ovdDocumentList')
    else if (isMobileDeviceAvail) history.push('/mainApplicant/applicantImage')
    else if (iswebCameAvail) history.push('/mainApplicant/applicantImage')
    else history.push(`${path}/getAadharAddressFromUser`);
  }

  //single side image value update both side variable
  if (location.pathname === '/mainApplicant/addressProofDocuments') {
    const dlFront = mainAppReduxFormVal['dlsecondIdVar']
    if (dlFront && !mainAppReduxFormVal.dlsecondBackIdVar) sectionpopulatore("mainApplicant", { dlsecondBackIdVar: { ...dlFront } }, props);
  }


  // ***********
  // single upload aadhar card front and back image 
  function aadharCardMainAppSingleUploadHandler() {

    dispatch(mainApplicantProcessVarList("aadharBackVar", imageUpdateFormateHandler(mainAppReduxFormVal.adharCard), "String"));
    dispatch(mainApplicantProcessVarList("aadharVar_docParseResp", JSON.stringify([{ ...mainAppReduxFormVal.adharCard["valueInfo"]["parserResp"] },]), "String"));
  }


  // address pfood document check if all doc has number and file number doi values
  async function documnetSecondPageUpdate(uploaderNameSec: any, mainAppAddrProofDoc: any) {
    // apiCompleteArr.push(aadressProofDocUpdate);

    if (uploaderNameSec.name === "dlsecondIdVar") {
      let dlNum = customeGet(mainAppAddrProofDoc, "dlsecondIdVar.value", null) || customeGet(mainAppAddrProofDoc, "dlsecondBackIdVar.value", null)
      // dlNumber = await processVariableUpdate(instanceID, "dlNumber", dlNum, data);
      if (!dlNum) dlNum = mainAppAddrProofDoc.Applicant_dlNumber.value
      dispatch(mainApplicantProcessVarList("dlNumber", dlNum, "String"));
      duplicateValActionCreator(dlNum, 'dlNumber');

      // apiCompleteArr.push(dlNumber);
    } else if (uploaderNameSec.name === "voterIdsecondIdVar") {
      let voterNumber = customeGet(mainAppAddrProofDoc, "voterIdsecondIdVar.value", null) || customeGet(mainAppAddrProofDoc, "voterIdsecondBackIdVar.value", null);
      if (!voterNumber) voterNumber = mainAppAddrProofDoc.Applicant_voterIdNumber.value
      dispatch(mainApplicantProcessVarList("voterIdNumber", voterNumber, "String"));
      duplicateValActionCreator(voterNumber, 'voterIdNumber');

      // apiCompleteArr.push(voterIndNum);
    } else if (uploaderNameSec.name === "passportsecondIdVar") {
      let passportNumberValuesGet = mainAppAddrProofDoc["passportsecondIdVar"]["value"] ? mainAppAddrProofDoc["passportsecondIdVar"]["value"] : mainAppAddrProofDoc["passportBacksecondIdVar"]["value"];
      if (!passportNumberValuesGet) passportNumberValuesGet = mainAppAddrProofDoc.Applicant_passportNumber.value;
      const passPortFirstPage = mainAppAddrProofDoc["passportsecondIdVar"]["valueInfo"];
      const passPortSecondPage = mainAppAddrProofDoc["passportBacksecondIdVar"]['valueInfo'];

      let fileNumber = passPortFirstPage["passport_file_number"] || passPortSecondPage["passport_file_number"];
      if (!fileNumber) fileNumber = mainAppAddrProofDoc.Applicant_passportFileNumber.value;

      let passportissueDate = passPortFirstPage.date_of_issue ? passPortFirstPage.date_of_issue : passPortSecondPage.date_of_issue;
      if (!passportissueDate) { passportissueDate = inputDateFormateChange(mainAppAddrProofDoc.Applicant_date_of_issue.value) }
      let passPortIssueDate = getISODate(passportissueDate);

      let passPortIssueDoiIsoFornt = passPortIssueDate.includes('Z') ? passPortIssueDate : new Date(passPortIssueDate).toISOString();

      dispatch(mainApplicantProcessVarList("passportFileNumber", fileNumber, "String"));
      dispatch(mainApplicantProcessVarList("passportDoi", passPortIssueDoiIsoFornt, "String"));
      dispatch(mainApplicantProcessVarList("passportNumber", passportNumberValuesGet, "String"));
      duplicateValActionCreator(passportNumberValuesGet, 'passportNumber');


    }
    const ovdPaths = ['/mainApplicant/ovdaddressProofDocuments', '/mainApplicant/ovdaddressProofDocSecond', '/mainApplicant/missingOvdDocValue']
    if (ovdPaths.indexOf(location.pathname) !== -1) {
      if (isMobileDeviceAvail || iswebCameAvail) history.push('/mainApplicant/applicantImage');
      setapiLoading(false)
      return '';
    }

    const fistApiStatus = await firstHitHanlder();
    if (!fistApiStatus) {
      if(fistApiStatus === false)history.push(`${path}/apiFailed`);
      return setapiLoading(false);
    }

    // if (!apiCompleteArr.includes(false)) {
    let mainAppCompleteResp = await maiApplicantCompleteHandler();
    let b18resp = await b18CompleteHandler();
    const bureauResp = await generatebureau();
    if (bureauResp === 'Application rejected') return;
    if (mainAppCompleteResp && b18resp && bureauResp) {
      dispatch(mainApplicantCompleteStatus(true));
      //processVaruableudate flo
      setapiLoading(false);
    } else {
      history.push(`${path}/apiFailed`);
      setapiLoading(false);
    }
  }


  //main applcant  complete api

  async function maiApplicantCompleteHandler() {
    dispatch(mainApplicantCompleteStatus(false));
    dispatch(mainApplicantProcessVarList("Applicant_customerInfoValidated", true, "boolean"));
    return true;

  }


  async function completeHandler() {
    const fistApiStatus = await firstHitHanlder();
    if (!fistApiStatus) {
      if(fistApiStatus === false)history.push(`${path}/apiFailed`);
      return setapiLoading(false);
    }
    setapiLoading(true);
    let b18resp = await b18CompleteHandler();
    let mainAppCompleteResp: any = '';
    dispatch(mainApplicantCompleteStatus(false));
    dispatch(mainApplicantProcessVarList("Applicant_customerInfoValidated", true, "boolean"));
    const bureauResp = await generatebureau();
    if (bureauResp === 'Application rejected') return;
    if (mainAppCompleteResp && b18resp && bureauResp) {
      await dispatch(mainApplicantCompleteStatus(true));
      setapiLoading(false);
    } else {
      history.push(`${path}/apiFailed`);
      setapiLoading(false);
    }
  }


  async function firstHitHanlder() {
    let payload: Record<string, any> = {};
    try {
      // payload = { ...payload, ...dedupeResp, ...verifyStatus, ...urnDataResp, ...mainAppProcVarList, ...customerInfoValidated, ...showCoApp };
      // dispatch(mainApplicantProcessVarList('', showCoApp, ''));
      let firstHit_resp: any = await leadFirstHit({ formValues: { ...processVariableUpdateList, ...payload }, custType: "Applicant", entity: "" });
      if (!firstHit_resp || !firstHit_resp.status) {
        let errorObj: any = getApiErrorResponse(firstHit_resp);
        if (errorObj.flag === 'reject') {
          payload["Rejected"] = { type: "String", value: "true" }; payload["RejectStage"] = { type: "String", value: customeGet(payload, 'currentStage.value', '') };
          payload["RejectStageReporting"] = { type: "String", value: customeGet(payload, 'currentStage.value', '') }; payload["RejectedDate"] = { type: "String", value: new Date() };
          payload["ApplicationStatus"] = { type: "String", value: "Rejected" }; payload["ApplicationRejectedBy"] = { type: "String", value: "Auto" };
          payload['RejectReasonObject'] = { type: 'String', value: JSON.stringify({ 'report_error_message': errorObj.errorMessage, error_response_code: errorObj.code, 'report_error_obj': errorObj }) };

          // customEventLogger("loanApplicationStatus", this.props.formValues, this.props);
          // dataPushtoDW(this.props.formValues);
        }
        throw new Error(errorObj.errorUiMsg ? errorObj.errorUiMsg : "Lead creation api failed. Please try again later.")
      }

      if ((!findFlow || findFlow === 'newFlow') && customeGet(firstHit_resp, 'data.stage', '') === 'FirstHit' && customeGet(firstHit_resp, 'data.customerStatus', '') === 'Existing') {
        message.info("User is existing Customer.Redirecting for verification.");
        switchToExitCust()
        return;
      } else if ((!findFlow || findFlow === 'newFlow') && customeGet(firstHit_resp, 'data.stage', '') !== 'FirstHit' && customeGet(firstHit_resp, 'data.customerStatus', '') === 'Existing') {
        throw new Error('Unable to Verify. Please try again later.')
      }

      payload[`Applicant_firstHitResp`] = { type: "Json", value: JSON.stringify(firstHit_resp.data) };
      payload[`Applicant_custEntityId`] = { type: "String", value: getEntityId(firstHit_resp, 'Applicant') };
      payload[`Applicant_kycsDedupeVerified`] = { type: 'Boolean', value: true };
      const showCoApp = { showCoApplicantCard: { value: true, valueInfo: {}, type: "Boolean" }, showPartner_CoApp1: { value: true, valueInfo: {}, type: "boolean" } }
      payload = { ...payload, ...showCoApp }
      dispatch(mainApplicantProcessVarList('', payload, ''));
      message.success("Dedupe Check - Kyc dedupe check success.");
      await allProcessVarUpdateHandler(instanceID, payload)
      return true;


    } catch (error) {
      console.log(error);
      payload[`Applicant_kycsDedupeVerified`] = { type: 'Boolean', value: false };
      message.error(error && error.message ? error.message : error);
      await allProcessVarUpdateHandler(instanceID, payload);
      setapiLoading(false);
      return false;
    }



  }



  //B18 SEPARATE FUNCTIONALITY
  async function b18CompleteHandler() {


    try {
      let mainAppVal = mainAppReduxFormVal;
      if (
        ((mainAppVal.panCardVar && mainAppVal.adharCard) || mainAppVal.passportsecondIdVar || mainAppVal.dlsecondIdVar || mainAppVal.voterIdsecondIdVar) && !existingCustomerValue.applicantDetails) {
        let manualCheckReqArr = [],
          panVerifyDone: any;

        //pan and aadhar card namec check
        if (mainAppVal.panCardVar && mainAppVal.adharCard) {
          let panresp = await panAndAdharVerify(mainAppVal.panCardVar, mainAppVal.adharCard, "Applicant_PanAdhaar_NameVerified", instanceID, data);
          if (panresp === "something Wrong") {
            await dispatch(mainApplicantProcessVarList('Applicant_PanAdhaar_NameVerified', false, 'boolean'))
            await dispatch(mainApplicantProcessVarList("manualCheck_Required", true, "boolean"));
          } else {
            let panVerifyReps = panresp === 'false' ? false : panresp;

            await dispatch(mainApplicantProcessVarList('Applicant_PanAdhaar_NameVerified', panVerifyReps, 'boolean'))
            // await dispatch(mainApplicantProcessVarList('applicantDedupeVerified',panVerifyReps,'boolean'))
            panVerifyDone = "done";
            manualCheckReqArr.push(panVerifyReps);
            await dispatch(mainApplicantProcessVarList("manualCheck_Required", manualCheckReqArr.includes(false) ? true : false, "boolean"));
          }
        }

        //voter and passport check
        if (mainAppVal.passportsecondIdVar) {
          let passPortResp: any = await passportVerifyHandler("", mainAppVal);
          passPortResp = passPortResp.data.status ? passPortResp.data.status : false;
          manualCheckReqArr.push(passPortResp);
          await dispatch(mainApplicantProcessVarList("manualCheck_Required", manualCheckReqArr.includes(false) ? true : false, "Boolean"));
          return "apiComplete";
        } else if (mainAppVal.dlsecondIdVar) {
          let dlResp = await dlVerifyHadler("", mainAppVal);
          manualCheckReqArr.push(dlResp);
          await dispatch(mainApplicantProcessVarList("manualCheck_Required", manualCheckReqArr.includes(false) ? true : false, "Boolean"));
          return "apiComplete";
        } else if (mainAppVal.voterIdsecondIdVar) {
          let voterIdVal = await voterIdVerifyHandler("", mainAppVal);
          manualCheckReqArr.push(voterIdVal);
          await dispatch(mainApplicantProcessVarList("manualCheck_Required", manualCheckReqArr.includes(false) ? true : false, "Boolean"));
          return "apiComplete";
        } else if (mainAppVal.panCardVar && mainAppVal.adharCard && panVerifyDone === "done") {
          return true;
        }
        return true;
      } else return true;


    } catch (error) {
      console.log(error.message);
    }
  }



  //button show and hide
  let hideButton = nextBtn ? "" : "hideButton";
  hideButton = nextBtn === 'invalid' ? "" : "hideButton";
  // let allBtnVisible:any;
  const docListPaths = [`${path}/documentLists-existing`, `${path}/documentLists`]
  let buttonEnabledPages = [`${path}/uploadAdharAndPan`, `${path}/addressOvdAcknowledgement`,
  `${path}/showCurrentAddress`,
  `${path}/showOvdCurrentAddress`,
  `${path}/curentResitentAddress`,
  `${path}/addressProofDocuments`, `${path}/ovdaddressProofDocuments`, `${path}/selectRmList`,
  `${path}/selectRmReason`, `${path}/addtionDeletionDocs`, `${path}/proceedToAddNxtCoApp`, `${path}/newCoAppCnt`,
  `${path}/currenResidentAddressProof`, `${path}/addtionProofDoc`,
  `${path}/howManyPartnersYouHave`, `${path}/apiFailed`,
  `${path}/addressProofDocSecond`, `${path}/ovdaddressProofDocSecond`,
  `${path}/adharCard`,
  `${path}/gender`, `${path}/ovdDocumentList`,
  `${path}`, `${path}/fathersNames`,
  `${path}/`, ...docListPaths, `${path}/getAadharAddressFromUser`, `${path}/getOvdAddressFromUser`,
  `${path}/applicantImage`, `${path}/highestEducationLevel`, `${path}/missingDocValue`, `${path}/missingOvdDocValue`, `${path}/aadharMissvalue`, ...reporteeDetailsPath]

  if (buttonEnabledPages.includes(location.pathname)) hideButton = "null";


  //tool tip message
  let toolTipMsg;
  const panPath = "/mainApplicant/uploadAdharAndPan";
  const currPathpath = location.pathname;
  const dockListpage = docListPaths.includes(currPathpath)
  // const mainAppDocListPath = "/mainApplicant/documentLists";
  if (formValue && mainAppReduxFormVal && mainAppReduxFormVal.panCardVar && !mainAppReduxFormVal.adharCard && location.pathname === panPath) {
    toolTipMsg = uploadAadharAndPanToolTip;
  }
  if (
    existingCustomerValue.applicantDetails &&
    formValue &&
    mainAppReduxFormVal.panCardNumber && mainAppReduxFormVal.panCardNumber["value"] &&
    location.pathname === panPath
  ) {
    toolTipMsg = existingAdharToolTip;
  }




  //exit card open functionality
  const openModal = () => {
    if (dockListpage) setexitCard(true);
    else history.replace("/");

  };


  // close modal

  const closeModal = () => {
    setexitCard(false);
  };

  //back to this page
  const BackToThisPage = () => {
    history.push(findFlow === 'newFlow' ? docListPaths[1] : docListPaths[0]);
    setexitCard(false);
  };

  // go to home page
  const goToHomePage = () => {
    setexitCard(false);
    history.replace(`${path}/endMainApplicant`);
  };

  const addtionDeletionPath = ['/wantDoDeleteCoApp', '/doYouWantAddCoApp', '/proceedToAddNxtCoApp'];
  const rmCoApp = ['/selectRmReason', '/addtionDeletionDocs', '/addtionProofDoc', '/selectRmList']

  //heading
  const lapCard = [`${path}/areAllPropertyOwnerListed`, `${path}/isThisCoAppAlsoCoOwner/:id`]
  let HeadingText: any;
  let businessRegType = customeGet(mainAppReduxFormVal, `businessRegistered.valueInfo.value`, null)
  const findPartner = businessRegType && businessRegType.includes("Partnership") ? true : false;
  const findPvt = businessRegType && businessRegType.includes('Private') ? true : false;
  const lapCardPath = currPathpath.includes(`${path}/areAllPropertyOwnerListed`) || currPathpath.includes(`${path}/isThisCoAppAlsoCoOwner`) ? true : false;
  if (!businessRegType) businessRegType = customeGet(mainAppReduxFormVal, `businessRegistered.value`, null)
  if (location.pathname === `${path}/rejected`) HeadingText = 'Application Rejected';
  else if (currPathpath === "/mainApplicant/" || currPathpath === "/mainApplicant") HeadingText = businessRegistrationTitle;
  else if (currPathpath === `${path}/endMainApplicant`) HeadingText = "Thank You";
  else if (dockListpage && existingCustomerValue.applicantDetails) HeadingText = kycMainApplicantTitle;
  else if (dockListpage) HeadingText = DocumentListTitle;
  else if (currPathpath === `${path}/howManyPartnersYouHave` || currPathpath.includes(`${path}/newCoAppCnt`) || lapCardPath) {
    HeadingText = findPartner ? kycpartnerAndDir.partner : findPvt ? kycpartnerAndDir.director : heading.kycCoApp;
  } else {
    if (findPartner) HeadingText = KycPrimaryPartner;
    else if (addtionDeletionPath.some((v) => currPathpath.endsWith(v))) HeadingText = heading.kycCoApp.replace('કો એપ્લીકેન્ટ', 'સહ અરજદાર')  //for gujarati string they want to chagne this one <kinar mahesh >
    else if (rmCoApp.some(v => currPathpath.endsWith(v))) HeadingText = coAppDeletion.deletionTitle
    else if (currPathpath.includes('/newCoAppCnt')) { HeadingText = heading.kycParter }
    else if (businessRegType && findPvt) HeadingText = kycPrimaryDirector;
    else if (lapCardPath) HeadingText = heading.kycCoApp;
    else HeadingText = kycMainApplicantTitle;

  }

  //end applicant button hide

  let hideButtons = location.pathname === `${path}/endMainApplicant` ? "hideButtons" : "";

  // mobile view add extra height

  let lg_height = location.pathname === `${path}/curentResitentAddress` ? "lg-height" : "";

  //navigate next page while click on enter ky


  let businessStatusbarHide = parseInt(statusRng) > 100 ? "next_button_hide" : "";
  let noneContent;
  if (location.pathname === `${path}/apiFailed` && businessStatusbarHide) noneContent = 'noneContent'
  const mainAppGoBackHandler = () => {
    let currenPath = location.pathname;
    if (currPathpath === reporteeDetailsPath[0] && reporteeCurrentCount > 1) { dispatch(reporteeCurrentCountUpdate(reporteeCurrentCount - 1)) }
    let pathIndex = currentPathArray.findIndex((value: any) => value === currenPath);
    return pathIndex !== -1 ? history.push(`${currentPathArray[pathIndex - 1]}`) : history.goBack();
  }


  if (location.pathname === reporteeDetailsPath[0] && reporteeCurrentCount < 2) {
    const getVariables = dynamicReportee({
      custType: "Applicant",
      count: reporteeCurrentCount
    });
    toolTipMsg = getVariables.some(v => getFieldValues(mainAppReduxFormVal, v)) ? '' : 'You can continue even if direct reportee details is not available.';
  }

  let { reporteeDetails: {
    reporteeHeading,
    managementName,
    role,
    mobileNumber: reporteeMblNum,
    email,
    mamageReportee,
    addMoreReportee, reportee: reporteeStr
  } } = useCoApplicantLabels()
  return (
    <>
      <Header title={HeadingText} phoneICon={true} openModalFunc={openModal} />
      <div className={`document_container ${lg_height}`}>
        <div className={`status_slider_top ${hideButtons} ${noneContent}`} id={businessStatusbarHide}>
          <SliderStatus step={5} value={statusRng} />
        </div>
        <form>
          <FormSection name="mainApplicant">
            <Switch>
              <MainAppContext.Provider value={{ formValue: mainAppReduxFormVal }} >
                <Route path={`${path}`} exact component={BusinessRegistered} />
                <Route path={`${path}/doyouwantAddNewReportee`} exact render={() => <div className=" md-height sm-mobileView fitMblView">
                  {combinedLabel("", reporteeHeading)}
                  {combinedLabel("", `${reporteeStr} - ${+reporteeCurrentCount + 1}`)}
                  <YeOrNoComponent formValue={mainAppReduxFormVal} langStr={{ labelOne: addMoreReportee, labelTwo: "" }} name={`addMoreReportee${reporteeCurrentCount}`} /></div>} />
                <Route path={`${path}/manageReportee`} exact render={() => <ManageReportee label={mamageReportee} reportee={reporteeStr} props={props} custType="Applicant" formName={'mainApplicant'} />} />
                <Route path={reporteeDetailsPath} exact render={() => <DirectReporteeDetails
                  formName={"mainApplicant"}
                  {...props}
                  custType={"Applicant"}
                  count={reporteeCurrentCount}
                  languageStr={{
                    managementName, reportee: reporteeStr,
                    role,
                    mobileNumber: reporteeMblNum,
                    email, reporteeHeading
                  }}
                  componentType={location.pathname === `${path}/reportManagementName` ? 'managementGroup' : 'mobileNumGroup'}
                />} />
                <Route path={`${path}/highestEducationLevel`} exact render={() => <HighestQualification formVal={mainAppReduxFormVal} />} />
                <Route
                  path={`${path}/howManyPartnersYouHave`}
                  exact
                  component={HowManyPartnersYouHave}
                />
                <Route path={`${path}/coApplicantProceed`} exact component={CoApplicantProceed} />
                <Route path={`${path}/chooseCoApplicant`} exact component={ChooseCoApplicant} />
                <Route
                  path={docListPaths}
                  exact
                  render={() => (<DocumentList docListType={findFlow} />)}
                />
                <Route
                  path={`${path}/uploadAdharAndPan`}
                  exact
                  render={() => (<UploadPanAdhar docListType={findFlow} setapiLoading={setapiLoading} />)}
                />
                <Route path={`${path}/adharCard`} exact component={AadharCard} />

                <Route path={[`${path}/missingDocValue`, `${path}/missingOvdDocValue`, `${path}/aadharMissvalue`]} exact render={() => <IdProofValueUpdate userType={'Applicant'} />} />
                <Route path={`${path}/gender`} exact component={Gender} />
                <Route path={[`${path}/showCurrentAddress`, `${path}/showOvdCurrentAddress`]} exact component={ShowCurrentAddress} />
                <Route
                  path={`${path}/curentResitentAddress`}
                  exact
                  component={CurrentResidentAddress}
                />
                <Route path={[`${path}/currenResidentAddressProof`, `${path}/ovdDocumentList`]} exact component={CurrentResidentProof} />
                <Route path={[`${path}/addressProofDocuments`, `${path}/ovdaddressProofDocuments`]} exact component={AddressProofDocument} />
                <Route
                  path={[`${path}/addressProofDocSecond`, `${path}/ovdaddressProofDocSecond`]}
                  exact
                  render={() => <AddressProofDocSecond pageHeading={"your"} />}
                />
                <Route path={`${path}/endMainApplicant`} exact component={EndApplication} />
                <Route path={`${path}/addressOvdAcknowledgement`} exact render={() => <OvdAddressProofDeclation parentprops={props} />} />
                <Route path={`${path}/fathersNames`} exact component={FatherNameGetting} />
                <Route path={[`${path}/getAadharAddressFromUser`, `${path}/getOvdAddressFromUser`]} exact render={() => <GetAadharAddress userType={'Applicant'} formValue={mainAppReduxFormVal} props={props} />} />
                <Route path={`${path}/applicantImage`} exact render={() => isMobileDeviceAvail ? <UserImageCapture variableName={'applicantPhoto'} /> : <WebCameAccess labelOne={'Upload Your'} name={'applicantPhoto'} labelTwo={'White Background Image'} fineName={'mainApplicantImage'} />} />
                <Route
                  path={`${path}/apiFailed`}
                  exact
                  render={() => <KycSuccessAndFailure apiFailed={"serlockApiFailed"} />}
                />
                <Route
                  path={`${path}/rejected`}
                  exact
                  render={() => <KycSuccessAndFailure apiFailed={"Rejected"} />}
                />
                {/* co applicant addtion and deletion */}
                {lapCard.map(valuePath => <Route path={valuePath} key={valuePath} exact render={() => <LapCardComponent callBackFunction={() => { }} propertyCount={1} notAddCoApp={addtionDeletion} />} />)}
                <Route path={`${path}/howmanyAdditionCoOwner`} exact render={() => <CountIncreaseBtn formValue={formValue && formValue.mainApplicant ? formValue.mainApplicant : ''} />} />
                <Route path={[`${path}/wantDoDeleteCoApp`, `${path}/doYouWantAddCoApp`]} exact render={() => <CoAppAddDeletion notAddCoApp={addtionDeletion} />} />

                <Route path={[`${path}/proceedToAddNxtCoApp`, `${path}/newCoAppCnt`, `${path}/selectRmList`]} exact component={CoAppAddDeletion} />

                <Route path={[`${path}/addtionDeletionDocs`, `${path}/addtionProofDoc`]} exact component={AdditonDeletionDoc} />

                <Route path={`${path}/selectRmReason`} exact component={RemovalReason} />

                {/* co applicant addtion and deletion ^^^ */}

              </MainAppContext.Provider>
              <Redirect to={path} />
            </Switch>
          </FormSection>
        </form>
      </div>
      {location.pathname !== `${path}/rejected` &&
        <div className={`button_control_wraper`}>
          <div className={`back_button_wraper ${!backBtn ? 'hideButtons' : hideButtons} `}>
            <BackButton back={mainAppGoBackHandler} />
          </div>
          <div className={`status_slider ${hideButtons} ${""}`} id={businessStatusbarHide}>
            <SliderStatus step={5} value={statusRng} />
          </div>
          <div className={`nextArrowBtn ${hideButton}`}>
            <Tooltip title={toolTipMsg} defaultVisible={true} visible={toolTipMsg ? true : false} placement="topLeft">
              <Button
                name={hideButtons ? "Contact Us" : nextBtnValue}
                color={nextBtn ? false : true}
                forawardArr={hideButtons ? false : true}
                appStart={hideButtons ? () => history.replace("/") : nextBtnHandler}
                smallText={smalltextVal.includes(nextBtnValue) ? true : false}
              />
            </Tooltip>
          </div>
        </div>}
      {exitCard || apiLoading ? (
        <ModalWindow closeModal={closeModal} spinner={apiLoading ? <Spinner /> : ""}>
          {exitCard ? (
            <ExitAlertCart
              backToAckPage={BackToThisPage}
              goToHome={goToHomePage}
              topLabelOne={mainAPPlicantExitCard[0]["topLabelOne"]}
              topLabelTwo={mainAPPlicantExitCard[0]["topLabelTwo"]}
              bodyLabel={mainAPPlicantExitCard[0]["bodyLabel"]}
            />
          ) : (
            ""
          )}
        </ModalWindow>
      ) : (
        ""
      )}
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    containerButtonControls: state.eligibilityContainer,
    formValue: getFormValues("mainApplicant")(state),
    loginRegState: state.loginReg,
    currentResiAddress: state.mainApplicant,
    eligibilityCheckFormValuesGet: getFormValues("eligibilityCheck")(state),
  };
};

const mapDisPatchToProps = (dispatch: any) => {
  return {
    hightMarkStoreRedux: (data: any) => dispatch(highMakDataHandler(data)),
    serlocakReportData: (serlockData: any | object) => dispatch(serlocKData(serlockData)),
    duplicateValActionCreator: (value: any, procValName: string) =>
      dispatch(duplicateValuesCheck(value, procValName)),
  };
};

let functionWraper = connect(mapStateToProps, mapDisPatchToProps)(MainApplicantIndex);

let MainApplicantIndexWraper = reduxForm({
  form: "mainApplicant",
  destroyOnUnmount: false,
})(functionWraper);
export default MainApplicantIndexWraper;