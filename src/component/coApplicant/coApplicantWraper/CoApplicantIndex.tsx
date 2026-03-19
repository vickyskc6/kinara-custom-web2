/* eslint-disable array-callback-return */
import React, { useEffect, useState, lazy, Suspense } from "react";
import { reduxForm, FormSection, getFormValues, unregisterField, reset } from "redux-form";
import Button from "../../Helper/Button/Button";
import '../../../App.less';
import '../../MainApplicant/AddressProofDocument/addressProofDocs.css';
import '../../MainApplicant/AadharCardUpdate/Aadhar.css';
import "../../MainApplicant/CurrentResidentAddress/currentResiAddress.css";
import {
  useHistory,
  // useRouteMatch,
  useLocation,
  Switch,
  Route,
  useRouteMatch,
  Redirect,
  // Redirect,
} from "react-router-dom";
import '../../Login-Reg/MobilNumber/Mobile.css';
import BackButton from "../../Helper/BackButton/BackButton";
import SliderStatus from "../../Helper/statusBar/Slider";
import Header from "../../Helper/header/Header";
import CoApplicantAadharAndPan from "../CoApplicantAadharAndPan/CoApplicantAadharAndPan";
import CoApplicantGender from "../CoApplicantGender/CoApplicantGender";
import CoApplicantIdProof from "../CoApplicantIdProof/CoApplicantIdProof";
import CoApplicantIdProofDocs from "../CoApplicantIdProofDocs/CoApplicantIdProofDocs";
import CoapplicantShowResidentAddress from "../CoapplicantShowResidentAddress/CoapplicantShowResidentAddress";
import CoApplicantTypeCurrendAddress from "../coApplicantTypeCurrendAddress/coApplicantTypeCurrendAddress";
import CoApplicantResidentAddressProof from "../CoApplicantResidentAddressProof/CoApplicantResidentAddressProof";
import CoApplicantAddressProofDocs from "../CoApplicantAddressProofDocs/CoApplicantAddressProofDocs";
import { connect, useDispatch, useSelector } from "react-redux";
import KycVerification from "../KycVerification/KycVerification";
import {
  coApplicantAddressValuesUpdate,
  // coApplicantCommanProcVarUpdateHanlder,
  currentResiAddressGet,
  dlVerifyHadler,
  idProofDocsnames,
  idProofFirstPageNames,
  isValidAadharAddress,
  mblNumUrnDataCompate,
  panAndAdharVerify,
  passportVerifyHandler,
  resetIdProof,
  voterIdVerifyHandler,
} from "../putRequestForCoApplicant/putRequestForCoApplicant";
import CoAppAadharAnotherSide from "../coAppAadharAnotherSide/coAppAadharAnotherSide";
import CoApplicantIdProofDocsSecond from "../coApplicantIdProofDocsSecond/coApplicantIdProofDocsSecond";
import {
  aadharPinBasedAddress,
  coAppAadharMissval,
  coAppAddressProofMissVal,
  coAppFatherNameHandler,
  coApplicantComplete,
  coApplicantCountUpdate,
  coApplicantExistingCustomer,
  coApplicantHighmark,
  coAppPanIdProofMissingVal,
  reporteeCurrCountUpdate,
  reporteeTotalCountUpdate,
  resetCoAppStateVal,
  serlockReport,
} from "../../../store/actions/coApplicantActionCreator";
import {
  // appplicantsherlockReport,
  // highMarkMainApplicantHandler,
  coAppIdProofDocValCheck,
  customeGet,
  getImageGcsUrl,
  getISODate,
  // gettingIdProofNumber,
  inputDateFormateChange,
  livelinessCheck,
  panVerifyHandler,

  reduxPayload,

  rejectAppWhenDocNotHave,

  resetFormValue,

  switchToExistingCustomer,
  updateStageTimeStamp,

  // UrnRespHandler,

  // validDateFormate,
  variableDeletion,
  yearFirstGivenDateChange,

} from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import { getAllValuesForParticularInstance, pushDataDW } from "../../../constant/Api";
import ModalWindow from "../../../Modal/Moda";
import Spinner from "../../Helper/spinner/Spinner";
import {
  imageUpdateFormateHandler, isPropertyProductAvail, processVariableUpdate, updateEventLogger,
} from "../../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
import { duplicateValuesCheck, mainApplicantProcessVarList, resetMainAppstateVal } from "../../../store/actions/mainApplicantActionCreator";
import IdAddressCurrentAddressMatch from "../IdAddressCurrentAddressMatch/IdAddressCurrentAddressMatch";
import KycSuccessAndFailure from "../../BusinessDetails/kycSuccessAndFailure/kycSuccessAndFailure";
import { useBusinessDetailsLabels, useCoApplicantLabels, useEligibilityCheck, useMainApplicantMapingValues } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import DocumentList from "../../MainApplicant/DocumentList/DocumentList";
import {
  addressProofDocs,
  coApplicantExistingValue,
  getDocuProofTypeBasedOnId,
  // getDocuProofTypeBasedOnId,
  gettingImgVar,
} from "../../../mapingValue/mapingValue";
import {
  allProcessVarUpdateHandler,
  ExistingCustomerPanNumber,
  getApiErrorResponse,
  iswebCameAvailable,
  leadFirstHit,
  sectionpopulatore,
} from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import CoAppEmailMobileEditable from "../CoAppEmailMobileEditable/CoAppEmailMobileEditable";
import { documentUploadCustomeEventLogger } from "../../../CustomEventLogger/CustomEventLogger";
import FatherNameDob from "../coAppFatherDob/FatherNameDob";
import { message, Tooltip } from "antd";
import UserImageCapture from "../../Helper/UserImageCapture/UserImageCapture";
import WebCameAccess from "../../MainApplicant/UploadPanAdhar/WebCameAccess";
import { api, APP_BASEURL, serviceApi } from "../../../baseUrl/baseUrl";
import { auditLogsData, customEventLoggerUpdate, globalCurrentStage, resetLogRegStateAction, webLastAccessedScreen } from "../../../store/actions/loginRegister";
import { containerStatus, eligibilityProcessVarUpdate, mdmMapping, resetEligibilityStateValue } from "../../../store/actions/EligibilityCheck";
import { addMobileCssStyles, addMobileViewCssClass, disabelPageIntraction } from "../../../chatBot";
import { GetcityStateNameBasedOnPinNumber } from "../../MainApplicant/getStatecityBasedOnpinNumber/getStatecityBasedOnpinNumber";
import GetAadharAddress from "../../MainApplicant/GetAadharAddress/GetAadharAddress";
import CoAppPanNotAvail from '../CoApplicantAadharAndPan/coAppPancardNotAvail';
import CoAppRealtionshipProof from "../coApprelationProof/CoAppRealtionshipProof";
import DocumentImageCapture from "../../Helper/UserImageCapture/DocumentImageCapture";
import CoAppContext from "../../../Context/CoAppContext";
import { /* individualKycCheck, */ mobileNumDedupe } from "../../../customeHooks/lastAccessScreen/dedupeCheck";
import OvdAddressProofDeclation from "../../LoanApproval/formSixty/ovdAddressDeclaration";
import { DirectReporteeDetails, ManageReportee, YeOrNoComponent, allFieldShouldEmpty, bureauCustomerScreening, dynamicReportee, generateReporteeDetailsList, getEntityId } from "../../BillDiscounting/commonMethod";
import { sherlockHighMrkCmptList } from "../../../store/actions/BusinessDetails";
import { CoAppCoOwnerOfProperty } from "../../IncomeVerification/Helper/commonField";
import { combinedLabel } from "../../Helper/form/antdRf/antdRF";
import { getImageDimensions } from "../../Helper/Uploader/Uploader";
const HighestQualification = lazy(() => import("../../MainApplicant/HighestQualification/HighestQualification"));
const CoApplicantMobileAndEmail = lazy(() => import("../coApplicantMobileAndEmail/coApplicantMobileAndEmail"));

interface Props {
  coApplicantCountUpdateActionCreator: any;
  highmarkValStoredInRedux: any;
  coAppSerlockData: any;
  coAppCompleteActionCreator: any;
  duplicateValActionCreator: any;
  initialize: any; coAppVarList: any
}

const CoApplicantIndex = (props: Props) => {
  let {
    coApplicantCountUpdateActionCreator,
    coAppCompleteActionCreator,
    duplicateValActionCreator,
    initialize,
  } = props;
  //mainApplicant form values
  const mainApplicantValues: any = useSelector((state: any) => getFormValues("mainApplicant")(state));

  //main app store
  const mainApplicantStoreVal = useSelector((state: any) => state.mainApplicant);
  //coapp form values
  const coApplicantValues: any = useSelector((state: any) => getFormValues("coApplicant")(state));

  const [processVariable, setProcessVariable] = useState({})
  //existing customer getting
  const { existingCustomerValue: existingCustomerValues, applicationId } = useSelector((state: any) => state.eligibilityContainer);
  const coApplicantReduxStoreval = useSelector((state: any) => state.coApplicant);

  const coAppExistCustVal = customeGet(existingCustomerValues, 'coApplicantDetails', null);
  const findCnt = coApplicantReduxStoreval.coAppCount || 1;
  let isExistCustAvail = coAppExistCustVal && coAppExistCustVal[findCnt - 1] && coAppExistCustVal[findCnt - 1].hasOwnProperty('mobileNumber') ? true : false;


  // co applicant process variable update

  const coAppReduxVal = useSelector((state: any) => state.coApplicant),
    coApplicantProcessVariables = coAppReduxVal.coAppProcessVarList,
    coAppCurrentStatus = coAppReduxVal.coApplicantComplete;



  //modal open state
  const [ModalOpenHandler, setModalOpenHandler] = useState(false);

  let history = useHistory();
  const location = useLocation();
  const { pathname } = location;

  let { path } = useRouteMatch();

  //loginReg values
  const loginRegVals: any = useSelector((state: any) => state.loginReg);
  let { data, customeEventData, discondinueCustomerData, auditLogData, pathNames: mainAppBusiness, coAppPathNames: currentPathArray } = loginRegVals;
  const strInfo = { type: "string", valueInfo: {} }
  // const BooleanInfo = { type: "Boolean", valueInfo: {} }

  //co applicant count get from store
  let coAppCnt: any;
  let businessRegistered: any;
  let businessType: any;
  const mainAppReduxVal = mainApplicantStoreVal?.mainApplicantProcessVarList;
  const isMainAppFormValue = mainApplicantValues && mainApplicantValues.mainApplicant;
  if (isMainAppFormValue) {
    coAppCnt = isMainAppFormValue?.No_Of_Partner?.value ? isMainAppFormValue?.No_Of_Partner?.value : "";
    businessRegistered = isMainAppFormValue.businessRegistered;
    businessType = isMainAppFormValue.businessRegistered.valueInfo.value || isMainAppFormValue.businessRegistered.value;
    if (existingCustomerValues) {
      // const businessType = mainApplicantStoreVal.mainApplicantProcessVarList.businessRegistered['value']
      coAppCnt = mainApplicantStoreVal?.mainApplicantProcessVarList?.No_Of_Partner['value']
    }

  } else {
    coAppCnt = discondinueCustomerData.No_Of_Partner?.value;
    businessRegistered = discondinueCustomerData.businessRegistered;
    if (businessRegistered['value'].includes('LC002')) businessType = 'Partnership';
    if (businessRegistered['value'].includes('LC003')) businessType = 'Private';

  }


  //language strings
  let { heading: { kycParter, kycDirector, kycCoApp }, coAppAlsoCoOwner,
    reporteeDetails: {
      reporteeHeading,
      managementName,
      role,
      mobileNumber: reporteeMblNum,
      email,
      mamageReportee,
      addMoreReportee, reportee: reporteeStr
    }
  } = useCoApplicantLabels();
  let { businessDetalsHeading: { kycVerification }, uploadeRelProofDoc } = useBusinessDetailsLabels()
  let { coAppNewFlow, coAppExistFlow, coAppFamilyFlow } = useMainApplicantMapingValues()


  //next button label
  const buttonValues = useEligibilityCheck();
  const { retry } = useMainApplicantMapingValues()
  let nextButtonLabel = buttonValues.nextBtn;
  const kycVerifyPath = `${path}/kycVerification`;
  const docListPath = `${path}/documentLists`;
  const existingMblNumPath = `${path}/existingMobileEmail`;
  const AadharDetailPath = `${path}/coAppAadharDetails`;
  const panNotAvailPath = `${path}/panNotAvail`,
    sherlockFailpath = `${path}/serlockApiFailure`,
    coAppImage = `${path}/coApplicantImage`;

  if (pathname === sherlockFailpath) nextButtonLabel = retry;


  if (pathname === kycVerifyPath) disabelPageIntraction(true);
  else disabelPageIntraction(false)

  const reporteePaths = [`${path}/doyouwantAddNewReportee`, `${path}/manageReportee`, `${path}/reporteeDetails`]
  const [wantAddNewReportee, manageReportee, reporteeDetails] = reporteePaths;


  let currentApplicantCount = coApplicantReduxStoreval.coAppCount ? coApplicantReduxStoreval.coAppCount : "";

  //get button control values

  const eligibilityContainerState = useSelector((state: any) => state.eligibilityContainer);

  const isMobileDevice = (typeof window.orientation !== "undefined") || (navigator.userAgent.indexOf('IEMobile') !== -1);
  addMobileViewCssClass(isMobileDevice)
  addMobileCssStyles(isMobileDevice)
  let iswebCameAvail: any = iswebCameAvailable()
  //next btn disabled
  const [nextBtnDisabled, setnextBtnDisabled] = useState(false);

  let { statusRng, nextBtn, backBtn, processVariableUpdateList } = eligibilityContainerState;

  const businessName = processVariableUpdateList && processVariableUpdateList.eligibile_BusinessName.value;
  const getloanType = customeGet(processVariableUpdateList, 'customer_productType.value', null);


  //processVariales Name
  let dynamicProcessVarBaseName: any;

  // dynamic process variabe name base on business registration values

  let { value } = businessRegistered;
  const isFamilyLapFlow = (value === 'LC001' || value === "Single Person Company" || value === "Proprietorship" || value === 'Proprietorship / One Person Company') && getloanType === 'lap';
  if (!isFamilyLapFlow && (value === 'LC001' || value === "Single Person Company" || value === "Proprietorship" || value === 'Proprietorship / One Person Company')) dynamicProcessVarBaseName = "CoApp_Family";
  else dynamicProcessVarBaseName = "CoApp";

  currentApplicantCount = coAppCnt && !coApplicantReduxStoreval.coAppCount && dynamicProcessVarBaseName !== "CoApp_Family" ? 1 : coApplicantReduxStoreval.coAppCount;
  const existCoAppInfoCnt = customeGet(mainAppReduxVal, 'existCust_newCoAppCount.value', null);
  const property_coownerCount = existCoAppInfoCnt ? Number(existCoAppInfoCnt) : Number(customeGet(processVariableUpdateList, "property_coownerCount.value", 0) || 0)
  const iscoAppCoOnwerOfProperty = isPropertyProductAvail(processVariableUpdateList) && !isExistCustAvail && value && ['LC002', 'LC003'].includes(value) && property_coownerCount;


  useEffect(() => {
    if (coAppCnt && !coApplicantReduxStoreval.coAppCount && (dynamicProcessVarBaseName !== "CoApp_Family" || getloanType === 'lap')) coApplicantCountUpdateActionCreator(1);
    else processVariableUpdate(instanceID, 'currentStage', 'Co-Applicant Screening Inputs')
    updateEventLogger(data, 'Co-Applicant Screening Inputs');
    dispatch(globalCurrentStage('Co-Applicant Screening Inputs'));
    dispatch(eligibilityProcessVarUpdate('currentStage', "Co-Applicant Screening Inputs"))

    dispatch(eligibilityProcessVarUpdate("stageTimestamp", updateStageTimeStamp(processVariableUpdateList, "Co-Applicant Screening Inputs")));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  //navigation functionality
  let instanceID = loginRegVals["instanceID"];
  let baseProcessVarName = `${dynamicProcessVarBaseName}${currentApplicantCount}`;
  if (baseProcessVarName !== 'CoApp_Family' && baseProcessVarName === 'CoApp') baseProcessVarName = 'CoApp1';
  const dispatch = useDispatch();



  const { reporteeCountState } = coAppReduxVal;
  const { reporteeCurrentCount, reporteeCount } = reporteeCountState[baseProcessVarName];


  //existing customer values and count
  useEffect(() => {
    if (isExistCustAvail && coApplicantValues === undefined) {
      initialize({ coApplicant: {} });
    }
    if (isExistCustAvail) {
      let coAppExistArr = existingCustomerValues.coApplicantDetails;
      let getCurrentCoAppVal = coAppExistArr[coApplicantReduxStoreval.coAppCount ? coApplicantReduxStoreval.coAppCount - 1 : 0];
      // eslint-disable-next-line array-callback-return
      for (let existingVarName of Object.keys(getCurrentCoAppVal)) {
        setTimeout(async () => {


          const baseName = baseProcessVarName === 'CoApp_Family' && isFamilyLapFlow ? `CoApp${currentApplicantCount}` : `${baseProcessVarName}`;
          const proofType = getCurrentCoAppVal[existingVarName];
          const addrType = getCurrentCoAppVal.addressProof === "Aadhar Card" ? 'aadhaar' : 'Resi';
          let dynamicValues = coApplicantExistingValue(existingVarName, baseName, addrType);
          const isVariableExist = customeGet(coApplicantProcessVariables, `${baseName}.${dynamicValues}`, null);
          if (isVariableExist) return;
          if (dynamicValues && getCurrentCoAppVal[existingVarName]) {
            let fieldValuesSet: any;
            fieldValuesSet = getCurrentCoAppVal[existingVarName];

            if (dynamicValues.toLowerCase().includes('number') || dynamicValues.toLowerCase().includes('email')) dispatch(duplicateValuesCheck(dynamicValues, fieldValuesSet));
            if (addrType === 'aadhaar' && dynamicValues === 'addressProofNo') {
              const data = {
                [`${baseName}_aadharpincode`]: { value: getCurrentCoAppVal.pincode, type: "String", valueInfo: {}, },
                [`${baseName}_aadharNumber`]: { value: getCurrentCoAppVal.addressProofNo, type: "String", valueInfo: {}, },

              }
              return sectionpopulatore("coApplicant", { ...data }, props);
            }
            if (proofType === "Pan Card") {
              if (!getCurrentCoAppVal.proofNo.includes('https')) dispatch(coApplicantExistingCustomer(`${baseName}_panCardNumber`, getCurrentCoAppVal.proofNo, "String", baseProcessVarName));
              if (!getCurrentCoAppVal.proofNo.includes('https')) sectionpopulatore("coApplicant", { [`${baseName}_panCardNumber`]: { value: getCurrentCoAppVal.proofNo, type: "String", valueInfo: { existingCustoVal: true }, }, }, props);

            }
            if (proofType === "Aadhar Card") {
              if (!getCurrentCoAppVal.proofNo.includes('https')) dispatch(coApplicantExistingCustomer(`${baseName}_aadhaarAvailable`, "YES", "String", baseProcessVarName));
              if (!getCurrentCoAppVal.proofNo.includes('https')) dispatch(coApplicantExistingCustomer(`${baseName}_aadharNumber`, getCurrentCoAppVal.proofNo, "String", baseProcessVarName));
            }
            if (existingVarName === "dob") {
              // fieldValuesSet = new Date(getCurrentCoAppVal[existingVarName]).toLocaleDateString();
              fieldValuesSet = new Date(getCurrentCoAppVal[existingVarName]).toISOString();
            } else if (existingVarName === "identityProof") {
              addressProofDocs.map((object: any) => {
                if (getCurrentCoAppVal[existingVarName].includes(object.existingValType)) {
                  fieldValuesSet = object.proofType;
                  const gettinNumber = getCurrentCoAppVal.coApplicantIdProofNo ? getCurrentCoAppVal.coApplicantIdProofNo : getCurrentCoAppVal.proofNo;
                  dispatch(coApplicantExistingCustomer(`${baseName}_${[object.NumUpdate]}`, gettinNumber, "String", baseName));
                  dispatch(coApplicantExistingCustomer(`${baseName}_otherIdProof`, object.updateValue, "String", baseName));

                  sectionpopulatore("coApplicant", { [`${baseName}_${object.NumUpdate}`]: { value: gettinNumber, type: "String", valueInfo: { existingCustoVal: true }, }, }, props);
                  return;
                } else {
                  fieldValuesSet = "";
                }
              });
            }

            if (existingVarName === 'gender' && fieldValuesSet) {
              dispatch(coApplicantExistingCustomer([`${dynamicValues}Value`], fieldValuesSet, "String", baseProcessVarName));
              fieldValuesSet = fieldValuesSet.toLowerCase() === 'male' ? 'GN001' : 'GN002';
              dispatch(mdmMapping({ [dynamicValues]: { value: fieldValuesSet === 'GN001' ? 'MALE' : "FEMALE", code: fieldValuesSet } }))
            }

            let isEdit = fieldValuesSet.toString().legth < 4 || fieldValuesSet.toString().localeCompare('gmail' || '.com') ? false : true
            let DynamicValues: any = {
              [dynamicValues]: {
                value: fieldValuesSet,
                type: "String",
                valueInfo: { existingCustoVal: isEdit },
              },
            };

            if (fieldValuesSet) {
              dispatch(coApplicantExistingCustomer([dynamicValues], fieldValuesSet, "String", baseProcessVarName));
              return sectionpopulatore("coApplicant", DynamicValues, props);
            }
          } else {
            const imageVal: string | any = gettingImgVar(existingVarName, baseProcessVarName);
            const isVariableExist = customeGet(coApplicantProcessVariables, `${baseProcessVarName}.${imageVal}`, null)
            if (!imageVal || !getCurrentCoAppVal[existingVarName] || isVariableExist) return;
            if ((imageVal.endsWith(`_panCardVar`) && !getCurrentCoAppVal['identityProof'].toLowerCase().includes('pan card'))) { return ''; }
            let existData = getCurrentCoAppVal[existingVarName]
            if (imageVal && imageVal.length > 12 && existData.includes('https')) {
              setModalOpenHandler(true)
              const prodEndpoint = 'https://kinara.autonom8.com/'
              const newBaseUrl = 'https://mykinara.kinaracapital.com/'

              if (existData.includes(prodEndpoint) || existData.includes(newBaseUrl)) {
                if (APP_BASEURL === prodEndpoint) { }
                else {
                  existData = existData.replace(existData.includes(prodEndpoint) ? prodEndpoint : newBaseUrl, APP_BASEURL);
                }

              }
              let imgResp: any = await getImageGcsUrl(existData);
              if (!imgResp) { setModalOpenHandler(false); return }
              if (imgResp) {
                const imageName = imgResp.contentType.replace('/', '.');
                const imageType = imgResp.contentType;
                const imageObj: any = {
                  [imageVal]: {
                    value: '',
                    type: '',
                    valueInfo: {
                      imageUrl: imgResp.url,
                      imageInfo: {
                        imageName, imageType
                      }
                    }
                  }
                }

                imageObj[imageVal].value = imgResp.url;
                if (imageVal.includes('_panCardVar')) imageObj[imageVal].value = getCurrentCoAppVal['panNumber']
                dispatch(coApplicantExistingCustomer([imageVal], JSON.stringify({ contentType: imageType, fileName: imageName, url: imgResp.url }), "String", baseProcessVarName));
                setModalOpenHandler(false)
                if (imageObj.hasOwnProperty(`${baseProcessVarName}_aadharBackVar`)) sectionpopulatore("coApplicant", { [`${baseProcessVarName}_aadharCardAnotherSide`]: { ...imageObj[imageVal] } }, props);
                return sectionpopulatore("coApplicant", imageObj, props);
              };
            }
          }

        }, 0);

      };
    }
    setModalOpenHandler(false)
  },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pathname === docListPath]
  );

  //porcessVariable update useEffect

  useEffect(() => {
    if (coAppCurrentStatus) {
      setModalOpenHandler(true)
      processVarUpdate().then(resp => {
        setModalOpenHandler(false)

      }).catch(err => {
        console.log('error:', err)
        setModalOpenHandler(false)
      })

    }
    async function processVarUpdate() {
      //custome event logger update method
      try {
        let kycDatas: any = { ...processVariable };
        // if ('firsthit api integration') {
        //   // const idPrfNumber = gettingIdProofNumber(baseProcessVarName, coApplicantProcessVariables)
        //   // const inditualKyc = await individualKycCheck({ ...idPrfNumber, "application_id": applicationId });
        //   // const verifyStatus = await reduxPayload(`${baseProcessVarName}_kycsDedupeVerified`, !inditualKyc || inditualKyc === 'apiFailed' ? false : true, "Boolean")
        //   // dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_kycsDedupeVerified`, !inditualKyc || inditualKyc === 'apiFailed' ? false : true, "Boolean", baseProcessVarName));
        //   // if (!inditualKyc || inditualKyc === 'apiFailed') {
        //   //   setnextBtnDisabled(false);
        //   //   coAppCompleteActionCreator(false);
        //   // }
        //   // let urnRespDate = {}
        //   // if (inditualKyc && inditualKyc.body && inditualKyc.body.existing_customer === 'true' && !existingCustomerValues.coApplicantDetails) {
        //   //   newFlowSwitchedToExisting();
        //   //   return null;
        //   // } else if (inditualKyc && inditualKyc.body && inditualKyc.body.existing_customer === 'false') {
        //   //   const data: any = await UrnRespHandler(inditualKyc.body, 'coApplicant');
        //   //   // Applicant_existCustUrnData,
        //   //   if (data === 'apiFailed') {
        //   //     setnextBtnDisabled(false);
        //   //     coAppCompleteActionCreator(false);
        //   //     history.goBack()
        //   //     return false;
        //   //   }



        //   //   const phoneDedupe = customeGet(coApplicantProcessVariables, `${baseProcessVarName}.${baseProcessVarName}_dedupePhoneNo_Resp.value.body.primary_urn.individual`, null)
        //   //   const indivitualUrn = customeGet(data, 'urnNo', null);

        //   //   if (data === 'emptyData') { }
        //   //   else if (data) {
        //   //     const coApplicantDetails = data;
        //   //     const urnData = await reduxPayload(`${baseProcessVarName}_existCustUrnData`, JSON.stringify(coApplicantDetails), 'Json')
        //   //     urnRespDate = { ...urnData }
        //   //   }
        //   //   if (data !== 'emptyData' && data && phoneDedupe !== 'nan' && phoneDedupe !== indivitualUrn) {
        //   //     return null
        //   //   }
        //   // }
        //   // dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_dedupeKycIndividual_Resp`, JSON.stringify(inditualKyc), "Json", baseProcessVarName));
        //   // const kycResp = await reduxPayload(`${baseProcessVarName}_dedupeKycIndividual_Resp`, JSON.stringify(inditualKyc), "Json")
        //   // kycDatas = { ...kycResp, ...verifyStatus, ...urnRespDate, }

        //   const allFormVal = {
        //     ...discondinueCustomerData,
        //     ...processVariableUpdateList,
        //     ...mainApplicantValues.mainApplicant,
        //     ...mainApplicantStoreVal.mainApplicantProcessVarList,
        //     ...coApplicantProcessVariables[baseProcessVarName],
        //   }
        //   const fieldPopulator = (field: string, value: object) => {
        //     return kycDatas[field] = value;
        //   }

        //   try {
        //     let firstHit_resp: any = await leadFirstHit({ formValues: allFormVal, custType: baseProcessVarName, entity: "Individual" });
        //     if (!firstHit_resp || !firstHit_resp.status) {
        //       let errorObj: any = getApiErrorResponse(firstHit_resp);
        //       if (errorObj.flag === 'reject') {
        //         fieldPopulator("Rejected", { type: "String", value: "true" }); fieldPopulator("RejectStage", { type: "String", value: customeGet(allFormVal, 'currentStage.value', ''), });
        //         fieldPopulator("RejectStageReporting", { type: "String", value: customeGet(allFormVal, 'currentStage.value', '') }); fieldPopulator("RejectedDate", { type: "String", value: new Date() });
        //         fieldPopulator("ApplicationStatus", { type: "String", value: "Rejected" }); await fieldPopulator("ApplicationRejectedBy", { type: "String", value: "Auto" });
        //         fieldPopulator('RejectReasonObject', { type: 'String', value: JSON.stringify({ 'report_error_message': errorObj.errorMessage, error_response_code: errorObj.code, 'report_error_obj': errorObj }) });
        //         // customEventLogger("loanApplicationStatus", this.props.formValues, this.props);
        //         // dataPushtoDW(this.props.formValues);
        //       }
        //       throw new Error(errorObj.errorUiMsg ? errorObj.errorUiMsg : "Lead creation api failed. Please try again later.")
        //     }
        //     if ((!coAppExistCustVal) && customeGet(firstHit_resp, 'data.stage', '') === 'FirstHit' && customeGet(firstHit_resp, 'data.customerStatus', '') === 'Existing') {
        //       message.info("User is existing Customer.Redirecting for verification.");
        //       newFlowSwitchedToExisting()
        //       return;
        //     } else if ((!coAppExistCustVal) && customeGet(firstHit_resp, 'data.stage', '') !== 'FirstHit' && customeGet(firstHit_resp, 'data.customerStatus', '') === 'Existing') {
        //       throw new Error('Unable to Verify. Please try again later.')
        //     } else if ((!coAppExistCustVal) && customeGet(firstHit_resp, 'data.stage', '') === 'FirstHit' && customeGet(firstHit_resp, 'data.customerStatus', '') === 'Existing') {
        //       throw new Error('Unable to Verify. Please try again later.')
        //     }

        //     fieldPopulator(`${baseProcessVarName}_firstHitResp`, { type: "Json", value: JSON.stringify(firstHit_resp.data) });
        //     fieldPopulator(`${baseProcessVarName}_custEntityId`, { type: "String", value: getEntityId(firstHit_resp, baseProcessVarName) });
        //     fieldPopulator(`${baseProcessVarName}_kycsDedupeVerified`, { type: 'Boolean', value: true });
        //     message.success("Dedupe Check - Kyc dedupe check success.");
        //   } catch (error) {
        //     console.log(error);
        //     fieldPopulator(`${baseProcessVarName}_kycsDedupeVerified`, { type: 'Boolean', value: false });
        //     message.error(error && error.message ? error.message : error);
        //     setnextBtnDisabled(false);
        //     coAppCompleteActionCreator(false);
        //     history.goBack()


        //     return false;
        //   }


        // }

        if ((coApplicantReduxStoreval.coAppCount && coApplicantReduxStoreval.coAppCount < (parseInt(coAppCnt) - 1)) || isCoownerOfPropertyCount(currentApplicantCount, coAppReduxFormVal)) {
          kycDatas = { ...kycDatas, ...coApplicantProcessVariables[baseProcessVarName] }
          let updateVariabeleDone = await allProcessVarUpdateHandler(instanceID, kycDatas);
          if (updateVariabeleDone) {
            updateEventLogger(data, 'Co-Applicant Screening Inputs');
            //update redux its must to display label*
            updateDwData();
            if (isExistCustAvail && coAppExistCustVal[coApplicantReduxStoreval.coAppCount] && coAppExistCustVal[coApplicantReduxStoreval.coAppCount].hasOwnProperty('mobileNumber')) history.push(docListPath);
            else history.push("/coApplicant");
            coApplicantCountUpdateActionCreator(Number(coApplicantReduxStoreval.coAppCount) + 1);
            setnextBtnDisabled(false);
            coAppCompleteActionCreator(false);
            // history.push("/coApplicant");
            setModalOpenHandler(false);
          } else {
            setnextBtnDisabled(false);
            setModalOpenHandler(false);
            coAppCompleteActionCreator(false);
          }
        } else {
          kycDatas = { ...kycDatas, ...coApplicantProcessVariables[baseProcessVarName], }

          let completeHandlerSecond = await allProcessVarUpdateHandler(instanceID, kycDatas);
          await updateEventLogger(data, 'Co-Applicant Screening Inputs');
          if (completeHandlerSecond) {
            setnextBtnDisabled(false);
            setModalOpenHandler(false);
          } else {
            setnextBtnDisabled(false);
            setModalOpenHandler(false);
            coAppCompleteActionCreator(false);
            history.goBack()
          }
        }
        setModalOpenHandler(false)
        return true;
      } catch (error) {
        console.log(error, 'error catch block')
        return false;
      }
    }

    // allProcessVarUpdateHandler(instanceID, mainApplicantStoreVal.mainApplicantProcessVarList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coAppCompleteActionCreator === true, coAppCurrentStatus]);


  const coAppReduxFormVal = coApplicantValues && coApplicantValues.coApplicant ? coApplicantValues.coApplicant : ''

  //mobile email values getting
  let mobileNumberGet = () => {
    let DynamicProcessVarMobile = `${baseProcessVarName}_mobileNumber`,
      DynamicProcessVarEmail = `${baseProcessVarName}_emailAddress`;

    let mobileNumber = customeGet(coAppReduxFormVal, `${DynamicProcessVarMobile}.value`, null) || '';
    let email = customeGet(coAppReduxFormVal, `${DynamicProcessVarEmail}.value`, null) || '';
    let isValidEmail = email ? coAppReduxFormVal[`${DynamicProcessVarEmail}`] : false;
    return { mobileNumber, email, isValidEmail };
  };

  let dateOfBirthUpdate = `${baseProcessVarName}_dateOfBirth`;

  const formSixty = !coAppReduxFormVal[`${baseProcessVarName}_panCardVar`] && (!isExistCustAvail || !existingCustomerValues.coApplicantDetails[0]['panNumber']);

  //adhaar duplication removed
  function AdharrouteHandler(missingPanValue: any, missingValFilled: any) {
    if (Object.keys(missingPanValue).length || missingValFilled) { history.push(AadharDetailPath); return; }
    else if (formSixty) { history.push(panNotAvailPath); return false; }
    const img = imageCapture()
    return img ? true : false;
  }
  function imageCapture() {
    if (isMobileDevice || iswebCameAvail) { history.push(coAppImage); return false; }
    // else if (iswebCameAvail) { history.push('/coApplicant/coApplicantImage'); return false; }
    return true

  }


  //type current address 
  function OvdAddressUpdate() {
    if (!aadharAvaiChck()) history.push("/coApplicant/coAppAdharOvdAddressGet")
    else history.push("/coApplicant/AreYouRelatedToCoApp");
  }

  function aadharAvaiChck() {

    try {
      const aadhar = coAppReduxFormVal[`${baseProcessVarName}_aadharVar`]
      if (aadhar && (aadhar["value"] || aadhar['type'])) return true
      else return false
    } catch (error) {
      return false
    }
  }

  const resetFormHandler = (varName: any) => {
    dispatch(unregisterField('coApplicant', varName))
    sectionpopulatore('coApplicant', { [varName]: { value: '', type: 'String', valueInfo: {} } }, props);
  }


  function reporteeBackBtnHandler() {
    let currenPath = location.pathname;
    if ([wantAddNewReportee, manageReportee].includes(currenPath)) return history.goBack()
    if (currenPath === reporteeDetails && reporteeCurrentCount > 1) { dispatch(reporteeCurrCountUpdate({ count: reporteeCurrentCount - 1, userType: baseProcessVarName })) }
    history.goBack();
  }


  const goBackHandler = async () => {
    if ([wantAddNewReportee, manageReportee, reporteeDetails].includes(pathname)) return reporteeBackBtnHandler();
    const existingCustHomePagee = pathname.includes(`${path}/documentLists`) && isExistCustAvail ? true : false;
    if (
      ((pathname === "/coApplicant" || pathname === "/coApplicant/") || existingCustHomePagee) &&
      coApplicantReduxStoreval.coAppCount > 1
    ) await coApplicantCountUpdateActionCreator(coApplicantReduxStoreval.coAppCount - 1);

    let coAppKey: any = `${dynamicProcessVarBaseName}${currentApplicantCount}`;
    if (coAppKey !== 'CoApp_Family') {
      if ((pathname === "/coApplicant" || existingCustHomePagee) && currentApplicantCount === 1) {
        const mainAppAddrProofDocSec = '/mainApplicant/addressProofDocSecond';
        const maiAppAddrDoc = '/mainApplicant/addressProofDocuments';
        if (mainAppBusiness.includes(mainAppAddrProofDocSec)) history.push(mainAppAddrProofDocSec);
        else if (mainAppBusiness.includes(maiAppAddrDoc)) history.push(maiAppAddrDoc);

      } else if (currentApplicantCount >= 1) {
        let pathIndex;

        let currentCoAppPath = currentPathArray[coAppKey];
        if (currentPathArray.hasOwnProperty(coAppKey)) {
          pathIndex = currentCoAppPath.findIndex((value: any) => value === pathname);
          if (pathIndex > 0) history.push(currentPathArray[coAppKey][pathIndex - 1]);
          else if (pathIndex === -1) history.goBack()
          else {
            let prevCoAppVal = currentPathArray[`${dynamicProcessVarBaseName}${currentApplicantCount - 1}`];
            prevCoAppVal = prevCoAppVal && prevCoAppVal.slice(prevCoAppVal.length - 1)
            if (prevCoAppVal) history.push(prevCoAppVal[0]);
            else history.goBack()
          }
        } else if (pathname === "/coApplicant" || existingCustHomePagee) {
          let prevCoAppVal = currentPathArray[`${dynamicProcessVarBaseName}${currentApplicantCount - 1}`];
          prevCoAppVal = prevCoAppVal.slice(prevCoAppVal.length - 2);
          if (prevCoAppVal) history.push(prevCoAppVal[0]);
          else history.goBack()
        } history.goBack()
      } history.goBack()
    } else {
      let pathIndex = mainAppBusiness.findIndex((value: any) => value === pathname);
      if (pathIndex !== -1) history.push(`${mainAppBusiness[pathIndex - 1]}`);
      else history.goBack()
    }



  };


  function updateCoOwnerTypeForNewCust() {

    if (findFlow === 'newFlow' && Array.isArray(existingCustomerValues.coApplicantDetails) && existingCustomerValues.coApplicantDetails.length) {
      dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_isCoownerOfProperty`, 'YES', "String", baseProcessVarName));
      sectionpopulatore("coApplicant", { [`${baseProcessVarName}_isCoownerOfProperty`]: { value: 'YES' } }, props)
    }

  }

  function completeReporteeFlow() {

    const reporteeVar = generateReporteeDetailsList({ formValue: coAppReduxFormVal, count: reporteeCount, custType: baseProcessVarName });
    setProcessVariable((prev: any) => ({
      ...prev,
      [`${baseProcessVarName}_reportee_details_list`]: { value: JSON.stringify(reporteeVar), type: "Json", valueInfo: {} }
    }))

    coApplicantCoundIncreaseHandler().then(resp => {
      if (!resp) history.push(sherlockFailpath);
    }).catch((e) => console.log(e)).finally(() => setModalOpenHandler(false))
  }


  async function nextPageNavigation() {
    switch (pathname) {
      case reporteeDetails:
        if (reporteeCurrentCount === 1) {

          const optionalFields = dynamicReportee({ count: 1, custType: baseProcessVarName });
          const emptyFieldCheck = allFieldShouldEmpty({ formValue: coAppReduxFormVal, fields: optionalFields });
          if (emptyFieldCheck) completeReporteeFlow()
          else history.push(wantAddNewReportee);
        } else history.push(wantAddNewReportee)
        break

      case wantAddNewReportee:
        const addReportee = coAppReduxFormVal[`${baseProcessVarName}addMoreReportee${reporteeCurrentCount}`]?.value?.toLowerCase();
        if (addReportee === 'no') {
          history.push(manageReportee)
          dispatch(reporteeTotalCountUpdate({ count: reporteeCurrentCount, userType: baseProcessVarName }))
          return;
        }
        else if (reporteeCount !== reporteeCurrentCount) dispatch(reporteeCurrCountUpdate({ count: reporteeCurrentCount + 1, userType: baseProcessVarName }))
        else dispatch(reporteeTotalCountUpdate({ count: reporteeCount + 1, userType: baseProcessVarName }))
        history.push(reporteeDetails)
        break;
      case manageReportee:
        completeReporteeFlow()
        break;


      case "/coApplicant":
        setModalOpenHandler(true);
        setnextBtnDisabled(false);
        let DynamicProcessVarMobile = `${baseProcessVarName}_mobileNumber`,
          DynamicProcessVarEmail = `${baseProcessVarName}_emailAddress`;
        let { mobileNumber, email, isValidEmail } = mobileNumberGet();
        updateCoOwnerTypeForNewCust()
        let currentStageVal = dynamicProcessVarBaseName === "CoApp" ? `Co-Applicant-${coApplicantReduxStoreval.coAppCount} Screening Inputs` : 'Co-Applicant Screening Inputs';
        dispatch(coApplicantExistingCustomer('currentStage', currentStageVal, "String", baseProcessVarName));
        processVariableUpdate(instanceID, 'currentStage', currentStageVal);
        dispatch(globalCurrentStage('Co-Applicant Screening Inputs'));
        dispatch(coApplicantExistingCustomer(DynamicProcessVarMobile, mobileNumber, "String", baseProcessVarName));
        dispatch(duplicateValuesCheck(mobileNumber, DynamicProcessVarMobile));
        dispatch(duplicateValuesCheck(email, DynamicProcessVarEmail));
        dispatch(coApplicantExistingCustomer(DynamicProcessVarEmail, email, "String", baseProcessVarName));
        if (!isExistCustAvail && false) {
          const mobileDedupe: any = await mobileNumDedupe({ "phoneNumber": mobileNumber, "application_id": applicationId });
          if (!mobileDedupe || mobileDedupe === 'apiFailed') { setModalOpenHandler(false); return ''; }
          if (mobileDedupe.existing_customer !== "false" && !existingCustomerValues.coApplicantDetails) {
            newFlowSwitchedToExisting()
            return '';
          }
          dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_dedupePhoneNo_Resp`, JSON.stringify({ body: mobileDedupe }), "Json", baseProcessVarName));
        }

        if (isValidEmail) dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_emailType`, isValidEmail['valueInfo']['emailType'], "String", baseProcessVarName));


        if (isExistCustAvail) {
          let coAppValexistingEmailPhoneVal =
            existingCustomerValues.coApplicantDetails[coApplicantReduxStoreval.coAppCount ? coApplicantReduxStoreval.coAppCount - 1 : 0];
          if (
            coAppValexistingEmailPhoneVal.mobileNumber ||
            coAppValexistingEmailPhoneVal.coApplicantEmail
          ) {
            existingCustMobileNumber()
            // history.push(existingMblNumPath);
          } else if (customeGet(coAppReduxFormVal, `${baseProcessVarName}_aadharVar.value`, null)) {
            history.push("/coApplicant/coAppAdharAddressGet");
          }
        } else {
          const payload = {
            mobileNumber,
            applicationId,
            variable: mainApplicantStoreVal.mainApplicantProcessVarList || discondinueCustomerData,
            baseProcessVarName
          }
          const getResp = await mblNumUrnDataCompate(payload);
          if (getResp) {
            if (getResp.existing_customer !== "false" && !existingCustomerValues.coApplicantDetails) {
              newFlowSwitchedToExisting()
              return '';
            }
            dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_dedupePhoneNo_Resp`, JSON.stringify({ body: getResp }), "Json", baseProcessVarName));
            dispatch(webLastAccessedScreen('/coApplicants/otpVerify', dynamicProVar))
            history.push('/coApplicants/otpVerify');
          }
        }

        setModalOpenHandler(false);

        break;
      case "/coApplicant/coApplicantEducationStatus":
        // setModalOpenHandler(true);
        let DynamicProcessVarHighestQualification = `${baseProcessVarName}_educationStatus`;
        let highestQualificationVal = coAppReduxFormVal[`${DynamicProcessVarHighestQualification}`]["value"];
        dispatch(coApplicantExistingCustomer(DynamicProcessVarHighestQualification, highestQualificationVal, "String", baseProcessVarName));
        history.push("/coApplicant/coApplicantAadharAndPan");
        break;
      case '/coApplicant/coAppAlsoCoOwnerOfProperty':
        if (businessRegisterType === "LC003" || businessRegisterType === "Private") { return history.push(reporteeDetails) }
        coApplicantCoundIncreaseHandler().then(resp => {
          if (!resp) history.push(sherlockFailpath);
        }).catch((e) => console.log(e)).finally(() => setModalOpenHandler(false))
        break;
      case "/coApplicant/coApplicantAadharAndPan":

        {
          setModalOpenHandler(true);
          // let coAppAdharPanApiDone = [];
          let missingPanValue: any = {};
          let missingValFilled = false;
          if (coAppReduxFormVal[`${baseProcessVarName}_panCardVar`]) {
            const panCard = coAppReduxFormVal[`${baseProcessVarName}_panCardVar`];
            dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_isPanAvailable`, "YES", "String", baseProcessVarName));

            if (!panCard.value) missingPanValue[`${baseProcessVarName}_panCardNumber`] = false;
            if (!panCard.valueInfo.fullName) missingPanValue.fullName = false;
            if (!panCard.valueInfo.fatherName) missingPanValue.fatherName = false;
            if (!panCard.valueInfo.Dob) missingPanValue.dob = false;
            if (Object.keys(missingPanValue).length) {
              dispatch(coAppPanIdProofMissingVal(missingPanValue, baseProcessVarName))
            } else {
              const panVerifyResp = await pancardValueUpdateHandler();
              if (!panVerifyResp) {
                setModalOpenHandler(false)
                return;
              }
            }
            if (coApplicantReduxStoreval.panIdproofMissingVal && coApplicantReduxStoreval.panIdproofMissingVal[baseProcessVarName] && coApplicantReduxStoreval.panIdproofMissingVal[baseProcessVarName]) missingValFilled = true;
          }

          // pancard not available so i got basic details from user input 
          const findCoAppAndLap = dynamicProcessVarBaseName === "CoApp_Family" || isFamilyLapFlow ? true : false;
          if (aadharAvaiChck()) {
            const panCard = coAppReduxFormVal[`${baseProcessVarName}_panCardVar`] || false;
            // if (!panCard ||!panCard.value) missingPanValue[`${baseProcessVarName}_panCardNumber`] = true;
            if (!panCard || !panCard.valueInfo.fullName) missingPanValue.fullName = false;
            if (!panCard || !panCard.valueInfo.fatherName) missingPanValue.fatherName = false;
            if (!panCard || !panCard.valueInfo.Dob) missingPanValue.dob = false;
            let needCapturePan = (!isExistCustAvail || (isExistCustAvail && findCoAppAndLap && existingCustomerValues.coApplicantDetails[0].identityProof === "Pan Card"))
            if (Object.keys(missingPanValue).length && needCapturePan) {
              dispatch(coAppPanIdProofMissingVal(missingPanValue, baseProcessVarName))
            }
          }


          if (findCoAppAndLap && coAppReduxFormVal[`${baseProcessVarName}_panCardVar`]) dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_isPanAvailable`, "YES", "String", baseProcessVarName));
          else if (findCoAppAndLap) {
            let isAvailable = coApplicantProcessVariables[baseProcessVarName][`${baseProcessVarName}_panCardNumber`] ? "YES" : "NO";
            dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_isPanAvailable`, isAvailable, "String", baseProcessVarName));
          }

          if (
            coAppReduxFormVal[`${baseProcessVarName}_aadharVar`] &&
            (coAppReduxFormVal[`${baseProcessVarName}_aadharVar`]["value"] || coAppReduxFormVal[`${baseProcessVarName}_aadharVar`]['type'])
          ) {
            let { type, valueInfo, value } = coAppReduxFormVal[`${baseProcessVarName}_aadharVar`];

            duplicateValActionCreator(value, `${baseProcessVarName}_aadharNumber`);

            let aadharVarType = type === "aadhaar back" ? "_aadharBackVar" : "_aadharVar";


            dispatch(coApplicantExistingCustomer(`${baseProcessVarName}${aadharVarType}`, imageUpdateFormateHandler(coAppReduxFormVal[`${baseProcessVarName}_aadharVar`]), "String", baseProcessVarName));
            if (value && !value.includes('http')) dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_aadharNumber`, value, "String", baseProcessVarName));

            dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_aadhaarAvailable`, "YES", "String", baseProcessVarName));
            dispatch(coApplicantExistingCustomer(`${baseProcessVarName}${aadharVarType}_Masked`, valueInfo.maskImg, "String", baseProcessVarName));
            if ((type === "aadhaar back" || type === "aadhaar front bottom") && (!valueInfo.address || !value)) {
              history.push("/coApplicant/coApplicantadharCardNextPage");
            } else if (1 > 2 && type === "aadhaar front top" && valueInfo.address && valueInfo.gender) {
              //kinara testing team want to upload both image

              if ((dynamicProcessVarBaseName === "CoApp_Family" || isFamilyLapFlow) && (coApplicantProcessVariables[baseProcessVarName][`${baseProcessVarName}_panCardNumber`] || coAppReduxFormVal[`${baseProcessVarName}_panCardVar`])) {
                aadharSinglePageUpdateHandler(aadharVarType)
                const parserResp = coAppReduxFormVal[`${baseProcessVarName}_aadharVar`]["valueInfo"]["parserResp"]
                if (parserResp) dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_aadharVar_docParseResp`,
                  JSON.stringify([{ ...parserResp, },]), "String", baseProcessVarName));

                const router1 = AdharrouteHandler(missingPanValue, missingValFilled)
                if (router1) history.push("/coApplicant/coAppAdharAddressGet");
              } else if (dynamicProcessVarBaseName === "CoApp_Family" || isFamilyLapFlow) {
                aadharSinglePageUpdateHandler(aadharVarType)

                const router2 = AdharrouteHandler(missingPanValue, missingValFilled)
                if (router2) history.push("/coApplicant/coApplicantIdProof");
              } else {
                aadharSinglePageUpdateHandler(aadharVarType)

                const router3 = AdharrouteHandler(missingPanValue, missingValFilled)
                if (router3) history.push("/coApplicant/coAppAdharAddressGet");
              }
            } else history.push("/coApplicant/coApplicantadharCardNextPage");

            setModalOpenHandler(false);
          } else {
            // let isAdahrNotAvailabe = await coApplicantCommanProcVarUpdateHanlder(

            setModalOpenHandler(false);
            dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_aadhaarAvailable`, "NO", "String", baseProcessVarName));


            AdharrouteHandler(missingPanValue, missingValFilled)
          }

          // history.push("/coApplicant/coApplicantGender");
          break;
        }
      case "/coApplicant/coAppAdharAddressGet":
      case '/coApplicant/coAppAdharOvdAddressGet':
        const coOwnerOfHouse = customeGet(mainAppReduxVal, `CoApp${currentApplicantCount}_coownerOfHouse.value`, null);
        const propertyAllOwnerListed = customeGet(mainAppReduxVal, `property_allOwnerListed.value`, null);
        const autoPopulateData = !coOwnerOfHouse || (propertyAllOwnerListed?.toLowerCase() === 'yes' && coOwnerOfHouse?.toLowerCase() === 'yes');
        singlePersonOwnerValue(currentApplicantCount, autoPopulateData ? null : 'false')
        if (coOwnerOfHouse && propertyAllOwnerListed.toLowerCase() === 'yes') {
          dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_isCoownerOfProperty`, coOwnerOfHouse, "String", baseProcessVarName));
          sectionpopulatore("coApplicant", { [`${baseProcessVarName}_isCoownerOfProperty`]: { value: coOwnerOfHouse } }, props)
        }

        if (pathname.includes('Ovd')) history.push('/coApplicant/showCoApplicantOvdAddress')
        else history.push('/coApplicant/showCoApplicantAddress')
        break;
      case panNotAvailPath:
        if (isMobileDevice || iswebCameAvail) history.push(coAppImage)
        // else if (iswebCameAvail) history.push('/coApplicant/coApplicantImage')
        break;
      case "/coApplicant/coApplicantadharCardNextPage":
        {
          // setModalOpenHandler(true);
          const coAppFormVal = coAppReduxFormVal;

          const aadhar = coAppFormVal[`${baseProcessVarName}_aadharCardAnotherSide`];
          let { type, valueInfo } = aadhar;
          let aadharAnotherSideVarType = type === "aadhaar back" ? "_aadharBackVar" : "_aadharVar";
          if (!aadhar.hasOwnProperty('value') || !aadhar.type.includes('aadhar')) aadharAnotherSideVarType = '_aadharBackVar';
          let aadharFrontParser = coAppFormVal[`${baseProcessVarName}_aadharVar`]["valueInfo"]["parserResp"];
          let aadharBackParser = coAppFormVal[`${baseProcessVarName}_aadharCardAnotherSide`]["valueInfo"]["parserResp"];
          let aadharBothParserVal: any = [];
          aadharBothParserVal.push(aadharBackParser, aadharFrontParser);
          dispatch(coApplicantExistingCustomer(`${baseProcessVarName}${aadharAnotherSideVarType}_Masked`, valueInfo.maskImg, "String", baseProcessVarName));
          dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_aadharVar_docParseResp`, JSON.stringify(aadharBothParserVal), "String", baseProcessVarName));
          dispatch(coApplicantExistingCustomer(`${baseProcessVarName}${aadharAnotherSideVarType}`, imageUpdateFormateHandler(coAppReduxFormVal[`${baseProcessVarName}_aadharCardAnotherSide`]), "String", baseProcessVarName));
          const existAdharAvail = customeGet(coApplicantProcessVariables, 'CoApp.CoApp_aadhaarAvailable.value', null) || customeGet(coApplicantProcessVariables, `${baseProcessVarName}.${baseProcessVarName}_aadhaarAvailable.value`, null);
          const aadharValFront = coAppFormVal[`${baseProcessVarName}_aadharVar`];
          const aadharValBack = coAppFormVal[`${baseProcessVarName}_aadharCardAnotherSide`];
          const missingValObj: any = {};
          const currCoAppCnt = coApplicantReduxStoreval.coAppCount ? coApplicantReduxStoreval.coAppCount - 1 : 0;
          if ((!aadharValFront.value && !aadharValBack.value) || (aadharValBack.value && aadharValBack.value.includes('https')) || (aadharValFront.value && aadharValFront.value.includes('https'))) missingValObj.aadharNumber = false;
          if ((!aadharValFront.valueInfo?.address || !aadharValFront.valueInfo.address?.pin) && (!aadharValBack.valueInfo?.address || !aadharValBack.valueInfo.address?.pin)) missingValObj.aadharpincode = false;
          if (existAdharAvail && isExistCustAvail && (existingCustomerValues.coApplicantDetails[currCoAppCnt].identityProof === "Aadhar Card")) {
            if ((coAppReduxFormVal[`${baseProcessVarName}_panCardVar`] && Object.keys(missingValObj).length)) {
              history.push("/coApplicant/coAppAadharDetails"); dispatch(coAppAadharMissval(missingValObj, baseProcessVarName))
            }
            else if (!coAppReduxFormVal[`${baseProcessVarName}_panCardVar`]) history.push(panNotAvailPath);
            else aadharSecondPageRoute()
            return;
          }
          dispatch(coAppAadharMissval(missingValObj, baseProcessVarName))
          if ('aadharNumber' in missingValObj || 'aadharpincode' in missingValObj || (aadharAvaiChck() && (!coAppReduxFormVal[`${baseProcessVarName}_panCardVar`]))) history.push("/coApplicant/coAppAadharDetails")
          else aadharSecondPageRoute()

        }
        break;
      case AadharDetailPath:
        {
          setModalOpenHandler(true)
          const pincode = coAppReduxFormVal[`${baseProcessVarName}_aadharpincode`];
          const coAppNumber = coAppReduxFormVal[`${baseProcessVarName}_aadharNumber`];
          if (coAppNumber) {
            duplicateValActionCreator(coAppNumber.value, `${baseProcessVarName}_aadharNumber`);
            dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_aadharNumber`, coAppNumber.value, "String", baseProcessVarName));
          }
          if (coApplicantReduxStoreval.panIdproofMissingVal && coApplicantReduxStoreval.panIdproofMissingVal[baseProcessVarName] && coAppReduxFormVal[`${baseProcessVarName}_panCardVar`]) {
            const panMissingVal = coApplicantReduxStoreval.panIdproofMissingVal[baseProcessVarName];
            const panCard = coAppReduxFormVal[`${baseProcessVarName}_panCardVar`]
            if (!panCard.value || `${baseProcessVarName}_panCardNumber` in panMissingVal) panCard.value = coAppReduxFormVal[`${baseProcessVarName}_panCardNumber`].value;
            if (!panCard.valueInfo.fatherName || 'fatherName' in panMissingVal) panCard.valueInfo.fatherName = coAppReduxFormVal[`${baseProcessVarName}_fatherName`].value;
            if (!panCard.valueInfo.fullName || 'fullName' in panMissingVal) panCard.valueInfo.fullName = coAppReduxFormVal[`${baseProcessVarName}_businessOwnerName`].value;
            if (!panCard.valueInfo.Dob || 'dob' in panMissingVal) {
              const dob = coAppReduxFormVal[`${baseProcessVarName}_dateOfBirth`].value;
              panCard.valueInfo.Dob = dob.includes('Z') ? yearFirstGivenDateChange(dob, true) : inputDateFormateChange(dob);
            }
            sectionpopulatore("coApplicant", { [`${baseProcessVarName}_panCardVar`]: panCard }, props);
            const panVerifyResp = await pancardValueUpdateHandler();
            if (!panVerifyResp) {
              setModalOpenHandler(false)
              return;
            }


          } else if (coApplicantReduxStoreval.panIdproofMissingVal && coApplicantReduxStoreval.panIdproofMissingVal[baseProcessVarName] && !coAppReduxFormVal[`${baseProcessVarName}_panCardVar`]) {
            const fatherName = coAppReduxFormVal[`${baseProcessVarName}_fatherName`].value
            const OwnerName = coAppReduxFormVal[`${baseProcessVarName}_businessOwnerName`].value;
            const dobVal = coAppReduxFormVal[`${baseProcessVarName}_dateOfBirth`]?.valueInfo?.dateIsoFormate || coAppReduxFormVal[`${baseProcessVarName}_dateOfBirth`].value;
            dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_fatherName`, fatherName, 'String', baseProcessVarName))
            dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_businessOwnerName`, OwnerName, 'String', baseProcessVarName))
            const isodate = dobVal.includes('Z') ? dobVal : getISODate(dobVal);
            const date = isodate ? dobVal : inputDateFormateChange(dobVal, true);
            // const date = isodate ? isodate : new Date(strInput).toISOString();
            dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_dateOfBirth`, date, 'String', baseProcessVarName))
          }
          if (pincode) {
            let resp = await GetcityStateNameBasedOnPinNumber(pincode.value);
            let validResp = typeof resp === 'string' ? message.info(resp) : '';
            if (validResp) { setModalOpenHandler(false); return ''; }
            let { division, region, taluk, district, state }: any = resp;
            let aadharCardName = [`${baseProcessVarName}_aadharVar`];
            dispatch(aadharPinBasedAddress({ division, region, taluk, district, state }, aadharCardName));
          }
          aadharSecondPageRoute();
          setModalOpenHandler(false)
        }
        break
      case "/coApplicant/coApplicantGender":

        const aadharAvail = aadharAvaiChck();

        let genderDynamicVarName = `${baseProcessVarName}_gender`;

        let gender = coAppReduxFormVal[genderDynamicVarName]["value"];

        dispatch(coApplicantExistingCustomer(genderDynamicVarName, gender, "String", baseProcessVarName));
        if (isExistCustAvail) {
          let coAppValexistingEmailPhoneVal =
            existingCustomerValues.coApplicantDetails[coApplicantReduxStoreval.coAppCount ? coApplicantReduxStoreval.coAppCount - 1 : 0];
          if (!coAppValexistingEmailPhoneVal.mobileNumber || !coAppValexistingEmailPhoneVal.coApplicantEmail) history.push('/coApplicant')
          else history.push(existingMblNumPath);

        }
        else if (!aadharAvail) history.push('/coApplicant/coApplicantOvdIdProof');
        else if (aadharAvail || ((baseProcessVarName === "CoApp_Family" || isFamilyLapFlow) && aadharAvail && !coAppReduxFormVal[`${baseProcessVarName}_panCardVar`])) idProofBasedValueUpdate('true')
        else OvdAddressUpdate()
        break;
      case "/coApplicant/coApplicantIdProof":
      case '/coApplicant/coApplicantOvdIdProof':
        const isOvdFlow = pathname.includes('coApplicantOvdIdProof');
        const idProofName = `${baseProcessVarName}_otherIdProof`;
        setModalOpenHandler(true);
        // CoApp_Family_otherIdProof only fo co applicant
        let coAppFamilyOtherId = coAppReduxFormVal[idProofName]["valueInfo"]["value"];
        if (coAppFamilyOtherId === 'doNotHave') {
          const err = 'Id Prood document not available in co application section'
          const repsonse = await rejectAppWhenDocNotHave(coAppFamilyOtherId, err, "Co-Applicant Screening Inputs", loginRegVals, businessName, history);
          if (repsonse) setModalOpenHandler(false)
          return;
        }

        dispatch(coApplicantExistingCustomer(idProofName, coAppReduxFormVal[idProofName].value, "String", baseProcessVarName));

        if (!isOvdFlow) history.push("/coApplicant/coApplicantIdProofDocs");
        else if (isOvdFlow) history.push("/coApplicant/coApplicantOvdIdProofDocs");
        setModalOpenHandler(false);

        break;
      case "/coApplicant/coApplicantIdProofDocs":
      case '/coApplicant/coApplicantOvdIdProofDocs':

        const ovdFlow = pathname.includes('coApplicantOvdIdProofDocs')

        let idProofType = coAppReduxFormVal[`${baseProcessVarName}_otherIdProof`];
        const coAppForm = coAppReduxFormVal;
        // setModalOpenHandler(true);

        //reset form and values  //duplicate id proof found and delete that variables

        let deletionVarList: any = [];
        const coAppProcVarList = coApplicantProcessVariables[baseProcessVarName]
        if (!(`${baseProcessVarName}_AddrDocsProof` in coAppProcVarList)) addressProofDocs.map((idProofVal: any) => {
          if (idProofType && idProofVal.proofVal === idProofType.value) { }
          else {
            const varNameOne = `${baseProcessVarName}_${idProofVal.name}`;
            const varNameTwo = `${baseProcessVarName}_${idProofVal.name2}`;
            const allowedProp = ["Driver’s Licence", "Voter ID", "Passport"]
            if (allowedProp.includes(idProofVal.proofType) && (coAppForm.hasOwnProperty(varNameOne) || coAppForm.hasOwnProperty(varNameTwo))) {
              resetFormHandler(varNameOne);
              deletionVarList.push(varNameOne)
              if (coAppForm.hasOwnProperty(varNameTwo)) { resetFormHandler(varNameTwo); deletionVarList.push(varNameTwo) }
              const coAppDuplicateVal = [
                `${varNameOne}_docParseResp`,
                `CoApp_Family_${idProofVal.NumUpdate}`,];
              deletionVarList = [...deletionVarList, ...coAppDuplicateVal]
              if (coAppProcVarList.hasOwnProperty(`${baseProcessVarName}_businessOwnerName`)) deletionVarList.push(`${baseProcessVarName}_fatherName`, `${baseProcessVarName}_businessOwnerName`, `${baseProcessVarName}_dateOfBirth`)
              if (idProofVal.proofType.includes("Passport")) deletionVarList.push(`${baseProcessVarName}_passportDoi`, `${baseProcessVarName}_passportFileNumber`)
            }
          }
        });

        if (deletionVarList.length) {
          //delete these variable local storage as well as camunda
          deletionVarList.map((variable: any) => {
            dispatch(resetMainAppstateVal({ value: variable }));
            dispatch(resetCoAppStateVal({ value: variable }))
          });
          await allProcessVarUpdateHandler(instanceID, deletionVarList, true)
        }

        if (idProofType && idProofType.value) duplicateValActionCreator(idProofType.value, `${idProofType}_number`);
        if (idProofType && idProofType.value === "Driver’s Licence") {
          const idProoFront = coAppReduxFormVal[`${baseProcessVarName}_dlsecondIdVar`]
          sectionpopulatore('coApplicant', { [`${baseProcessVarName}_dlsecondBackIdVar`]: { ...idProoFront } }, props)


          const { idProofSecondValues, idProofFirstValues, idProofDocs } = await idProofNameGetDynamically(true);
          const formVal = coApplicantProcessVariables[baseProcessVarName]

          const missingVal = coAppIdProofDocValCheck(idProofFirstValues.processName, idProofSecondValues.varName, coAppReduxFormVal, true, { reduxStore: formVal, base: baseProcessVarName });
          if (Object.keys(missingVal).length) {
            setModalOpenHandler(false);
            dispatch(coAppFatherNameHandler(missingVal))
            history.push("/coApplicant/coApplicantBasicDetails");
            return '';
          }
          //reset form valud and switch to existint customer value update add separate function 
          await idProofDocumentSecondSide(idProofSecondValues, idProofFirstValues, idProofDocs)
          // ***************************
        }
        else {
          if (ovdFlow) history.push("/coApplicant/coApplicantOvdIdProofDocsNextPage");
          else history.push("/coApplicant/coApplicantIdProofDocsNextPage");
        }


        break;
      case "/coApplicant/coApplicantIdProofDocsNextPage":
      case '/coApplicant/coApplicantOvdIdProofDocsNextPage':

        setModalOpenHandler(true);
        const { idProofSecondValues, idProofFirstValues, idProofDocs } = await idProofNameGetDynamically(true);
        const formVal = coApplicantProcessVariables[baseProcessVarName]
        const missingVal = coAppIdProofDocValCheck(idProofFirstValues.processName, idProofSecondValues.varName, coAppReduxFormVal, true, { reduxStore: formVal, base: baseProcessVarName });
        if (Object.keys(missingVal).length) {
          setModalOpenHandler(false);
          dispatch(coAppFatherNameHandler(missingVal))
          history.push("/coApplicant/coApplicantBasicDetails");
          return '';
        }
        //reset form valud and switch to existint customer value update add separate function 
        await idProofDocumentSecondSide(idProofSecondValues, idProofFirstValues, idProofDocs)
        // ***************************

        break;
      case coAppImage:
        if (!coAppReduxFormVal[`${baseProcessVarName}_photo`] && coAppReduxFormVal && coAppReduxFormVal[`${dynamicLabels}_mobileNum`] && coAppReduxFormVal[`${dynamicLabels}_mobileNum`]['value']) {
          let existingValues = await api.get(getAllValuesForParticularInstance(instanceID));
          if (existingValues.status === 200 || existingValues.status === 204) {
            let coAppImagVar = `${dynamicProcessVarBaseName}${currentApplicantCount}_photo`;
            if (!existingValues.data.hasOwnProperty(coAppImagVar)) { message.info('Co-applicant image not yet uploaded'); return; }
            const url = customeGet(existingValues, `data.${coAppImagVar}.value.url`, '')
            const response = await getImageDimensions(url);
            let min_width = 350;
            let max_width = 32000;
            if (response && (response?.width < 350 || response.width > max_width || response.height > max_width || response.height < 350)) { return message.info(`Image dimensions must be between ${min_width}x${min_width} and ${max_width}x${max_width}`) }

            const livelinessResp = await livelinessCheck({ url });
            if (!livelinessResp.status) return message.info(livelinessResp.message)
          } else return;


        }
        if (!coAppReduxFormVal[`${baseProcessVarName}_photo`]) return message.info("Please upload user image")
        const coAppImageUrl = imageUpdateFormateHandler(coAppReduxFormVal[`${baseProcessVarName}_photo`])
        dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_photo`, coAppImageUrl, "String", baseProcessVarName))


        if (isExistCustAvail) history.push("/coApplicant/coApplicantGender")
        else if (coAppReduxFormVal && coAppReduxFormVal[`${baseProcessVarName}_panCardVar`] && coAppReduxFormVal[`${baseProcessVarName}_aadharVar`]) {
          if ((!coAppReduxFormVal[`${baseProcessVarName}_aadharVar`]['valueInfo']['gender']) &&
            (!coAppReduxFormVal[`${baseProcessVarName}_aadharCardAnotherSide`]['valueInfo']['gender'])) {
            history.push("/coApplicant/coApplicantGender")

          } else if (coAppReduxFormVal[`${baseProcessVarName}_aadharVar`]['value']) history.push("/coApplicant/coAppAdharAddressGet")
          else if (coApplicantReduxStoreval.coAppAdharMissVal) history.push("/coApplicant/coApplicantGender")
        } else if ((coAppReduxFormVal && !coAppReduxFormVal[`${baseProcessVarName}_aadharVar`]) || coApplicantReduxStoreval.coAppAdharMissVal) history.push("/coApplicant/coApplicantGender")
        else if (coAppReduxFormVal && !coAppReduxFormVal[`${baseProcessVarName}_panCardVar`]) history.push("/coApplicant/coApplicantIdProof")


        break;
      case "/coApplicant/coApplicantBasicDetails":
        setModalOpenHandler(true)
        {
          // customeGet(coAppReduxFormVal)
          let OwnerName = customeGet(coAppReduxFormVal, `${baseProcessVarName}_businessOwnerName.value`, null),
            fatherName = customeGet(coAppReduxFormVal, `${baseProcessVarName}_fatherName.value`, null),
            dateOfBirth = customeGet(coAppReduxFormVal, `${baseProcessVarName}_dateOfBirth.value`, null);
          dateOfBirth = dateOfBirth && dateOfBirth.toString().includes('/') ? dateOfBirth : customeGet(coAppReduxFormVal, `${baseProcessVarName}_dateOfBirth.valueInfo.dateIsoFormate`, null);
          if (dateOfBirth && !dateOfBirth.includes('Z')) dateOfBirth = getISODate(dateOfBirth)

          if (OwnerName) await dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_businessOwnerName`, OwnerName, "String", baseProcessVarName));
          if (fatherName) await dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_fatherName`, fatherName, "String", baseProcessVarName));
          if (dateOfBirth) await dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_dateOfBirth`, dateOfBirth, "String", baseProcessVarName));
          const { idProofSecondValues, idProofFirstValues, idProofDocs } = await idProofNameGetDynamically(true);
          await idProofDocumentSecondSide(idProofSecondValues, idProofFirstValues, idProofDocs)
          idProofBasedValueUpdate('true')
          setModalOpenHandler(false)
        }
        break;
      case "/coApplicant/showCoApplicantAddress":
      case '/coApplicant/showCoApplicantOvdAddress':
        const isOvdAddrMatch = pathname.includes('showCoApplicantOvdAddress') ? true : false;
        let processVarName = isOvdAddrMatch ? `${baseProcessVarName}_IdAddrCurrentMatch` : `${baseProcessVarName}_aadhaarAddrMatch`;

        //aadharCard values
        let isYourCurrentAddress = coApplicantValues["coApplicant"][processVarName]["valueInfo"]["value"];
        if (aadharAvaiChck()) {
          let aadharNumber = coAppReduxFormVal[`${baseProcessVarName}_aadharVar`]["value"];
          if (aadharNumber && !aadharNumber.includes('https')) dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_aadharNumber`, aadharNumber, "String", baseProcessVarName));

        }
        const addType = isOvdAddrMatch ? 'ovdId' : 'aadhaar';
        // const aadharCardGetAddressHandler = isValidAadharAddress(coAppReduxFormVal, baseProcessVarName);
        let houseNumber, street, pin, line1, line2, landMark, locality;
        const variableDynamicName = [
          `${baseProcessVarName}_${addType}_AddrHNo`,
          `${baseProcessVarName}_${addType}_AddrLine_1`,
          `${baseProcessVarName}_${addType}_AddrLine_2`,
          `${baseProcessVarName}_${addType}_AddrStreet`,
          `${baseProcessVarName}_${addType}_AddrLocality`,
          `${baseProcessVarName}_${addType}_AddrPincode`,
          `${baseProcessVarName}_${addType}_AddrLandMark`]
        variableDynamicName.map((variable: any) => {
          if (coAppReduxFormVal[variable] && variable.includes('AddrHNo')) { houseNumber = coAppReduxFormVal[variable]['value']; return }
          if (coAppReduxFormVal[variable] && variable.includes('AddrLine_1')) { line1 = coAppReduxFormVal[variable]['value']; return }
          if (coAppReduxFormVal[variable] && variable.includes('AddrLine_2')) { line2 = coAppReduxFormVal[variable]['value']; return }
          if (coAppReduxFormVal[variable] && variable.includes('AddrStreet')) { street = coAppReduxFormVal[variable]['value']; return }
          if (coAppReduxFormVal[variable] && variable.includes('AddrLocality')) { locality = coAppReduxFormVal[variable]['value']; return }
          if (coAppReduxFormVal[variable] && variable.includes('AddrLandMark')) { landMark = coAppReduxFormVal[variable]['value']; return }
          if (coAppReduxFormVal[variable] && variable.includes('AddrPincode')) { pin = coAppReduxFormVal[variable]['value']; return }
        })
        //aadhar address is current addres does match
        if (addType === 'aadhaar') {

          const deletion = [`${baseProcessVarName}_dlsecondIdVar`, `${baseProcessVarName}_dlNumber`,
          `${baseProcessVarName}_voterIdsecondIdVar`, `${baseProcessVarName}_voterIdNumber`,
          `${baseProcessVarName}_passportsecondIdVar`, `${baseProcessVarName}_passportNumber`]
          Object.keys(coApplicantProcessVariables[baseProcessVarName]).filter((value) => !deletion.includes(value));
          deletion.map((variable) => dispatch(resetCoAppStateVal({ value: variable })))
          allProcessVarUpdateHandler(instanceID, deletion, true)

        }
        if (isYourCurrentAddress.toLowerCase().trim() === "yes" && (houseNumber && street && pin && line1 && line2 && landMark && locality)) {
          if (pathname.includes('/showCoApplicantAddress')) {
            dispatch(coApplicantExistingCustomer('', resetIdProof(baseProcessVarName), '', baseProcessVarName))
          }
          dispatch(coApplicantExistingCustomer(processVarName, "YES", "String", baseProcessVarName));
          const idProofVal = customeGet(coApplicantProcessVariables, `${baseProcessVarName}.${baseProcessVarName}_otherIdProof.value`, null);
          if (addType === 'ovdId') {
            dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_AddrDocsProof`, idProofVal, "String", baseProcessVarName));
          }
          setModalOpenHandler(false);
          setnextBtnDisabled(true);
          if (baseProcessVarName !== "CoApp_Family") {
            coApplicantCoundIncreaseHandler().then(resp => {
              if (!resp) history.push(sherlockFailpath);
            }).catch((e) => console.log(e)).finally(() => setModalOpenHandler(false))
            setModalOpenHandler(true);
          }
          else callCompleteHadlerWithTime(0)
        } else {
          if (processVarName.endsWith('_aadhaarAddrMatch') && isExistCustAvail) {

            let coAppExistArr = existingCustomerValues.coApplicantDetails;
            let getCurrentCoAppVal = coAppExistArr[coApplicantReduxStoreval.coAppCount ? coApplicantReduxStoreval.coAppCount - 1 : 0];
            if (getCurrentCoAppVal && getCurrentCoAppVal.addressProof !== "Aadhar Card") {
              let resiCoAppAddr: any = {}
              for (let existingVarName of Object.keys(getCurrentCoAppVal)) {
                const dynamicVar = coApplicantExistingValue(existingVarName, baseProcessVarName, 'Resi', true);
                resiCoAppAddr[dynamicVar] = { value: getCurrentCoAppVal[existingVarName], type: 'String', valueInfo: {} }
              }
              sectionpopulatore('coApplicant', resiCoAppAddr, props);
              dispatch(coApplicantExistingCustomer(``, resiCoAppAddr, "", baseProcessVarName));
            }

          }
          history.push("/coApplicant/AreYouRelatedToCoApp")
          dispatch(coApplicantExistingCustomer(processVarName, "NO", "String", baseProcessVarName));
        }
        break;
      case "/coApplicant/typeCoApplicantAddress":
      case '/coApplicant/typeCoApplicantOvdAddress':
        const flowType = pathname.includes('Ovd') ? 'ovdId' : 'Resi';
        // setModalOpenHandler(true);
        let coAppValues = coApplicantReduxStoreval.currentResiAddressPinBased;

        let formValCoApp = coAppReduxFormVal;

        // baseProcessVarName;
        // let validArr: any = [];

        let resi_address = currentResiAddressGet(formValCoApp, baseProcessVarName, coAppValues, flowType);

        let resiAddUpdate = await coApplicantAddressValuesUpdate(resi_address, instanceID, `${baseProcessVarName}_${flowType}`);

        Object.keys(resiAddUpdate).map((proceVarName: any) => {
          return dispatch(coApplicantExistingCustomer(proceVarName, resiAddUpdate[proceVarName], "false", baseProcessVarName));
        });

        let aadharAddSetResi = coApplicantValues["coApplicant"][`${baseProcessVarName}_aadhaarAddrMatch`]
          ? coApplicantValues["coApplicant"][`${baseProcessVarName}_aadhaarAddrMatch`]["valueInfo"]["value"] : "no";

        if (aadharAddSetResi === "yes") {
          let coAppResiAddToSetAadhar: any = await coApplicantAddressValuesUpdate(resi_address, instanceID, `${baseProcessVarName}_aadhaar`);
          Object.keys(coAppResiAddToSetAadhar).map((proceVarName: any) => {
            return dispatch(coApplicantExistingCustomer(proceVarName, coAppResiAddToSetAadhar[proceVarName], "false", baseProcessVarName));
          });
        }
        // let isDoneAllApi = validArr.includes(false) ? false : true;
        if ((formValCoApp[`${baseProcessVarName}_otherIdProof`] || (coApplicantProcessVariables[baseProcessVarName][`${baseProcessVarName}_otherIdProof`])) &&
          // !formValCoApp[`${baseProcessVarName}_panCardVar`] &&!coApplicantProcessVariables[`${baseProcessVarName}_panCardNumber`]
          !aadharAvaiChck()
        ) {
          if (flowType === 'ovdId') history.push("/coApplicant/coAppOvdIdProofMatch");
          else history.push("/coApplicant/coApplicantResiAddressProof");
        }
        else history.push("/coApplicant/coApplicantResiAddressProof");

        break;
      case "/coApplicant/coAppIdProofMatch":
      case "/coApplicant/coAppOvdIdProofMatch":
        // setModalOpenHandler(true);
        const idAddMatch = `${baseProcessVarName}_IdAddrCurrentMatch`;
        let isAddressMatch = coApplicantValues["coApplicant"][idAddMatch]["value"];

        dispatch(coApplicantExistingCustomer(idAddMatch, isAddressMatch.toUpperCase(), "String", baseProcessVarName));

        if (isAddressMatch.toLowerCase() === "yes") {
          let coAppValues = coApplicantReduxStoreval.currentResiAddressPinBased;
          const OvdAddr = currentResiAddressGet(coAppReduxFormVal, baseProcessVarName, coAppValues, 'ovdId');
          let resiData: any = {};
          for (let [key, value] of Object.entries(OvdAddr)) {
            const keyName = key.replace('coApplicant', `${baseProcessVarName}_Resi`)
            resiData[keyName] = value;
            sectionpopulatore('coApplicant', { [keyName]: value }, props)
          }
          dispatch(coApplicantExistingCustomer('', resiData, '', baseProcessVarName))

          setnextBtnDisabled(true);
          setModalOpenHandler(false)


          callCompleteHadlerWithTime(5000)


        } else {
          history.push("/coApplicant/AreYouRelatedToCoApp")

          setModalOpenHandler(false);
        }


        break;
      case '/coApplicant/residing-with-applicant':
        const resideTogether = coAppReduxFormVal[`${baseProcessVarName}_applicantResiding`]['value'];
        dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_applicantResiding`, resideTogether, "String", baseProcessVarName));
        if (resideTogether === 'NO') history.push("/coApplicant/typeCoApplicantAddress")
        else history.push('/coApplicant/applicantCoApplicantAddrrAreSame')
        break;
      case "/coApplicant/relationship-details":
        const relDetail = coAppReduxFormVal[`${baseProcessVarName}_applicantRelation`].value
        dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_applicantRelation`, relDetail, "String", baseProcessVarName));
        history.push('/coApplicant/relationship-proof')
        break;
      case '/coApplicant/relationship-proof':
        const relProof = coAppReduxFormVal[`${baseProcessVarName}_applicantRelationProof`].valueInfo.value
        dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_applicantRelationProof`, relProof, "String", baseProcessVarName));
        history.push("/coApplicant/relationship-proofDocument")
        break;
      case '/coApplicant/relationship-proofDocument':
        const relProofImg = coAppReduxFormVal[`${baseProcessVarName}_applicantRelationProof_Img`]
        dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_applicantRelationProof_Img`, imageUpdateFormateHandler(relProofImg), "String", baseProcessVarName));
        dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_applicantReferenceNo`, `AD ${applicationId}`, "String", baseProcessVarName));
        // history.push('/coApplicant/applicantCoApplicantAddrrAreSame')
        console.log(coApplicantReduxStoreval.coAppCount, coAppCnt)
        if (baseProcessVarName === "CoApp_Family" || !(coApplicantReduxStoreval.coAppCount < (parseInt(coAppCnt) - 1))) {
          setModalOpenHandler(false);
          setnextBtnDisabled(true);
          callCompleteHadlerWithTime(0)
        } else if (coApplicantReduxStoreval.coAppCount < (parseInt(coAppCnt) - 1)) {
          setModalOpenHandler(true);
          coApplicantCoundIncreaseHandler().then(resp => {
            if (!resp) history.push(sherlockFailpath);
          }).catch((e) => console.log(e)).finally(() => setModalOpenHandler(false))
        }
        break;
      case '/coApplicant/applicantCoApplicantAddrrAreSame':
        {
          let ResiAddrCOApp = coApplicantReduxStoreval.currentResiAddressPinBased;
          let resiMainAddr = currentResiAddressGet(coAppReduxFormVal, baseProcessVarName, ResiAddrCOApp, 'Resi');
          let resiMainAddUpdate = await coApplicantAddressValuesUpdate(resiMainAddr, instanceID, `${baseProcessVarName}_Resi`);
          Object.keys(resiMainAddUpdate).map((proceVarName: any) => {
            return dispatch(coApplicantExistingCustomer(proceVarName, resiMainAddUpdate[proceVarName], "false", baseProcessVarName));
          });

          const applicantAddrAck = coApplicantProcessVariables[baseProcessVarName][`${baseProcessVarName}_applicantAddrAcknowledged`].value;
          dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_applicantAddrAcknowledged`, applicantAddrAck, "Boolean", baseProcessVarName));
          history.push("/coApplicant/relationship-details");
          break;
        }
      case '/coApplicant/AreYouRelatedToCoApp':
        const relatedToApp = coAppReduxFormVal[`${baseProcessVarName}_applicantRelated`]['value'];
        dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_applicantRelated`, relatedToApp, "String", baseProcessVarName));
        if (relatedToApp === 'NO') {
          history.push("/coApplicant/typeCoApplicantAddress");
          let payloadeData: any = {}
          Object.keys(coAppReduxFormVal).map((varName) => {
            if (varName.startsWith(`${baseProcessVarName}_Resi`)) {
              payloadeData[varName] = { value: '', type: 'String', valueInfo: {} }
            }
          })
          sectionpopulatore('coApplicant', payloadeData, props)
        }
        else history.push('/coApplicant/residing-with-applicant');
        break;
      case "/coApplicant/coApplicantResiAddressProof":
        // setModalOpenHandler(true);
        let addressProofProcValue = coAppReduxFormVal[`${baseProcessVarName}_AddrDocsProof`]["valueInfo"]["value"];
        if (addressProofProcValue === "doNotHave") {
          const ErroReson = 'coApplicant address proof document not available'
          const repsonse = await rejectAppWhenDocNotHave('doNotHave', ErroReson, "Co-Applicant Screening Inputs", loginRegVals, businessName, history);

          if (!repsonse) return;
          return;
        }

        dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_AddrDocsProof`, coAppReduxFormVal[`${baseProcessVarName}_AddrDocsProof`].value, "String", baseProcessVarName));
        if (dynamicProcessVarBaseName === "CoApp_Family") {
          let idProofDocval = coAppReduxFormVal[`CoApp_Family_otherIdProof`] &&
            coAppReduxFormVal[`CoApp_Family_otherIdProof`]["valueInfo"]["value"];
          if (addressProofProcValue === idProofDocval && 1 > 10) {
            dispatch(coApplicantExistingCustomer('CoApp_Family_IdAddrCurrentMatch', 'YES', "String", baseProcessVarName));
            await addrDocValReset();
            // if (coAppAddrr) {
            setnextBtnDisabled(true);
            setModalOpenHandler(false);
            callCompleteHadlerWithTime(0)
          } else {
            dispatch(coApplicantExistingCustomer('CoApp_Family_IdAddrCurrentMatch', 'NO', "String", baseProcessVarName));
            history.push("/coApplicant/coApplicantResiAddressProofDocs");
          }

        } else history.push("/coApplicant/coApplicantResiAddressProofDocs");


        break;
      case "/coApplicant/coApplicantResiAddressProofDocs":
        setModalOpenHandler(true)
        let idVal = coAppReduxFormVal[`${baseProcessVarName}_AddrDocsProof`]["value"];
        ///dynamicAddrProofName
        const dynamicAddressName = getDocuProofTypeBasedOnId({ document: addressProofDocs, id: idVal, type: 'addr' })?.proofType;
        const lowerCaseName = dynamicAddressName.toLowerCase().replace(/\s/g, '')
        if (lowerCaseName === "voterid" || lowerCaseName === "passport") {
          duplicateValActionCreator(dynamicAddressName, `${baseProcessVarName}_${dynamicAddressName}`);
          history.push("/coApplicant/coApplicantResiAddressProofDocsNextPage");
        } else if (lowerCaseName === "driver’slicence") {
          const firstPageDL = coAppReduxFormVal[`${baseProcessVarName}_dlsecondIdVar`]
          sectionpopulatore('coApplicant', { [`${baseProcessVarName}_dlsecondBackIdVar`]: { ...firstPageDL } }, props)

          addressProofRouteHandler();
        } else {
          const proofFirstNames: any = idProofFirstPageNames(lowerCaseName, baseProcessVarName);
          dispatch(coApplicantExistingCustomer(proofFirstNames.processName, imageUpdateFormateHandler(coAppReduxFormVal[proofFirstNames.processName]), "String", baseProcessVarName));
          dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_otherIdAcknowledged`, true, 'Boolean', baseProcessVarName))
          sectionpopulatore("coApplicant", { [`${baseProcessVarName}_otherIdAcknowledged`]: { value: true, type: 'Booelan', valueInfo: {} } }, props);
          coApplicantCoundIncreaseHandler().then(resp => {
            if (!resp) history.push(sherlockFailpath);
          }).catch((e) => console.log(e)).finally(() => setModalOpenHandler(false))

        }
        setModalOpenHandler(false)
        break;
      case '/coApplicant/CoAppaddressOvdAcknowledgement':
        coApplicantCoundIncreaseHandler().then(resp => {
          if (!resp) history.push(sherlockFailpath);
        }).catch((e) => console.log(e)).finally(() => setModalOpenHandler(false))
        setModalOpenHandler(false)
        break;
      case "/coApplicant/kycVerification":
        const variableLists = {
          showBusinessScreening: { value: true, type: 'Boolean', valueInfo: {} },
          kycVerification: { value: true, type: 'Boolean', valueInfo: {} },
          [`${baseProcessVarName}_customerInfoValidated`]: { value: true, type: 'Boolean', valueInfo: {} },
        }
        const updateResult = await allProcessVarUpdateHandler(instanceID, variableLists)
        updateDwData();
        dispatch(sherlockHighMrkCmptList({ highmark: [], sherlock: [] }))
        if (updateResult) history.push("/businessDetails");
        else history.goBack()
        setModalOpenHandler(false);

        break;
      case "/coApplicant/coApplicantResiAddressProofDocsNextPage":
        addressProofRouteHandler()
        break;
      case "/coApplicant/coApplicantAdressValue":
        {
          let addressProofType = coAppReduxFormVal[`${baseProcessVarName}_AddrDocsProof`]["value"];

          let idProofValuesUpdate = await idProofNumberUpdateHandler(baseProcessVarName, addressProofType, true);

          setTimeout(() => {
            if (idProofValuesUpdate) coApplicantCoundIncreaseHandler().then(resp => {
              if (!resp) history.push(sherlockFailpath);
            }).catch((e) => console.log(e)).finally(() => setModalOpenHandler(false))
          }, 2000)
        }
        break;
      case sherlockFailpath:
        setModalOpenHandler(true);
        if (coApplicantReduxStoreval.coAppCount < (parseInt(coAppCnt) - 1)) {
          coApplicantCoundIncreaseHandler().then(resp => {
            if (!resp) history.push(sherlockFailpath);
          }).catch((e) => console.log(e)).finally(() => setModalOpenHandler(false))
        } else {
          callCompleteHadlerWithTime(0)
          setModalOpenHandler(false)
        }

        break;
      //existing flow start
      case docListPath:
        setModalOpenHandler(true)
        if (baseProcessVarName === "CoApp_Family" || isFamilyLapFlow) {
          let isPanCardVal = coAppReduxFormVal[`${baseProcessVarName}_panCardNumber`] ? "YES" : "NO";
          dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_isPanAvailable`, isPanCardVal, "String", baseProcessVarName));
        }
        history.push(existingMblNumPath)
        // history.push("/coApplicant/coApplicantEducationStatus");
        setModalOpenHandler(false)


        break;
      case existingMblNumPath:
        const dynamicMobileNumVarName = `${baseProcessVarName}_mobileNumber`;
        let existingVal = mobileNumberGet();
        if (existingVal.mobileNumber)
          dispatch(coApplicantExistingCustomer(dynamicMobileNumVarName, existingVal.mobileNumber, "String", baseProcessVarName));
        const getAllVariable = mainApplicantStoreVal.mainApplicantProcessVarList || discondinueCustomerData;
        const payload = {
          mobileNumber: existingVal.mobileNumber,
          applicationId,
          getAllVariable,
          baseProcessVarName
        }
        const getResp = await mblNumUrnDataCompate(payload);
        if (getResp) { history.push('/coApplicants/otpVerify'); dispatch(webLastAccessedScreen('/coApplicants/otpVerify', dynamicProVar)) }


        break;
      case "/coApplicant/coApplicantIdProofImageCapture":

        dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_voterIdsecondIdVar`, imageUpdateFormateHandler(coAppReduxFormVal.existingIdProofImg), "String", baseProcessVarName));

        if (!coAppReduxFormVal[`${baseProcessVarName}_aadharVar`]) OvdAddressUpdate()
        if (coAppReduxFormVal[`${baseProcessVarName}_aadharVar`]) history.push("/coApplicant/coAppAdharAddressGet");
        break;
      default:
        history.push("/coApplicant/coApplicantEducationStatus");
        break;
    }
  }

  function updateDwData() {
    let allFormData: any = { ...mainApplicantStoreVal.mainApplicantProcessVarList };
    Object.keys(coApplicantProcessVariables).map((key: any) => allFormData = { ...allFormData, ...coApplicantProcessVariables[key] })
    serviceApi.post(pushDataDW, { ...processVariableUpdateList, ...allFormData, });
  }




  //if id proof addr or aadhar addr is same as current addrr then i have to reset addr doc 
  async function addrDocValReset() {
    let idProofType = coAppReduxFormVal[`${baseProcessVarName}_AddrDocsProof`] && coAppReduxFormVal[`${baseProcessVarName}_AddrDocsProof`];
    if (!idProofType) return 'false';
    const coAppForm = coAppReduxFormVal;
    resetFormHandler(`${baseProcessVarName}_AddrDocsProof`)
    // setModalOpenHandler(true);

    //reset form and values  //duplicate id proof found and delete that variables

    let deletionVarList: any = [`${baseProcessVarName}_AddrDocsProof`];
    const coAppProcVarList = coApplicantProcessVariables[baseProcessVarName]
    if (`${baseProcessVarName}_AddrDocsProof` in coAppProcVarList) addressProofDocs.map((idProofVal: any) => {
      if (idProofVal.NumUpdate.toLowerCase().includes(idProofType.value.toLowerCase())) {
        const varNameOne = `${baseProcessVarName}_${idProofVal.name}`;
        const varNameTwo = `${baseProcessVarName}_${idProofVal.name2}`;
        const allowedProp = ["Driver’s Licence", "Voter ID", "Passport"]
        if (allowedProp.includes(idProofVal.proofType) && (coAppForm.hasOwnProperty(varNameOne) || coAppForm.hasOwnProperty(varNameTwo))) {
          resetFormHandler(varNameOne);
          deletionVarList.push(varNameOne)
          if (coAppForm.hasOwnProperty(varNameTwo)) { resetFormHandler(varNameTwo); deletionVarList.push(varNameTwo) }
          const coAppDuplicateVal = [`${varNameOne}_docParseResp`, `${baseProcessVarName}_${idProofVal.NumUpdate}`,];
          deletionVarList = [...deletionVarList, ...coAppDuplicateVal]
          if (idProofVal.proofType.includes("Passport")) deletionVarList.push(`${baseProcessVarName}_passportDoi`, `${baseProcessVarName}_passportFileNumber`)
        }
      }
    });

    if (deletionVarList.length) {
      //delete these variable local storage as well as camunda
      deletionVarList.map((variable: any) => {
        dispatch(resetMainAppstateVal({ value: variable }));
        dispatch(resetCoAppStateVal({ value: variable }))
      });
      await allProcessVarUpdateHandler(instanceID, deletionVarList, true)
    }
    return 'true';
  }




  if (pathname === "/coApplicant/coApplicantResiAddressProofDocs") {
    const firstPageDL = coAppReduxFormVal[`${baseProcessVarName}_dlsecondIdVar`]
    if (firstPageDL && !coAppReduxFormVal[`${baseProcessVarName}_dlsecondBackIdVar`]) sectionpopulatore('coApplicant', { [`${baseProcessVarName}_dlsecondBackIdVar`]: { ...firstPageDL } }, props)
  }

  // address proof second page and dl front page route handler 
  async function addressProofRouteHandler() {
    setModalOpenHandler(true);
    const coAppFormVal = coAppReduxFormVal
    let addressProofType = coAppFormVal[`${baseProcessVarName}_AddrDocsProof`]["value"];
    const isAddrType = location.pathname.includes('coApplicantResiAddressProofDocsNextPage') ? 'addr' : 'id';
    let proofSecondNames = idProofDocsnames(addressProofType, baseProcessVarName, coAppReduxFormVal, isAddrType),
      //get id proof firsPage dynamic names
      proofFirstNames: any = idProofFirstPageNames(addressProofType, baseProcessVarName, isAddrType),
      secondProofDynamicNames = proofSecondNames.varName,
      firstProofDynamicNames = proofFirstNames.processName;
    const reduxStore = coApplicantProcessVariables[baseProcessVarName]
    const missingVal = coAppIdProofDocValCheck(firstProofDynamicNames, secondProofDynamicNames, coAppFormVal, false, { reduxStore, base: baseProcessVarName });
    if (Object.keys(missingVal).length) {
      setModalOpenHandler(false);
      dispatch(coAppAddressProofMissVal(missingVal, baseProcessVarName))
      history.push("/coApplicant/coApplicantAdressValue");
      return '';
    }
    let idProofValuesUpdate = await idProofNumberUpdateHandler(baseProcessVarName, addressProofType, true);
    console.log(idProofValuesUpdate, 'idProofValuesUpdate')
    setTimeout(() => {
      if (idProofValuesUpdate) coApplicantCoundIncreaseHandler().then(resp => {
        if (!resp) history.push(sherlockFailpath);
      }).catch((e) => console.log(e)).finally(() => setModalOpenHandler(false))
    }, 2000)
  }


  //function pannumber value update handler 
  async function pancardValueUpdateHandler() {

    let panCardProcsVarName = `${baseProcessVarName}_panCardVar`;
    let panCardVarNumber = `${baseProcessVarName}_panCardNumber`;
    let businessOwnwerNameVar = `${baseProcessVarName}_businessOwnerName`;
    let fatherNameVar = `${baseProcessVarName}_fatherName`;
    let panCardProcsVarNameVal = coAppReduxFormVal[`${panCardProcsVarName}`];
    let { value, valueInfo: { Dob, fullName, fatherName } } = panCardProcsVarNameVal;
    const baseProcess = coApplicantProcessVariables[baseProcessVarName];
    if (value.length < 10) value = baseProcess[panCardVarNumber]
    if (!Dob) Dob = baseProcess[`${baseProcessVarName}_dateOfBirth`];
    if (!fullName) fullName = baseProcess[fatherNameVar];
    if (!fatherName) fatherName = baseProcess[fatherNameVar];
    if (!isExistCustAvail) {
      const checkPanDedupe = 'NewFlow' || await ExistingCustomerPanNumber(value, applicationId);
      const isExistingPanNumber = checkPanDedupe && checkPanDedupe === 'NewFlow' ? true : false;
      if (!isExistingPanNumber && !existingCustomerValues.coApplicantDetails) {
        newFlowSwitchedToExisting()

        return;
      }
    }

    duplicateValActionCreator(value, `${baseProcessVarName}_panCardNumber`);

    let updateVar = await auditLogsCallHandler(auditLogData, customeEventData)
    if (!updateVar || !auditLogData) return message.info('Something went wrong  try again ')


    //PANCARD VERIFY
    let panVerifyResp = isExistCustAvail ? true : await panVerifyHandler(Dob, fullName, value, instanceID, data, `${baseProcessVarName}_PANVerified_Resp`);

    //data of birth
    let dobValue: any;
    const dobProcVar = customeGet(coApplicantProcessVariables[baseProcessVarName], `${dateOfBirthUpdate}.value`, null)
    if ((Dob && Dob.includes('Z')) || (dobProcVar && dobProcVar.includes('Z'))) dobValue = Dob && Dob.includes('Z') ? Dob : customeGet(coApplicantProcessVariables[baseProcessVarName], `${dateOfBirthUpdate}.value`, null);
    else dobValue = getISODate(Dob)

    const panDetails = {
      [`${baseProcessVarName}_panCardVar`]: { ...strInfo, value: imageUpdateFormateHandler(panCardProcsVarNameVal) },
      [`${baseProcessVarName}_panCardVar_docParseResp`]: { ...strInfo, value: JSON.stringify([{ ...panCardProcsVarNameVal.valueInfo.parserResp }]) },
      [panCardVarNumber]: { ...strInfo, value: value },
      [businessOwnwerNameVar]: { ...strInfo, value: fullName },
      [fatherNameVar]: { ...strInfo, value: fatherName },
      [dateOfBirthUpdate]: { ...strInfo, value: dobValue }

    }

    dispatch(coApplicantExistingCustomer('', panDetails, "", baseProcessVarName));
    return panVerifyResp
  }


  if (pathname === '/coApplicant/coApplicantIdProofDocs') {
    const idProoFront = coAppReduxFormVal[`${baseProcessVarName}_dlsecondIdVar`]
    if (idProoFront && !coAppReduxFormVal[`${baseProcessVarName}_dlsecondBackIdVar`]) sectionpopulatore('coApplicant', { [`${baseProcessVarName}_dlsecondBackIdVar`]: { ...idProoFront } }, props)
  }



  ///aadhar card second page router handler 
  function aadharSecondPageRoute() {
    const panMissingData = coApplicantReduxStoreval.panIdproofMissingVal && coApplicantReduxStoreval.panIdproofMissingVal[baseProcessVarName] && Object.values(coApplicantReduxStoreval.panIdproofMissingVal[baseProcessVarName]).length
    if (panMissingData && pathname !== AadharDetailPath) history.push("/coApplicant/coAppAadharDetails");
    else if (isExistCustAvail) {

      if ((baseProcessVarName === "CoApp_Family" || isFamilyLapFlow) && formSixty) history.push(panNotAvailPath)
      else history.push(coAppImage)
    } else if ((baseProcessVarName === "CoApp_Family" || isFamilyLapFlow) && formSixty) {
      history.push(panNotAvailPath)

    } else if (coAppReduxFormVal[`${baseProcessVarName}_panCardVar`] && (isMobileDevice || iswebCameAvail)) {
      history.push(coAppImage)
      // else if (iswebCameAvail) history.push('/coApplicant/coApplicantImage')
      // else history.push("/coApplicant/coAppAdharAddressGet");
    } else { history.push("/coApplicant/coAppAdharAddressGet"); }
  }


  // id proof name get dynamically
  async function idProofNameGetDynamically(idProof?: any) {
    // if pan card not available then update business owner name info based on id proof
    let updateVar = await auditLogsCallHandler(auditLogData, customeEventData);
    if (!updateVar) return message.info("Something went wrong please try again")
    let idProofDocs;
    if (idProof) idProofDocs = coAppReduxFormVal[`${baseProcessVarName}_otherIdProof`]["value"];
    else idProofDocs = coAppReduxFormVal[`${dynamicProcessVarBaseName}_addrDocProof`]

    let idProofSecondValues = idProofDocsnames(idProofDocs, baseProcessVarName, coAppReduxFormVal);

    //get id proof firsPage dynamic names
    const idProofFirstValues: any = idProofFirstPageNames(idProofDocs, baseProcessVarName);
    return {
      idProofSecondValues, idProofFirstValues, idProofDocs
    }
  }

  // id proof document related 
  async function idProofDocumentSecondSide(idProofSecondValues: any, idProofFirstValues: any, idProofDocs: any) {
    const coAppForm = coAppReduxFormVal;
    if ((idProofSecondValues.Number && idProofSecondValues.Number) || coAppForm[idProofSecondValues.varName]['value'] || coAppForm[idProofSecondValues.numberUpdate]) {


      let idProofNumber = idProofSecondValues.Number || coAppForm[idProofSecondValues.varName]['value'];
      if (!idProofNumber) idProofNumber = coAppForm[idProofFirstValues.numberUpdate].value;
      duplicateValActionCreator(idProofNumber, idProofFirstValues.numberUpdate)
      // dlsecondIdVar,voterIdsecondIdVar,passportsecondIdVar;
      let idProofType = '';
      if (idProofSecondValues.type === 'dlsecondIdVar') idProofType = 'Driving Licence'
      if (idProofSecondValues.type === 'voterIdsecondIdVar') idProofType = 'Voter Card'
      if (idProofSecondValues.type === 'passportsecondIdVar') idProofType = 'Passport'
      const checkPanDedupe = 'NewFlow' || await ExistingCustomerPanNumber(idProofNumber, applicationId, idProofType);
      const isExistingPanNumber = checkPanDedupe && checkPanDedupe === 'NewFlow' ? true : false;
      if (!isExistingPanNumber && !existingCustomerValues.coApplicantDetails) { newFlowSwitchedToExisting(); setModalOpenHandler(false); return ''; }
    }

    const getValuesFromIdProofSecond = coAppForm[idProofSecondValues.varName];
    const getValuesFromIdProofFirst = coAppForm[idProofFirstValues.processName];

    let ownerNamesGet = customeGet(getValuesFromIdProofSecond, 'valueInfo.full_name', getValuesFromIdProofFirst.valueInfo.full_name)

    let dateOfBirthGetIdProof = customeGet(getValuesFromIdProofSecond, 'valueInfo.dob', getValuesFromIdProofFirst.valueInfo.value) || customeGet(coApplicantProcessVariables, `${baseProcessVarName}.${dateOfBirthUpdate}.value`, null)

    const idProofValue = await idProofNumberUpdateHandler(baseProcessVarName, idProofDocs);
    if (!coAppReduxFormVal[`${baseProcessVarName}_panCardVar`]) {
      if (!ownerNamesGet) ownerNamesGet = coAppForm[`${baseProcessVarName}_businessOwnerName`].value;
      if (!dateOfBirthGetIdProof) dateOfBirthGetIdProof = getISODate(coAppForm[dateOfBirthUpdate].value)


      //business owner full name
      if (ownerNamesGet) dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_businessOwnerName`, ownerNamesGet, "String", baseProcessVarName));
      let newDateFormateBasedOnIdProof = dateOfBirthGetIdProof.includes('Z') ? dateOfBirthGetIdProof : getISODate(dateOfBirthGetIdProof);
      let dobValue = newDateFormateBasedOnIdProof.includes('Z') ? newDateFormateBasedOnIdProof : new Date(newDateFormateBasedOnIdProof).toISOString();
      if (dobValue) dispatch(coApplicantExistingCustomer(dateOfBirthUpdate, dobValue, "String", baseProcessVarName));
      let businessFatherNameIsAvailable = coApplicantReduxStoreval.coAppProcessVarList[baseProcessVarName][`${baseProcessVarName}_fatherName`]
      if ((!businessFatherNameIsAvailable || !dateOfBirthGetIdProof || !ownerNamesGet) && pathname !== "/coApplicant/coApplicantBasicDetails") {
        history.push("/coApplicant/coApplicantBasicDetails")
        setModalOpenHandler(false);

      } else idProofBasedValueUpdate(idProofValue)
    } else idProofBasedValueUpdate(idProofValue)

  }

  //new flow switched to existing flow
  async function newFlowSwitchedToExisting() {
    const deletionResp = await variableDeletion(instanceID);
    if (!deletionResp) {
      message.info('Something went wrong, please try again');
      setModalOpenHandler(false)
    } else {
      history.push('/existingCustomerMsg');
      window.addEventListener("popstate", () => { history.go(1); });
      window.history.pushState(null, '', window.location.href);
      window.history.pushState(null, '', window.location.href);
      let formNames = ['eligibilityCheck', 'mainApplicant', 'coApplicant']
      switchToExistingCustomer(dispatch, resetLogRegStateAction, resetMainAppstateVal, resetEligibilityStateValue, resetCoAppStateVal)
      resetFormValue(dispatch, reset, formNames);
      dispatch(customEventLoggerUpdate({ ...customeEventData, customerType: 'Existing' }))
    }
  }

  ///audit log call 
  async function auditLogsCallHandler(auditLogData: any, customeEventData?: any) {
    let auditLogDataResp: any = await documentUploadCustomeEventLogger(`${baseProcessVarName}_IdProof`, data, auditLogData)
    let updatedVar = JSON.stringify({ [auditLogDataResp.eventName]: auditLogDataResp, ...auditLogData })
    let updateVar = await processVariableUpdate(instanceID, 'auditlogs', updatedVar, 'd', 'Json');
    dispatch(auditLogsData(updatedVar))
    return updateVar
  }
  async function bureauCustomerScreeningHandler() {
    let procVar: any = {};
    let isRejected = false;
    try {

      const allFormVal = {
        ...discondinueCustomerData,
        ...processVariableUpdateList,
        ...mainApplicantValues.mainApplicant,
        ...mainApplicantStoreVal.mainApplicantProcessVarList,
        ...coApplicantProcessVariables[baseProcessVarName]
      }
      const bureaueScreeningRes = await bureauCustomerScreening({ customerType: baseProcessVarName, formValue: allFormVal });

      if (!bureaueScreeningRes || (!bureaueScreeningRes.status && !bureaueScreeningRes.data)) { throw new Error(bureaueScreeningRes.message ? bureaueScreeningRes.message : "") }
      procVar[`${baseProcessVarName}_customerScreenResult`] = { type: "string", valueInfo: {}, value: JSON.stringify(bureaueScreeningRes.data) };
      const bureaueStatus = customeGet(bureaueScreeningRes, 'data.application_status', '');
      if (!bureaueScreeningRes.status && bureaueStatus === 'hold') { throw new Error(bureaueScreeningRes.data.reason ? bureaueScreeningRes.data.reason : "") }
      if (!bureaueScreeningRes.status && bureaueStatus === 'reject') {
        dispatch(coApplicantExistingCustomer(false, procVar, false, baseProcessVarName))
        const reason = customeGet(bureaueScreeningRes, 'data.reason', null)
        const response = await rejectAppWhenDocNotHave('otherReason', reason, "Co-Applicant Screening Inputs", loginRegVals, businessName, history);
        if (response) { isRejected = true; throw new Error('Application rejected'); };
      }
      const reportId = customeGet(bureaueScreeningRes, 'data.crif.reportId', '');
      if (!bureaueScreeningRes.status && reportId) {
        procVar[`${baseProcessVarName}_bureauReportId`] = { type: 'String', value: reportId, valueInfo: {} };
        throw new Error('unable to get the report.')
      }
      if (bureaueScreeningRes.status) {
        procVar[`${baseProcessVarName}_bureauReportId`] = { type: 'String', value: '', valueInfo: {} };
        procVar[`${baseProcessVarName}_customerScreenStatus`] = { type: 'Boolean', value: true, valueInfo: {} };
        procVar[`${baseProcessVarName}_crifGenerated`] = { type: 'Boolean', value: true, valueInfo: {} };
      }
      return bureaueScreeningRes.status;

    } catch (e) {
      const error: any = e;
      procVar[`${baseProcessVarName}_customerScreenStatus`] = { type: 'Boolean', value: false };
      procVar[`${baseProcessVarName}_crifGenerated`] = { type: 'Boolean', value: false };
      message.info(error && error.message ? error.message : error)

    } finally {
      dispatch(coApplicantExistingCustomer(false, procVar, false, baseProcessVarName))
      setModalOpenHandler(false)
      if (isRejected) return 'Application rejected';

      return procVar[`${baseProcessVarName}_crifGenerated`].value
    }

  }


  async function callCompleteHadlerWithTime(timer = 0) {
    const firstHitRes = await firstHitHandler()
    if (!firstHitRes) {
      setModalOpenHandler(false);
      return firstHitRes === false ? history.push(sherlockFailpath) : "switCustomer";
    }

    let getFun = iscoAppCoOnwerOfProperty ? () => {
      setModalOpenHandler(false);
      setCoOwnerPropVal()
      history.push("/coApplicant/coAppAlsoCoOwnerOfProperty")
      // isCoownerOfProperty
      dispatch(containerStatus(backBtn, statusRng, customeGet(coAppReduxFormVal, `${dynamicProVar}_isCoownerOfProperty.value`, false)))
    } : () => {
      setTimeout(() => {
        coAppCompleteHandler().then(resp => {
          if (!resp) history.push(sherlockFailpath);
        }).catch((e) => console.log(e)).finally(() => { setModalOpenHandler(false); setnextBtnDisabled(false) })

      }, timer); return history.push("/coApplicant/kycVerification");
    }
    getFun()
  }


  const singlePerson = ['LC001'].includes(businessRegistered.value);
  function singlePersonOwnerValue(currentCnt: number | string, coOwnerOfHouse: string | null) {
    const dinamicVar = `${dynamicProcessVarBaseName}${currentCnt}_isCoownerOfProperty`;
    //for single person company variable update
    if (coOwnerOfHouse === null && singlePerson && property_coownerCount && (coAppCnt - 1 === 1 || (coAppCnt - 1 > 1 && currentCnt !== 1))) {
      dispatch(coApplicantExistingCustomer(dinamicVar, 'YES', "String", baseProcessVarName));
      sectionpopulatore("coApplicant", { [dinamicVar]: { value: 'YES' } }, props)

    }
  }


  function isCoownerOfPropertyCount(count = 1, formVal: object) {

    let listOfCoApp = [];

    const isPartnerPvt = ['LC002', 'LC003'].includes(businessRegistered.value);
    for (let start = 1; start <= Number(count); start++) {
      const dinamicVar = `${dynamicProcessVarBaseName}${start}_isCoownerOfProperty`;
      if (customeGet(formVal, `${dinamicVar}.value`, '').toLowerCase() === 'yes') listOfCoApp.push(dinamicVar)

    }
    let isLapExistLapFlow = existingCustomerValues.coApplicantDetails && getloanType === 'lap' ? true : false;

    const Co_Applicant_Count = coAppCnt - 1;
    let isExeedCoApp = Co_Applicant_Count && Co_Applicant_Count > 0 && isLapExistLapFlow && (!coApplicantReduxStoreval.coAppCount || (coApplicantReduxStoreval.coAppCount && Number(coApplicantReduxStoreval.coAppCount) === Co_Applicant_Count))
    if (isExeedCoApp) return false;
    const pvtPropCntFlow = listOfCoApp.length !== property_coownerCount && isPartnerPvt;
    const pvtCoAppCntFlow = !property_coownerCount && isPartnerPvt && count < Co_Applicant_Count;
    const singlePropCntFlow = singlePerson && property_coownerCount && listOfCoApp.length !== property_coownerCount;
    return (pvtPropCntFlow) || (pvtCoAppCntFlow) || (singlePropCntFlow);
  }



  async function firstHitHandler() {
    setModalOpenHandler(true);
    const allFormVal = {
      ...discondinueCustomerData,
      ...processVariableUpdateList,
      ...mainApplicantValues.mainApplicant,
      ...mainApplicantStoreVal.mainApplicantProcessVarList,
      ...coApplicantProcessVariables[baseProcessVarName],
    }
    let kycDatas: Record<string, any> = {};
    const fieldPopulator = (field: string, value: object) => {
      return kycDatas[field] = value;
    }

    try {
      let firstHit_resp: any = await leadFirstHit({ formValues: allFormVal, custType: baseProcessVarName, entity: "Individual" });
      if (!firstHit_resp || !firstHit_resp.status) {
        let errorObj: any = getApiErrorResponse(firstHit_resp);
        if (errorObj.flag === 'reject') {
          fieldPopulator("Rejected", { type: "String", value: "true" }); fieldPopulator("RejectStage", { type: "String", value: customeGet(allFormVal, 'currentStage.value', ''), });
          fieldPopulator("RejectStageReporting", { type: "String", value: customeGet(allFormVal, 'currentStage.value', '') }); fieldPopulator("RejectedDate", { type: "String", value: new Date() });
          fieldPopulator("ApplicationStatus", { type: "String", value: "Rejected" }); await fieldPopulator("ApplicationRejectedBy", { type: "String", value: "Auto" });
          fieldPopulator('RejectReasonObject', { type: 'String', value: JSON.stringify({ 'report_error_message': errorObj.errorMessage, error_response_code: errorObj.code, 'report_error_obj': errorObj }) });
          // customEventLogger("loanApplicationStatus", this.props.formValues, this.props);
          // dataPushtoDW(this.props.formValues);
        }
        throw new Error(errorObj.errorUiMsg ? errorObj.errorUiMsg : "Lead creation api failed. Please try again later.")
      }
      if ((!coAppExistCustVal) && customeGet(firstHit_resp, 'data.stage', '') === 'FirstHit' && customeGet(firstHit_resp, 'data.customerStatus', '') === 'Existing') {
        message.info("User is existing Customer.Redirecting for verification.");
        newFlowSwitchedToExisting()
        return;
      } else if ((!coAppExistCustVal) && customeGet(firstHit_resp, 'data.stage', '') !== 'FirstHit' && customeGet(firstHit_resp, 'data.customerStatus', '') === 'Existing') {
        throw new Error('Unable to Verify. Please try again later.')
      } else if ((!coAppExistCustVal) && customeGet(firstHit_resp, 'data.stage', '') === 'FirstHit' && customeGet(firstHit_resp, 'data.customerStatus', '') === 'Existing') {
        throw new Error('Unable to Verify. Please try again later.')
      }

      fieldPopulator(`${baseProcessVarName}_firstHitResp`, { type: "Json", value: JSON.stringify(firstHit_resp.data) });
      fieldPopulator(`${baseProcessVarName}_custEntityId`, { type: "String", value: getEntityId(firstHit_resp, baseProcessVarName) });
      fieldPopulator(`${baseProcessVarName}_kycsDedupeVerified`, { type: 'Boolean', value: true });
      message.success("Dedupe Check - Kyc dedupe check success.");
      dispatch(coApplicantExistingCustomer(false, kycDatas, false, baseProcessVarName))

      await allProcessVarUpdateHandler(instanceID, kycDatas);
      return true;
    } catch (error) {
      console.log(error);
      fieldPopulator(`${baseProcessVarName}_kycsDedupeVerified`, { type: 'Boolean', value: false });
      message.error(error && error.message ? error.message : error);
      setnextBtnDisabled(false);
      coAppCompleteActionCreator(false);
      history.goBack()
      await allProcessVarUpdateHandler(instanceID, kycDatas);
      return false;
    }



  }




  //compelteHadler 
  async function coAppCompleteHandler() {
    setModalOpenHandler(false);
    setnextBtnDisabled(true);
    let b18FlowComplete = isExistCustAvail ? true : await coApplicantB18Flow();
    const bureauStatus = await bureauCustomerScreeningHandler();
    if (bureauStatus === 'Application rejected') return null;

    if (b18FlowComplete === null || !bureauStatus) return null
    if (b18FlowComplete && bureauStatus) {
      setnextBtnDisabled(false);
      coAppCompleteActionCreator(true);
      setModalOpenHandler(false)
    } else {
      coAppCompleteActionCreator("not complete");
      setnextBtnDisabled(false);
    }

  }



  ///while update aadhar from and back single uploade then call this funtion
  function aadharSinglePageUpdateHandler(aadharVarType: any) {
    let aadharData = {};
    const imgUrl = imageUpdateFormateHandler(coAppReduxFormVal[`${baseProcessVarName}_aadharVar`])
    const frontImg = reduxPayload(`${baseProcessVarName}_aadharVar`, imgUrl, 'String')
    const backImg = reduxPayload(`${baseProcessVarName}_aadharBackVar`, imgUrl, 'String')
    const aadharParseResp = coAppReduxFormVal[`${baseProcessVarName}_aadharVar`]["valueInfo"]["parserResp"];
    const adharResp = aadharParseResp ? reduxPayload(`${baseProcessVarName}_aadharVar_docParseResp`, JSON.stringify([{ ...aadharParseResp, },]), "String") : {};
    aadharData = { ...frontImg, ...backImg, ...adharResp }
    dispatch(coApplicantExistingCustomer(false, aadharData, false, baseProcessVarName))
  }


  async function coApplicantCoundIncreaseHandler(dynamicAddressProofProcVarName?: any, varName?: any) {
    if (!pathname.endsWith('/coAppAlsoCoOwnerOfProperty') && iscoAppCoOnwerOfProperty) {
      setTimeout(() => { setnextBtnDisabled(false); setModalOpenHandler(false) }, 0);
      setCoOwnerPropVal()
      history.push('/coApplicant/coAppAlsoCoOwnerOfProperty');
      return dispatch(containerStatus(backBtn, statusRng, customeGet(coAppReduxFormVal, `${dynamicProVar}_isCoownerOfProperty.value`, false)));
    } else if (![reporteeDetails, manageReportee].includes(pathname) && (businessRegisterType === "LC003" || businessRegisterType === "Private")) { setTimeout(() => { setnextBtnDisabled(false); setModalOpenHandler(false) }, 0);; return history.push(reporteeDetails); }


    if (dynamicAddressProofProcVarName === "Rental Agreement" || dynamicAddressProofProcVarName === "Bank Statement") {
      let currentProofType: any;
      addressProofDocs.map((values: any) => {
        if (values.proofType === dynamicAddressProofProcVarName) currentProofType = values;

      });
      // console.log(currentProofType)
      let imageInfo = coAppReduxFormVal[`${baseProcessVarName}_${currentProofType.name}`]
      dispatch(coApplicantExistingCustomer([`${baseProcessVarName}_${currentProofType.name}`], imageUpdateFormateHandler(imageInfo), "String", baseProcessVarName));
    }
    dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_customerInfoValidated`, true, 'boolean', baseProcessVarName));
    if ((coApplicantReduxStoreval.coAppCount && coApplicantReduxStoreval.coAppCount < (parseInt(coAppCnt) - 1)) || isCoownerOfPropertyCount(currentApplicantCount, coAppReduxFormVal)) {
      const firstHitRes = await firstHitHandler()
      if (!firstHitRes) {
        setModalOpenHandler(false);
        return firstHitRes === false ? history.push(sherlockFailpath) : 'switCustomer';
      }
      let b18FlowComplete = isExistCustAvail ? true : await coApplicantB18Flow();
      if (b18FlowComplete === null) return null
      const bureauStatus = await bureauCustomerScreeningHandler();
      if (bureauStatus === 'Application rejected') { setnextBtnDisabled(false); return null; }
      if (b18FlowComplete === null || !bureauStatus) { setnextBtnDisabled(false); return null }
      if (b18FlowComplete) {
        const updatedCnt = coApplicantReduxStoreval.coAppCount + 1;
        const coOwnerCnt = updatedCnt > coAppCnt - 1
        const showCoAppDynamically = {
          [`showPartner_CoApp${updatedCnt}`]: { type: 'boolean', value: true },
          ...(coOwnerCnt && { Co_Applicant_Count: { type: 'string', value: String(updatedCnt) } })
        }
        if (coOwnerCnt) dispatch(mainApplicantProcessVarList('Co_Applicant_Count', `${updatedCnt}`, 'String'));

        dispatch(coApplicantExistingCustomer(false, showCoAppDynamically, false, baseProcessVarName));
        setnextBtnDisabled(false);
        coAppCompleteActionCreator(true);
        return true;
      } else {
        history.push(sherlockFailpath);
        setModalOpenHandler(false);
      }
    } else {
      history.push("/coApplicant/kycVerification");
      const firstHitRes = await firstHitHandler()
      if (!firstHitRes) {
        setModalOpenHandler(false);
        return firstHitRes === false ? history.push(sherlockFailpath) : 'switCustomer';
      }
      let ownerCount = [];
      for (let propCnt = 1; propCnt <= coApplicantReduxStoreval.coAppCount; propCnt++) {
        const isCoOwner = customeGet(coAppReduxFormVal, `${dynamicProcessVarBaseName}${propCnt}_isCoownerOfProperty.value`, 'null');
        if (isCoOwner.toLowerCase() === 'yes') ownerCount.push(`CoApp${propCnt}`)
      }
      dispatch(coApplicantExistingCustomer('property_ownerCustType', JSON.stringify(ownerCount), "String", baseProcessVarName));
      setModalOpenHandler(false);
      setnextBtnDisabled(true);
      let b18FlowComplete = isExistCustAvail ? true : await coApplicantB18Flow();
      const bureauStatus = await bureauCustomerScreeningHandler();
      if (bureauStatus === 'Application rejected') { setnextBtnDisabled(false); return null; }
      if (b18FlowComplete === null || !bureauStatus) { setnextBtnDisabled(false); return null }
      if (b18FlowComplete) {
        setnextBtnDisabled(false);
        coAppCompleteActionCreator(true);
        return true;

      } else {
        history.push(sherlockFailpath);
        setnextBtnDisabled(false);

      }
    }
  }


  //existing customer mobile editable flow 
  function existingCustMobileNumber() {
    let dynamicEmailVarName = `${baseProcessVarName}_emailAddress`;
    let existingVal = mobileNumberGet();
    const count = coApplicantReduxStoreval.coAppCount ? coApplicantReduxStoreval.coAppCount - 1 : 0
    const idProofIsAadhar = existingCustomerValues.coApplicantDetails[count].identityProof === "Aadhar Card" || existingCustomerValues.coApplicantDetails[count].identityProof !== "Pan Card" ? true : false;
    if (existingVal.email) {
      dispatch(coApplicantExistingCustomer(dynamicEmailVarName, existingVal.email, "String", baseProcessVarName));
    }

    const panCard = customeGet(coApplicantProcessVariables, `${baseProcessVarName}.${baseProcessVarName}_panCardNumber.value`, null)
    const idProof = customeGet(coApplicantProcessVariables, `${baseProcessVarName}.${baseProcessVarName}_otherIdProof.value`, null)
    const aadharcheck = coAppReduxFormVal[`${baseProcessVarName}_aadharVar`] ? true : false;
    if (idProof && !panCard && !aadharcheck) history.push("/coApplicant/coApplicantIdProofImageCapture")
    else if (panCard && !aadharcheck) {
      if (isExistCustAvail) history.push("/coApplicant/coApplicantIdProof")
      else OvdAddressUpdate();
    }
    else if (aadharcheck && (panCard || idProofIsAadhar)) history.push("/coApplicant/coAppAdharAddressGet");
    else if (isExistCustAvail && aadharcheck && (baseProcessVarName === 'CoApp_Family' || isFamilyLapFlow)) {
      history.push("/coApplicant/coAppAdharAddressGet");
      dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_otherIdProof`, '', "String", baseProcessVarName));
    } else history.push("/coApplicant/coApplicantIdProof");
  }


  //pan dl voter passport  number , image and  docVerifyResp update

  async function idProofNumberUpdateHandler(baseProcessVarName: any, idProofDocs: any, addressProof = false) {

    const inputFieldBaseName = baseProcessVarName;
    const coAppFormVal = coAppReduxFormVal;
    const idType = addressProof ? 'addr' : 'id';
    // let processVarUpdateDon = [];
    let proofSecondNames = idProofDocsnames(idProofDocs, baseProcessVarName, coAppReduxFormVal, idType),
      //get id proof firsPage dynamic names
      proofFirstNames: any = idProofFirstPageNames(idProofDocs, baseProcessVarName, idType),
      secondProofDynamicNames = coAppFormVal[proofSecondNames.varName],
      firstProofDynamicNames = coAppFormVal[proofFirstNames.processName],
      parserFirstDoc = firstProofDynamicNames["valueInfo"]["parserResp"],
      parserSecDoc = secondProofDynamicNames ? secondProofDynamicNames["valueInfo"]["parserResp"] : parserFirstDoc,
      docParseValBothSide: any = [];
    docParseValBothSide.push(parserFirstDoc, parserSecDoc);
    //parserresp update
    let reduxData: any = {}
    const docResp = reduxPayload(`${proofFirstNames.processName}_docParseResp`, JSON.stringify(docParseValBothSide), "String")
    const firstImg = reduxPayload(proofFirstNames.processName, imageUpdateFormateHandler(firstProofDynamicNames), "String")
    //  reduxData={...firstImg}
    const secImg = reduxPayload(proofSecondNames.varName, imageUpdateFormateHandler(secondProofDynamicNames), "String")
    //  reduxData={...secImg}

    let docNumberVal = secondProofDynamicNames["value"] ? secondProofDynamicNames["value"] : firstProofDynamicNames['value'];
    if (!docNumberVal) docNumberVal = coAppFormVal[proofFirstNames.numberUpdate].value;
    await duplicateValActionCreator(docNumberVal, proofFirstNames.numberUpdate)
    const numUpdat = reduxPayload(proofSecondNames.numberUpdate, docNumberVal, "String");

    reduxData = { ...docResp, ...secImg, ...firstImg, ...numUpdat }

    if (customeGet(secondProofDynamicNames, 'type', null) === "Passport") {
      let passportInfo = secondProofDynamicNames.valueInfo,
        passportIssesDate = firstProofDynamicNames.valueInfo;

      let fileNumber = passportInfo.passport_file_number ? passportInfo.passport_file_number : passportIssesDate.passport_file_number;
      if (!fileNumber) fileNumber = coAppFormVal[`${inputFieldBaseName}_passportFileNumber`].value;
      const fileNum = reduxPayload(`${baseProcessVarName}_passportFileNumber`, fileNumber, "String");
      let dateOfIssue = passportIssesDate.date_of_issue ? passportIssesDate.date_of_issue : passportInfo.date_of_issue;
      if (!dateOfIssue) dateOfIssue = inputDateFormateChange(coAppFormVal[`${inputFieldBaseName}_passportDoi`].value)
      let passPortIssueDoiIsoFormt = getISODate(dateOfIssue)
      //passport issued date

      const passportDoi = reduxPayload(`${baseProcessVarName}_passportDoi`, passPortIssueDoiIsoFormt, "String");
      reduxData = { ...reduxData, ...passportDoi, ...fileNum }
    }
    dispatch(coApplicantExistingCustomer(false, reduxData, false, baseProcessVarName))
    return true;

  }

  //father name dob  businessOwner name update routers
  function idProofBasedValueUpdate(idProofValue: any) {
    if (idProofValue) {
      if (aadharAvaiChck()) {
        const aadharCardGetAddressHandler = isValidAadharAddress(coAppReduxFormVal, baseProcessVarName);
        let { street, pin, line1, line2, landMark } = aadharCardGetAddressHandler;
        if (street || pin || line1 || line2 || landMark || coAppReduxFormVal[`${baseProcessVarName}_aadharpincode`]) { history.push("/coApplicant/coAppAdharAddressGet"); }
        else OvdAddressUpdate()
      } else OvdAddressUpdate()

      setModalOpenHandler(false);
    } else setModalOpenHandler(false);

  }

  async function coApplicantB18Flow() {
    coAppCompleteActionCreator(false);


    dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_customerInfoValidated`, true, "boolean", baseProcessVarName));

    let coAppB18Arr = [];
    // procesVarUpdate = [];
    const coAppProcVarList = coApplicantProcessVariables[baseProcessVarName]

    //coapplicant form value
    let coAppB18Val = coAppReduxFormVal;
    if (coAppB18Val[`${baseProcessVarName}_passportsecondIdVar`] && coAppB18Val[`${baseProcessVarName}_passportsecondIdVar`].valueInfo.imageUrl) {
      let passPortResp: any = await passportVerifyHandler(`${baseProcessVarName}_`, coAppB18Val, coAppProcVarList);

      if (passPortResp?.status === 200 || passPortResp?.status === 204) {

        dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_PASSPORTVerified_Resp`, passPortResp.data.status, "boolean", baseProcessVarName));
        dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_PASSPORT_DocVerified`, passPortResp.data.status, "boolean", baseProcessVarName));
      }
      coAppB18Arr.push(passPortResp?.data.status ? passPortResp?.data.status : false);
    }
    if (coAppB18Val[`${baseProcessVarName}_dlsecondIdVar`] && coAppB18Val[`${baseProcessVarName}_dlsecondIdVar`].valueInfo.imageUrl) {

      let dlResp = await dlVerifyHadler(`${baseProcessVarName}_`, coAppReduxFormVal, coAppProcVarList);
      coAppB18Arr.push(dlResp);
    }

    if (coAppB18Val[`${baseProcessVarName}_voterIdsecondIdVar`] && coAppB18Val[`${baseProcessVarName}_voterIdsecondIdVar`].valueInfo.imageUrl) {
      let voterIdResp: any = await voterIdVerifyHandler(
        `${baseProcessVarName}_`,
        coAppReduxFormVal, coAppProcVarList
      );


      dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_VOTERID_DocVerified`, voterIdResp, "boolean", baseProcessVarName));
      dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_VOTERIDVerified_Resp`, voterIdResp, "boolean", baseProcessVarName));


      // coAppB18Arr.push(voterIdDocVerify, voterIdDocVerifyResp);

      coAppB18Arr.push(voterIdResp.data ? voterIdResp.data.status : voterIdResp);
    }

    //panCard b18 check



    if (coAppB18Val[`${baseProcessVarName}_panCardVar`] && coAppB18Val[`${baseProcessVarName}_aadharVar`]) {
      let coAppPanB18 = await panAndAdharVerify(
        coAppB18Val[`${baseProcessVarName}_panCardVar`],
        coAppB18Val[`${baseProcessVarName}_aadharVar`],
        `${baseProcessVarName}_PanAdhaar_NameVerified`,
        instanceID,
        data
      );

      if (coAppPanB18 !== 'something Wrong') {
        let panVerifyB18Val = coAppPanB18 === 'false' ? false : coAppPanB18;
        dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_PanAdhaar_NameVerified`, panVerifyB18Val, "boolean", baseProcessVarName));

        dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_PANVerified_Resp`, panVerifyB18Val, "boolean", baseProcessVarName));

        coAppB18Arr.push(panVerifyB18Val);

      } else {
        dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_PanAdhaar_NameVerified`, false, "boolean", baseProcessVarName));

        dispatch(coApplicantExistingCustomer(`${baseProcessVarName}_PANVerified_Resp`, false, "boolean", baseProcessVarName));

      }
    }

    let isReqManualcheckCoApp = coAppB18Arr.includes(false) || !coAppB18Arr.length ? true : false;
    dispatch(coApplicantExistingCustomer("manualCheck_Required", isReqManualcheckCoApp, "boolean", baseProcessVarName));

    return true;
  }



  let pageTitle: any = {};
  let businessRegisterType = businessType;
  if (businessRegisterType === "Partnership" || (businessRegisterType && businessRegisterType.includes('Partnership'))) {
    pageTitle.Heading = kycParter;
    pageTitle.label = "Partner";
  } else if (businessRegisterType === "Private" || (businessRegisterType && businessRegisterType.includes('Private'))) {
    pageTitle.Heading = kycDirector;
    pageTitle.label = "Director";
  } else {
    pageTitle.Heading = kycCoApp;
    pageTitle.label = "Co-Applicant";
  }
  if (pathname === kycVerifyPath) {
    pageTitle.Heading = kycVerification;
  }

  let dynamicLabels = pageTitle.label === "Co-Applicant" ? pageTitle.label : `${pageTitle.label}${coApplicantReduxStoreval.coAppCount}`,
    businessStatusbarHide = parseInt(statusRng) > 100 ? "next_button_hide" : "";
  let noneContent;
  if (pathname === '/coApplicant/serlockApiFailure' && businessStatusbarHide) noneContent = 'noneContent'

  //co app tooltip msg

  let coAppToolTipMsg;
  if (pathname === '/coApplicant/coApplicantAadharAndPan' && dynamicProcessVarBaseName === "CoApp_Family" && coApplicantValues && coAppReduxFormVal &&
    (coAppReduxFormVal[`${baseProcessVarName}_panCardVar`] || !coAppReduxFormVal[`${baseProcessVarName}_panCardVar`]) && (coAppReduxFormVal[`${baseProcessVarName}_aadharVar`] || !coAppReduxFormVal[`${baseProcessVarName}_aadharVar`])) {
    coAppToolTipMsg = coAppFamilyFlow;
    if (isExistCustAvail) coAppToolTipMsg = coAppExistFlow
    if (coAppReduxFormVal[`${baseProcessVarName}_panCardVar`] && coAppReduxFormVal[`${baseProcessVarName}_aadharVar`]) coAppToolTipMsg = ''
  } else if (pathname === '/coApplicant/coApplicantAadharAndPan' && dynamicProcessVarBaseName !== "CoApp_Family" && coApplicantValues && coAppReduxFormVal &&
    (coAppReduxFormVal[`${baseProcessVarName}_panCardVar`])) {
    coAppToolTipMsg = coAppNewFlow;
    if (coAppReduxFormVal && coAppReduxFormVal[`${baseProcessVarName}_aadharVar`]) coAppToolTipMsg = ''
  } else coAppToolTipMsg = '';

  if (pathname === reporteeDetails && reporteeCurrentCount < 2) {
    const getVariables = dynamicReportee({
      custType: baseProcessVarName,
      count: reporteeCurrentCount
    });
    coAppToolTipMsg = allFieldShouldEmpty({ formValue: coAppReduxFormVal, fields: getVariables }) ? 'You can continue even if direct reportee details is not available.' : '';
  }



  const findFlow = isExistCustAvail ? existingCustomerValues.coApplicantDetails[coApplicantReduxStoreval.coAppCount ? coApplicantReduxStoreval && coApplicantReduxStoreval.coAppCount - 1 : 0] : "newFlow";

  const hideFooter = pathname === '/coApplicant/rejected' ? true : false;
  pageTitle.Heading = pathname === '/coApplicant/rejected' ? 'Application Rejected' : pageTitle.Heading;
  let dynamicProVar = `${dynamicProcessVarBaseName}${currentApplicantCount}`;
  if (dynamicProVar !== 'CoApp_Family' && dynamicProVar === 'CoApp') dynamicProVar = 'CoApp1';
  const hidePhIcon = ['/coApplicant/kycVerification'].includes(pathname) ? false : true;

  function setCoOwnerPropVal() {
    if (Number(coApplicantReduxStoreval.coAppCount) > Number(coAppCnt - 1)) return sectionpopulatore("coApplicant", { [`${dynamicProVar}_isCoownerOfProperty`]: { value: 'YES' } }, props)
    else return false;


  }
  useEffect(() => {
    dispatch(webLastAccessedScreen(pathname, dynamicProVar))
    allProcessVarUpdateHandler(instanceID, { ...mainApplicantStoreVal.mainApplicantProcessVarList, ...coApplicantProcessVariables[baseProcessVarName] });
  },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pathname])



  return (
    <>
      <CoAppContext.Provider value={{ coAppCnt, currentCoAppCount: dynamicProVar, auther: 'dharmadurai', pageHeading: dynamicLabels, loanType: getloanType, isFamilyLapFlow }}>
        <Header title={`${pageTitle.Heading}`} phoneICon={hidePhIcon} openModalFunc={""} />
        <div className="document_container">
          <div className={`status_slider_top ${noneContent}`} id={businessStatusbarHide}>
            <SliderStatus step={5} value={statusRng} />
          </div>
          <Suspense fallback='loading ...'>
            <form>
              <FormSection name="coApplicant">
                <Switch>
                  <Route
                    exact
                    path="/coApplicant"
                    render={() => (
                      <CoApplicantMobileAndEmail
                        docListType={findFlow}
                      />
                    )}
                  />
                  <Route path={`${path}/doyouwantAddNewReportee`} exact render={() => <div className=" md-height sm-mobileView fitMblView">
                    {combinedLabel("", reporteeHeading)}
                    {combinedLabel("", `${reporteeStr} - ${+reporteeCurrentCount + 1}`)}
                    <YeOrNoComponent formValue={coAppReduxFormVal} langStr={{ labelOne: addMoreReportee, labelTwo: "" }} name={`${dynamicProVar}addMoreReportee${reporteeCurrentCount}`} /></div>} />
                  <Route path={`${path}/manageReportee`} exact render={() => <ManageReportee label={mamageReportee} reportee={reporteeStr} props={props} custType={dynamicProVar} formName={'coApplicant'} />} />
                  <Route path={`${path}/reporteeDetails`} exact render={() => <DirectReporteeDetails
                    formName={"coApplicant"}
                    {...props}
                    custType={dynamicProVar}
                    count={reporteeCurrentCount}
                    languageStr={{
                      managementName, reportee: reporteeStr,
                      role,
                      mobileNumber: reporteeMblNum,
                      email, reporteeHeading
                    }}
                    componentType={'managementGroup'}

                  />} />

                  <Route
                    exact
                    path="/coApplicant/coApplicantEducationStatus"
                    render={() => (
                      < HighestQualification formVal={coAppReduxFormVal} />
                    )}
                  />
                  <Route exact path={'/coApplicant/coAppAlsoCoOwnerOfProperty'} render={() => <CoAppCoOwnerOfProperty
                    name={`${dynamicProVar}_isCoownerOfProperty`}
                    disabled={currentApplicantCount > coAppCnt - 1}
                    callBack={({ value }: any) => {
                      dispatch(containerStatus(backBtn, statusRng, true));
                      let lowerCase = value.toLowerCase();
                      dispatch(coApplicantExistingCustomer(`${dynamicProVar}_isCoownerOfProperty`, lowerCase, "string", baseProcessVarName));
                    }} label={coAppAlsoCoOwner} />} />

                  <Route
                    exact
                    path="/coApplicant/relationship-details"
                    render={() => (
                      <CoAppRealtionshipProof
                        dynamicName={dynamicProVar}
                        // pageHeading={dynamicLabels}
                        parentProps={props}
                        currentCoAppCount={`${dynamicProVar}_applicantRelation`}
                      // isMandatory={currentApplicantCount ? true : false}
                      // existingFlow={existingCustomerValues ? true : false}
                      />
                    )}
                  />
                  <Route
                    exact
                    path="/coApplicant/residing-with-applicant"
                    render={() => (
                      <CoAppRealtionshipProof
                        dynamicName={dynamicProVar}
                        currentCoAppCount={`${dynamicProVar}_applicantResiding`}
                      />
                    )}
                  />
                  <Route
                    exact
                    path="/coApplicant/relationship-proof"
                    render={() => (
                      <CoAppRealtionshipProof
                        dynamicName={dynamicProVar}
                        // coAppCnt={coAppCnt}
                        // pageHeading={dynamicLabels}
                        currentCoAppCount={`${dynamicProVar}_applicantRelationProof`}
                      // isMandatory={currentApplicantCount ? true : false}
                      // existingFlow={existingCustomerValues ? true : false}
                      />
                    )}
                  />
                  <Route
                    exact
                    path="/coApplicant/relationship-proofDocument"
                    render={() => (
                      <DocumentImageCapture
                        dynamicName={dynamicProVar}
                        procname={`${dynamicProVar}_applicantRelationProof_Img`}
                        docName={'relationshipDocument'}
                        formName={'coApplicant'}
                        statusRange={65}
                        labels={{ labelOne: '', labelTwo: uploadeRelProofDoc }}
                      />
                    )}
                  />
                  <Route
                    exact
                    path="/coApplicant/coApplicantAadharAndPan"
                    render={() => (
                      <CoApplicantAadharAndPan
                        isMandatory={currentApplicantCount ? true : false}
                        existingFlow={isExistCustAvail ? true : false}
                      />
                    )}
                  />

                  <Route
                    exact
                    path="/coApplicant/coApplicantadharCardNextPage"
                    render={() => (
                      <CoAppAadharAnotherSide />
                    )}
                  />
                  <Route
                    exact
                    path="/coApplicant/coApplicantBasicDetails"
                    render={() => (<FatherNameDob />)}
                  />
                  <Route
                    exact
                    path="/coApplicant/coApplicantAdressValue"
                    render={() => (<FatherNameDob />)}
                  />
                  <Route
                    exact
                    path="/coApplicant/coAppAadharDetails"
                    render={() => (<FatherNameDob />)}
                  />
                  <Route exact path={panNotAvailPath} render={() => <CoAppPanNotAvail currentCoAppCount={dynamicProVar} setapiLoading={setModalOpenHandler} history={history} />} />
                  <Route
                    exact
                    path="/coApplicant/coApplicantGender"
                    render={() => <CoApplicantGender />}
                  />
                  <Route
                    exact
                    path="/coApplicant/coApplicantIdProof"
                    render={() => (<CoApplicantIdProof />)}
                  />
                  <Route
                    exact
                    path="/coApplicant/coApplicantOvdIdProof"
                    render={() => (<CoApplicantIdProof />)}
                  />
                  <Route
                    exact
                    path="/coApplicant/coApplicantIdProofDocs"
                    render={() => (<CoApplicantIdProofDocs />)}
                  />
                  <Route
                    exact
                    path="/coApplicant/coApplicantOvdIdProofDocs"
                    render={() => (<CoApplicantIdProofDocs />)}
                  />
                  <Route
                    exact
                    path="/coApplicant/showCoApplicantAddress"
                    render={() => (
                      <CoapplicantShowResidentAddress />
                    )}
                  />
                  <Route
                    exact
                    path="/coApplicant/showCoApplicantOvdAddress"
                    render={() => (
                      <CoapplicantShowResidentAddress />
                    )}
                  />
                  <Route
                    exact
                    path="/coApplicant/coAppAdharAddressGet"
                    render={() => (<GetAadharAddress userType={dynamicProVar} formValue={coAppReduxFormVal} props={props} />)}
                  />
                  <Route
                    exact
                    path="/coApplicant/coAppAdharOvdAddressGet"
                    render={() => (<GetAadharAddress userType={dynamicProVar} formValue={coAppReduxFormVal} props={props} />)}
                  />
                  <Route
                    exact
                    path="/coApplicant/typeCoApplicantAddress"
                    render={() => (<CoApplicantTypeCurrendAddress props={props} />)}
                  />
                  <Route
                    exact
                    path="/coApplicant/typeCoApplicantOvdAddress"
                    render={() => (<CoApplicantTypeCurrendAddress props={props} />)}
                  />
                  <Route
                    exact
                    path='/coApplicant/applicantCoApplicantAddrrAreSame'
                    render={() => (
                      <CoApplicantTypeCurrendAddress props={props} />
                    )}
                  />
                  <Route
                    exact
                    path='/coApplicant/AreYouRelatedToCoApp'
                    render={() => (
                      <CoAppRealtionshipProof
                        // coAppCnt={coAppCnt}
                        // pageHeading={dynamicLabels}
                        dynamicName={dynamicProVar}
                        parentProps={props}
                        currentCoAppCount={`${dynamicProVar}_applicantRelated`}
                      // props={props}
                      />
                    )}
                  />
                  <Route
                    exact
                    path="/coApplicant/coAppIdProofMatch"
                    render={() => (
                      <IdAddressCurrentAddressMatch
                        currentCoAppCount={dynamicProVar}
                      />
                    )}
                  />
                  <Route
                    exact
                    path='/coApplicant/coAppOvdIdProofMatch'
                    render={() => (
                      <IdAddressCurrentAddressMatch
                        currentCoAppCount={dynamicProVar}
                      />
                    )}
                  />
                  <Route
                    exact
                    path="/coApplicant/coApplicantResiAddressProof"
                    render={() => (
                      <CoApplicantResidentAddressProof
                      />
                    )}
                  />
                  <Route
                    exact
                    path="/coApplicant/coApplicantResiAddressProofDocs"
                    render={() => (
                      <CoApplicantAddressProofDocs
                      />
                    )}
                  />
                  <Route
                    exact
                    path="/coApplicant/coApplicantIdProofImageCapture"
                    render={() => (
                      <CoApplicantAddressProofDocs
                        imageCapture={isExistCustAvail ? true : false}
                        baseProcessVarName={dynamicProcessVarBaseName}
                      />
                    )}
                  />
                  <Route
                    exact
                    path="/coApplicant/coApplicantResiAddressProofDocsNextPage"
                    render={() => (
                      <CoApplicantIdProofDocsSecond
                        addressProof={true}
                        idProof={false}
                      />
                    )}
                  />
                  <Route
                    exact
                    path="/coApplicant/coApplicantIdProofDocsNextPage"
                    render={() => (
                      <CoApplicantIdProofDocsSecond idProof={true} addressProof={false} />
                    )}
                  />
                  <Route
                    exact
                    path="/coApplicant/coApplicantOvdIdProofDocsNextPage"
                    render={() => (
                      <CoApplicantIdProofDocsSecond idProof={true} addressProof={false} />
                    )}
                  />
                  <Route path={`/coApplicant/coApplicantImage`} exact render={() => isMobileDevice ?
                    <UserImageCapture pageHeading={dynamicLabels}
                      coAppCnt={coAppCnt}
                      currentCoAppCount={dynamicProVar}
                      variableName={`${baseProcessVarName}_photo`} /> :
                    <WebCameAccess pageHeading={dynamicLabels} fineName={dynamicProcessVarBaseName}
                      coAppCnt={coAppCnt}
                      currentCoAppCount={dynamicProVar}
                      name={`${baseProcessVarName}_photo`} />}
                  />

                  <Route
                    exact
                    path={sherlockFailpath}
                    render={() => <KycSuccessAndFailure apiFailed={"serlockApiFailed"} />}
                  />
                  <Route exact path={"/coApplicant/kycVerification"} render={() => <KycVerification currentCoAppCount={dynamicProVar} />} />
                  <Route exact path={"/coApplicant/CoAppaddressOvdAcknowledgement"} render={() => <OvdAddressProofDeclation parentprops={props} currentCoAppCount={dynamicProVar} />} />
                  <Route exact path={'/coApplicant/rejected'} render={() => <KycSuccessAndFailure apiFailed={"Rejected"} />} />
                  <Route
                    exact
                    path={docListPath}
                    render={() => (
                      <DocumentList
                        coAppCnt={coAppCnt}
                        currentCoAppCount={dynamicProVar}
                        docListType={findFlow}
                      />
                    )}
                  />
                  <Route
                    exact
                    path={existingMblNumPath}
                    render={() => (
                      <CoAppEmailMobileEditable
                        currentCoAppCount={dynamicProVar}
                        docListType={findFlow}
                      />
                    )}
                  />
                  <Redirect to={'/coApplicant'} />
                </Switch>
              </FormSection>
            </form>
          </Suspense>
        </div>
        {!hideFooter && <div className={`button_control_wraper `}>
          <div className={`back_button_wraper ${backBtn} `} style={{ display: ['/serlockApiFailure', '/kycVerification'].some(path => pathname.endsWith(path)) ? 'none' : 'block' }}>
            <BackButton back={goBackHandler} />
          </div>
          <div
            className={`status_slider ${""}`}
            style={{ marginLeft: "101px" }}
            id={businessStatusbarHide}
          >
            <SliderStatus step={5} value={statusRng} />
          </div>
          <div className={`nextArrowBtn ${""}`}>
            <Tooltip title={coAppToolTipMsg} defaultVisible={true} placement="topLeft" visible={coAppToolTipMsg ? true : false}>
              <Button
                name={nextButtonLabel}
                color={nextBtn ? false : true}
                forawardArr={true}
                appStart={nextPageNavigation}
                loadingNextBtn={nextBtnDisabled}
              />
            </Tooltip>
          </div>
        </div>}
        {!ModalOpenHandler ? (
          ""
        ) : (
          <ModalWindow closeModal={() => console.log("modal open")} spinner={<Spinner />}>
            {""}
          </ModalWindow>
        )}
      </CoAppContext.Provider>
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    coAppFormVal: getFormValues("coApplicant")(state),
    coAppVarList: state.coApplicant,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    coApplicantCountUpdateActionCreator: (count: number | any) => dispatch(coApplicantCountUpdate(count)),

    highmarkValStoredInRedux: (data: any, coAppCount: any) => dispatch(coApplicantHighmark(data, coAppCount)),
    coAppSerlockData: (serlocKData: any, coAppCnt: any) => dispatch(serlockReport(serlocKData, coAppCnt)),
    coAppCompleteActionCreator: (status: boolean) => dispatch(coApplicantComplete(status)),
    duplicateValActionCreator: (val: any, varName: string) => dispatch(duplicateValuesCheck(val, varName)),
  };
};

let StateAndDispatchWraper = connect(mapStateToProps, mapDispatchToProps)(CoApplicantIndex);

export default reduxForm({
  form: "coApplicant",
  destroyOnUnmount: false,
})(StateAndDispatchWraper);
