/* eslint-disable eqeqeq */
import React, { useEffect, useState } from "react";
import { FormSection, getFormValues, reduxForm } from "redux-form";
import '../../MainApplicant/AddressProofDocument/addressProofDocs.css';
import '../../MainApplicant/AadharCardUpdate/Aadhar.css';
import "../../MainApplicant/CurrentResidentAddress/currentResiAddress.css";
import { useHistory, useRouteMatch, useLocation, Switch, Route } from "react-router-dom";
import Header from "../../Helper/header/Header";
import SliderStatus from "../../Helper/statusBar/Slider";
import BackButton from "../../Helper/BackButton/BackButton";
import ModalWindow from "../../../Modal/Moda";
import Spinner from "../../Helper/spinner/Spinner";
import { connect, useDispatch, useSelector } from "react-redux";
import Button from "../../Helper/Button/Button";
import BusinessDocumentList from "../BusinessDocumentList/BusinessDocumentList";
import BusinessRegisterProof from "../BusinessRegisterProof/BusinessRegisterProof";
import UdyogAadhaar from "../UdgoyAadhar/UdyogAadhaar";
import BusinessDetailsTypeCurrendAddress from "../TypeBusinessAddress/TypeBusinessAddress";
import BusinessRegProofMatchCurrentAddress from "../BusinessRegProofMatchCurrentAddress/BusinessRegProofMatchCurrentAddress";
import SelectBusinessAddressProof from "../selectBusinessAddressProof/SelectBusinessAddressProof";
import UploadBusinessAddressProof from "../UploadBusinessAddressProof/UploadBusinessAddressProof";
import KycSuccessAndFailure from "../kycSuccessAndFailure/kycSuccessAndFailure";
import KycVerification from "../../coApplicant/KycVerification/KycVerification";
import {
  businessAddressUpdate,
  // coApplicantHighMarkData,
  // commercialCreditScoreHandler,
  customeEventTillBusinessDetailsData,
  findLocality,
  formatDateImgUpdate,
  // getSherlockPayload,
  getFieldValues,
  // get_coApp_type_info,
  // highmarkPayloadPrepare,
  // documentProofDataUpdateHandler,
  imageUpdateFormateHandler,
  nameSimilarityCheck,
  nameSimilarityUpdateHandler,
  processVariableUpdate,
  udyamValidationHandler,
  udyogAadharlink,
  updateEventLogger,
  valueUpdateHandler,
} from "../businessDetailsServices/BusinessDetailsServices";
import SelectBusinessRegistrationProof from "../SelectBusinessRegistrationProof/SelectBusinessRegistrationProof";
import {
  businessAddressProofDocs,
  BusinessAddr_Map,
  businessDetailsProcessVarName,
  BusinessReg_pvtMap,
  yesNoData,
  BusinessVintageProofs,
} from "../../../mapingValue/mapingValue";
import { message, Tooltip } from "antd";
import BusinessDocsUploader from "../BusinessDocsUploader/BusinessDocsUploader";
import ApplicantsectorAddProof from "../Applicant_sectorAddProof/Applicant_sectorAddProof";
import {
  ApplicantBusinessRegDocsInfo,
  businessApiUpdateValues,
  // errorMsgHandler,
  gstNumberMiss,
  // resetBusinessDetails,
  screenigCustomerStatus,
  // sherlockHighMrkCmptList,
  updateAllVariables,
} from "../../../store/actions/BusinessDetails";
import {
  getAllValuesForParticularInstance,
  gstVerifyApi,
  pushDataDW,
  // screeningCustomer, screenReview
} from "../../../constant/Api";
import { api, serviceApi } from "../../../baseUrl/baseUrl";
import {
  allProcessVarUpdateHandler,
  getApiErrorResponse,
  // getFirstHitReq,
  getMdmDatas,
  leadFirstHit,
  sectionpopulatore,
} from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import { selectBusinessRegistrationProofDocs } from "../../../mapingValue/mapingValue";
import TaskCompletionSteps from "../../Helper/TaskCompletionSteps/TaskCompletionSteps";
import { eligibilityProcessVarUpdate, /* resetEligibilityStateValue */ taskStatusStep } from "../../../store/actions/EligibilityCheck";
import { CustomEventLogger } from "../../../CustomEventLogger/CustomEventLogger";
import { useBusinessDetailsLabels, useMainApplicantMapingValues } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { addMobileViewCssClass, addMobileCssStyles, disabelPageIntraction } from "../../../chatBot";
import GstNumber from "../gstNumberGetting";
import { /* appplicantsherlockReport,gettingIdProofNumber, businesUrnDedupe */ checkProdUrl, customeGet, getImageGcsUrl, /* highMarkMainApplicantHandler, rejectApplicationProcVar, resetFormValue, variableDeletion,switchToExistingCustomer, */ rejectAppWhenDocNotHave, updateStageTimeStamp } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
// import { businessDedupeCheck } from "../../../customeHooks/lastAccessScreen/dedupeCheck";
import { /* customEventLoggerUpdate,resetLogRegStateAction, */ globalCurrentStage, webLastAccessedScreen } from "../../../store/actions/loginRegister";
// import { resetMainAppstateVal } from "../../../store/actions/mainApplicantActionCreator";
// import { resetCoAppStateVal } from "../../../store/actions/coApplicantActionCreator";
import { cardComponent, uploaderComponent } from "../../IncomeVerification/Helper/commonField";
import { quotationSelectNoCard } from "../../ElegibilityCheck/assetPurchaseFields";
import { MachineText as machineText } from '../../../assets/languageStrings/MachineDetails/Machine';
import { getBureaueBusResp, getEntityId } from "../../BillDiscounting/commonMethod";
import { gstValidator } from "../../Helper/form/Validation/Validate";


interface Props {
  screeingStatusActionCreator: any;
  businessRegDocsInfo?: any;
  taskStepCompleteStatus: any;
  initialize: any;
}
const BusinessDetailIndex = (props: Props) => {
  let { businessRegDocsInfo, screeingStatusActionCreator, taskStepCompleteStatus } = props;
  let history = useHistory();
  let { pathname } = useLocation();

  let { path } = useRouteMatch();

  //eligibility container
  const eligbilityContainerState: any = useSelector((state: object | any) => state.eligibilityContainer);
  const [modalChildren, setmodalChildren] = useState<{ isOpen: boolean, type: string, text: string }>(() => {
    return { isOpen: false, type: 'udyog', text: '' }
  })

  //hooks dispatch method
  const dispatch = useDispatch();
  const [cardObj, setCardObj] = useState<any>({})

  //loginReg value
  const loginRegStateValues: any = useSelector((state: object | any) => state.loginReg);
  const mobileNumber = loginRegStateValues?.mobileNumber?.value;
  const machineDetailsStr: any = machineText;
  const { resendText } = machineDetailsStr[loginRegStateValues.selectLanguage.valueInfo.currentLanguage].secureSemiSecure;

  //business details form values

  const BusinessDetailsForm: any = useSelector((state) => getFormValues("BusinessDetails")(state));

  //business section failures


  //business address value redux
  const businesDetailsReduxStore: any = useSelector((state: any) => state.businessDetails),
    businessDetailsSuccessStatus = businesDetailsReduxStore.screenigCustResp,
    processVariableList = businesDetailsReduxStore.businessDetailsProcessVarList;
  const gstMissingValObj = businesDetailsReduxStore.gstValuesMissing;
  const [bindParamsData, setBindParamsData] = useState(() => {
    return {
      name: [],
      buttonEnable: false,
    }
  })
  // console.log(processVariableList)

  // eligiblity container value

  const eligibilityCheckFormValues: any | object = useSelector((state: any) => getFormValues("eligibilityCheck")(state));

  //mainAPplicant applicant fomr values

  const mainApplicantFormValues: any = useSelector((state) => getFormValues("mainApplicant")(state));

  //main applicant store values
  const mainAppStoreVal: any = useSelector((state: any) => state.mainApplicant);

  const { discondinueCustomerData, pathNames: currentPathArray, coAppPathNames } = loginRegStateValues

  let { eligibile_BusinessName /* pincode */ } = eligibilityCheckFormValues ? eligibilityCheckFormValues.eligibilityCheck : discondinueCustomerData;

  //co applicant values

  // const coApplicantValus = useSelector((state: any) => state.coApplicant);

  const isMobileDevice = (typeof window.orientation !== "undefined") || (navigator.userAgent.indexOf('IEMobile') !== -1);
  addMobileViewCssClass(isMobileDevice); addMobileCssStyles(isMobileDevice)


  //heading language string
  let { businessDetalsHeading: { docuList, kycVerification, kycComplete, kycFail, progressUpdate, businessDetail },
    documentType: udyogDocType, isUdyamDataAvail, udyamRegLinkConvertionSendToMb, udyamRegLinkNewSendToMb,
    businessPermisesPic,
    vintageDeclaration
  } = useBusinessDetailsLabels();


  //co applicant form values
  // const coApplicantFormVal: any = useSelector((state) => getFormValues("coApplicant")(state));
  // let getCoAppGender = coApplicantFormVal ? coApplicantFormVal.coApplicant : discondinueCustomerData;
  // let eligibilityForm = eligibilityCheckFormValues ? eligibilityCheckFormValues.eligibilityCheck : discondinueCustomerData;
  // let mainAppFormValues = mainApplicantFormValues ? mainApplicantFormValues.mainApplicant : discondinueCustomerData;




  let businessDetialsExistingVal = eligbilityContainerState.existingCustomerValue;

  const documentType = pathname === '/businessDetails/udyogAadhar' ? 'Udyam_RegNo_' : 'UdyamAcknowledgment';
  const imageVariName = `Applicant_${documentType}Img`;



  let businessType = customeGet(mainApplicantFormValues, 'mainApplicant.businessRegistered.value', null)
  if (businessDetialsExistingVal) {
    if (businessType === 'LC001') businessType = 'propertier';
    if (businessType === 'LC002') businessType = 'Partnership';
    if (businessType === 'LC003') businessType = 'Private';
  } else {
    let businessVal = (discondinueCustomerData && discondinueCustomerData?.businessRegistered?.value) || businessType;
    if (businessVal === 'LC001') businessType = 'propertier';
    if (businessVal === 'LC002') businessType = 'Partnership';
    if (businessVal === 'LC003') businessType = 'Private';
  }
  console.log(businessType, 'businessType')
  const [kycOnProgessPath, kycFailPath] = [`${path}/kycOnProgress`, `${path}/kycSuccessFailure`]


  useEffect(() => {
    dispatch(eligibilityProcessVarUpdate("stageTimestamp", updateStageTimeStamp(processVariableUpdateList, "Business Screening")));

    (async function () {
      if (pathname === '/businessDetails')
        setModalOpenHandler(true)
      dispatch(businessApiUpdateValues('showBusinessScreening', true, 'Boolean'))
      if (businessDetialsExistingVal && BusinessDetailsForm === undefined) {
        props.initialize({ businessDetails: {} });
      }
      if (businessDetialsExistingVal) {
        let existingBusinessDetails = businessDetialsExistingVal.businessEntity;
        for (let value of Object.keys(existingBusinessDetails)) {
          if (existingBusinessDetails[value] && businessDetailsProcessVarName[value]) {

            let eligibilityUpdatedVal = {
              [businessDetailsProcessVarName[value]]: {
                value: existingBusinessDetails[value],
                type: "string",
                valueInfo: { existingCustoVal: existingBusinessDetails[value].toString().length < 4 ? false : true },
              },
            };
            dispatch(
              businessApiUpdateValues(
                [businessDetailsProcessVarName[value]],
                eligibilityUpdatedVal,
                "false"
              )
            );
            sectionpopulatore("businessDetails", eligibilityUpdatedVal, props);
          }
          if (value === 'businessRegProofs') {
            let registrationProofs: any = {}
            for (const eachObj of existingBusinessDetails[value]) {
              if (eachObj.registration_type === "GST No") {
                const image: any = eachObj?.documentLink && await getImageGcsUrl(checkProdUrl(eachObj.documentLink));
                const validateGst = gstValidator({ value: eachObj.registration_number }) ? '' : eachObj.registration_number;
                if (image) registrationProofs.BusReg_GSTCert_Img = {
                  type: "GST_Certificate", value: validateGst, valueInfo: {
                    trade_name: '', imageUrl: image?.url, imageInfo: {
                      imageName: image?.contentType?.replace('/', '.'),
                      imageType: image?.contentType
                    }, regType: "GST No", parserResp: { status: true, trade_name: '', gst_number: validateGst }
                  }
                }
                if (!image && eachObj?.registration_number) registrationProofs.tempGSTCertificate_No = { value: eachObj.registration_number, type: "string", valueInfo: {} }
              }
              if (["Udyog Aadhaar No", "MSME", "Udyam Reg No"].includes(eachObj.registration_type)) {
                const registrationNum = ['udyam', 'UDYAM'].includes(eachObj.registration_number) || eachObj.registration_type === "Udyam Reg No" ? { num: 'Applicant_UdhyamRegNo', img: `Applicant_Udyam_RegNo_Img` } : { num: 'Applicant_UdyogAadhaarNo', img: `Applicant_Udyog_AadhaarNo_Img` };
                const image: any = eachObj?.documentLink && await getImageGcsUrl(checkProdUrl(eachObj.documentLink));
                if (image) registrationProofs[registrationNum.img] = {
                  type: image?.contentType, value: registrationNum.img, valueInfo: {
                    trade_name: '', imageUrl: image?.url, imageInfo: {
                      imageName: image?.contentType?.replace('/', '.'),
                      imageType: image?.contentType
                    }, regType: "udyodAadhar", parserResp: { status: true, trade_name: '', gst_number: eachObj.registration_number }
                  }
                }
                if (eachObj?.registration_number) {
                  registrationProofs[registrationNum.num] = { value: eachObj?.registration_number, type: "string", valueInfo: {} }
                  const udyamDataAvail = registrationNum.num == 'Applicant_UdhyamRegNo' ? true : false;
                  if (udyamDataAvail) {
                    registrationProofs['Applicant_udhyogRegAvailable'] = { value: 'Yes', type: "string", valueInfo: { value: 'YES' } }
                    registrationProofs['Applicant_msmeCertType'] = { value: 'Udyam Registration', type: "string", valueInfo: { value: 'Udyam_RegNo' } }

                  }

                }
              }
              const getPvtRegDoc = BusinessReg_pvtMap.find((value: any) => eachObj.registration_type === value.kinaraMapName);
              if (getPvtRegDoc && businessType === 'Private') {
                const docImage: any = eachObj?.documentLink && await getImageGcsUrl(checkProdUrl(eachObj.documentLink));
                if (docImage) registrationProofs[getPvtRegDoc.ImgParam] = {
                  type: docImage?.contentType, value: getPvtRegDoc.value, valueInfo: {
                    trade_name: '', imageUrl: docImage?.url, imageInfo: {
                      imageName: docImage?.contentType?.replace('/', '.'),
                      imageType: docImage?.contentType
                    }, regType: getPvtRegDoc.regType, parserResp: { status: true, trade_name: '', gst_number: eachObj.registration_number }
                  }
                }
                if (eachObj?.registration_number) registrationProofs[getPvtRegDoc.RegNoParam] = { value: eachObj?.registration_number, type: "string", valueInfo: {} }
              }
            }
            sectionpopulatore("businessDetails", registrationProofs, props);
          }
        };
      }
      setModalOpenHandler(false)
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  //modal window functionality

  const [ModalOpenHandler, setModalOpenHandler] = useState(false);

  const [buttonDisabled, setbuttonDisabled] = useState(false);


  let { statusRng, nextBtn, specialCase, taskCompletionStep } = eligbilityContainerState;
  specialCase = specialCase || getFieldValues(discondinueCustomerData, 'Applicant_OtherBusRegProof')
  let { instanceID, data, customeEventData } = loginRegStateValues;

  let { processVariableUpdateList } = eligbilityContainerState,
    { mainApplicantProcessVarList } = mainAppStoreVal;


  //disabled mobile icon and close button
  if (pathname === kycOnProgessPath) disabelPageIntraction(true);
  else disabelPageIntraction(false)

  //all processVariable update
  useEffect(() => {
    const processVarUpdateHandler = async () => {
      setTimeout(async () => {
        let processVarUpdateBusinessDetails: any = await allProcessVarUpdateHandler(instanceID, processVariableList);
        let CustomUpdateVariables: any = await customeEventTillBusinessDetailsData(customeEventData, processVariableUpdateList, mainApplicantProcessVarList, processVariableList,)

        //co applicant process variable list
        CustomEventLogger("loanApplicationStatus", { ...CustomUpdateVariables }, data);
        if (processVarUpdateBusinessDetails) {
        } else {
          history.go(-2);
          screeingStatusActionCreator(false);
        }
      }, 15000);
    };


    if (businessDetailsSuccessStatus || pathname.includes(kycFailPath)) processVarUpdateHandler();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname.includes(kycFailPath)]);


  useEffect(() => {
    allProcessVarUpdateHandler(instanceID, processVariableList);
    if (pathname.includes("msmeCertType")) {
      msmeCertType().then(resp => setCardObj(resp))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  //title
  let pageTitles = businessDetail;

  useEffect(() => {
    processVariableUpdate(instanceID, 'currentStage', "Business Screening");
    dispatch(globalCurrentStage("Business Screening"));
    updateEventLogger(data, "Business Screening")
    return () => setBindParamsData({ name: [], buttonEnable: false })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function updateFooter({ variableList = [''] }: any) {
    if (bindParamsData && bindParamsData.name && bindParamsData.name.join('') !== variableList.join('')) {
      setBindParamsData((prev) => ({ buttonEnable: false, name: variableList }));
      dispatch(webLastAccessedScreen(pathname))
    }
  }
  const businessDetails = BusinessDetailsForm && BusinessDetailsForm.businessDetails;
  useEffect(() => {
    let udyogRegAvail = bindParamsData.name.every(data => customeGet(BusinessDetailsForm, `businessDetails.${data}.value`, null));
    if (!udyogRegAvail) udyogRegAvail = bindParamsData.name.every(names => customeGet(BusinessDetailsForm, `businessDetails.${names}.type`, null) && customeGet(BusinessDetailsForm, `businessDetails.${names}.valueInfo.imageUrl`, null))
    if (udyogRegAvail) setBindParamsData((prev) => ({ ...prev, buttonEnable: true }))
    else setBindParamsData((prev) => ({ ...prev, buttonEnable: false }))

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [businessDetails, pathname, bindParamsData.name])



  // const reviewApi = customeGet(processVariableList, `busScreenReview_Status.value`, null)
  const reviewApi = customeGet(processVariableList, `businessBureauStatus.value`, null)

  function showBusinessRegProofHandler() {
    const Applicant_msmeCertType = customeGet(BusinessDetailsForm, 'businessDetails.Applicant_msmeCertType.value', null);
    const udyogRegAvail = customeGet(BusinessDetailsForm, 'businessDetails.Applicant_udhyogRegAvailable.value', 'null');

    return ((udyogRegAvail === 'YES' && Applicant_msmeCertType === 'Udyog_AadhaarNo') || udyogRegAvail === 'NO') && businessType?.toLowerCase() !== "private";

  }

  const nextPageNavigateHandler = async () => {
    let businessDetailsVal = BusinessDetailsForm && BusinessDetailsForm.businessDetails;

    switch (pathname) {
      case "/businessDetails/udhyogRegAvailable":
        // udyogAckNum,udyogAckDoc,udyamRegNum,udyamRegDoc,,,

        const udyogRegAvail = customeGet(BusinessDetailsForm, 'businessDetails.Applicant_udhyogRegAvailable.value', 'null');
        dispatch(businessApiUpdateValues('', { Applicant_udhyogRegAvailable: { value: udyogRegAvail.toUpperCase(), type: "String", valueInfo: {} } }, ''))
        if (udyogRegAvail.toLowerCase() === 'yes') { history.push(`${path}/msmeCertType`) }
        else {
          setModalOpenHandler(true)
          const resp = await udyogAadharlink({ type: 'udyog', mobileNumber });
          if (resp && resp.status) {
            dispatch(businessApiUpdateValues('Applicant_msmeRegLinkSent', true, 'Boolean'))
            setmodalChildren({
              isOpen: true,
              type: 'udyog',
              text: udyamRegLinkNewSendToMb
            })
            history.push(`${path}/udyogAadharNumber`)
          }
        }
        break;
      case `${path}/msmeCertType`:


        const msmeType = customeGet(BusinessDetailsForm, 'businessDetails.Applicant_msmeCertType.value', null);
        dispatch(businessApiUpdateValues('', { Applicant_msmeCertType: { value: msmeType, type: "String", valueInfo: {} } }, ''))

        if (msmeType === 'RT029') {
          // const udyamresp = await udyogAadharlink({ type: 'udyam', mobileNumber });
          // if (udyamresp && udyamresp.status) {
          history.push(`${path}/udyogAadhar`);
          // }
        } else {
          setModalOpenHandler(true)
          const udyogresp = await udyogAadharlink({ type: 'udyogAck', mobileNumber });
          if (udyogresp && udyogresp.status) {
            dispatch(businessApiUpdateValues('Applicant_msmeRegLinkSent', true, 'Boolean'))
            setmodalChildren({
              isOpen: true,
              type: 'udyogAck',
              text: udyamRegLinkConvertionSendToMb
            })
            history.push(`${path}/udyogAadharNumber`);

          }
        }
        break;
      case "/businessDetails" || "/businessDetails/":
        dispatch(businessApiUpdateValues("currentStage", "Business Screening", "String"));
        dispatch(globalCurrentStage("Business Screening"));

        if (businessType === "Private") {
          history.push(`${path}/businessPan`);
          dispatch(businessApiUpdateValues('Applicant_BusinessMandtDocsPresent', 'YES', 'String'))
        }
        else {
          if (businessType === "Single" || businessType === "propertier") history.push(`${path}/udhyogRegAvailable`)//history.push(`${path}/udyogAadhar`);//  history.push(`${path}/selectBusinessRegistrationProof`);
          else if (businessType === 'Partnership') history.push(`${path}/partnerShipDeed`);
        }

        // history.push(`${path}/businessRegisterProof`);
        break;
      case `${path}/selectBusinessRegistrationProof`:
      case `${path}/RegistrationProof-forAddr`:
        // Applicant_BusinessRegProof update
        if (pathname !== `${path}/RegistrationProof-forAddr`) {
          let businessRegAddrrProof = businessDetailsVal["Applicant_BusinessRegProof"];
          dispatch(businessApiUpdateValues("Applicant_BusinessRegProof", businessRegAddrrProof["valueInfo"]["value"], "String"));
          history.push(`${path}/businessDocsUpload`);
        }
        else {
          let Applicant_BusinessAddrProofValue = businessDetailsVal["Applicant_BusinessAddrProof"]["valueInfo"]["value"];
          if (Applicant_BusinessAddrProofValue === 'doNotHave') { rejectApplication('doNotHave', 'address proof document  not available'); return; }
          dispatch(businessApiUpdateValues("Applicant_BusinessAddrProof", Applicant_BusinessAddrProofValue, "String"));
          history.push(`${path}/businessDocsUpload-addrProofDoc`);

        }

        break;
      case `${path}/businessDocsUpload`:
      case `${path}/businessDocsUpload-addrProofDoc`:
        setModalOpenHandler(true);
        let businessDoc: string;
        let getUploaderType: any;
        if (pathname === `/businessDetails/businessDocsUpload`) {

          businessDoc = businessDetailsVal["Applicant_BusinessRegProof"]["valueInfo"]["value"];
          getUploaderType = selectBusinessRegistrationProofDocs;
        } else {
          getUploaderType = BusinessAddr_Map;
          businessDoc = businessDetailsVal['Applicant_BusinessAddrProof']['valueInfo']['value']
        }
        let uploaderObj: any = {};
        getUploaderType.map((val: any, inde: number) => val.id === businessDoc ? (uploaderObj["BusinessReg"] = val) : "");
        if (uploaderObj.BusinessReg.ImgParam === "BusReg_GSTCert_Img") {
          let businessRegDoc = businessDetailsVal["BusReg_GSTCert_Img"];
          if (businessRegDoc.valueInfo.trade_name && businessRegDoc.value && !gstMissingValObj) {
            gstImageAndNumberUpdate(businessRegDoc);
            history.push("/businessDetails/udhyogRegAvailable");
          } else {
            const missingData: any = {}
            if (!businessRegDoc.value) missingData.GSTCertificate_No = false;
            if (!businessRegDoc.valueInfo.trade_name) missingData.trade_name = false;
            if (Object.keys(missingData).length) dispatch(gstNumberMiss(missingData));
            history.push(`${path}/businessGstNumberGet`)
          }
          setModalOpenHandler(false);
        } else {
          let otherBusinessDoc = businessDetailsVal[uploaderObj.BusinessReg.ImgParam];
          dispatch(businessApiUpdateValues(uploaderObj["BusinessReg"]["ImgParam"], imageUpdateFormateHandler(otherBusinessDoc), "String"));
          const regNoVal = businessDetailsVal[uploaderObj.BusinessReg.RegNoParam] ? businessDetailsVal[uploaderObj.BusinessReg.RegNoParam].value : '';
          if (regNoVal) dispatch(businessApiUpdateValues(`${uploaderObj.BusinessReg.RegNoParam}`, regNoVal, "String"));

          businessRegDocsInfo({ registrationNumber: regNoVal, registrationType: otherBusinessDoc["valueInfo"]["regType"], });
          if (otherBusinessDoc['value'] === 'BusReg_ShopESTCert_Img' || otherBusinessDoc['value'] === 'busAddr_ShopESTCert_Img') {
            const areaCode = businessDetailsVal['ShopEstablishmentCertificate_areaCode']['value'];
            dispatch(businessApiUpdateValues('ShopEstablishmentCertificate_areaCode', areaCode, "String"));
          }
          // new brd changes
          if (pathname !== `${path}/businessDocsUpload-addrProofDoc`) history.push(`${path}/businessAddress`)
          else if (specialCase) history.push(`${path}/specialBusinessTypeCertificate`);
          else {
            history.push(`${path}/confirmDeclaredVintage`)
            return;
          }
          setModalOpenHandler(false);
        }

        break;

      case `${path}/gstProofUpload`:
        setModalOpenHandler(true);
        let gstValues = businessDetailsVal["BusReg_GSTCert_Img"];
        dispatch(businessApiUpdateValues('Applicant_GSTRegCertPresent', 'YES', 'string'));
        const isValidGst = gstValues.value && gstValues.valueInfo.trade_name && !gstMissingValObj;
        if (isValidGst && !showBusinessRegProofHandler()) {
          gstImageAndNumberUpdate(gstValues);
          //new brd changes
          setModalOpenHandler(false);
          return history.push(`${path}/businessAddress`);

        } else if (isValidGst && showBusinessRegProofHandler()) {
          return history.push(`${path}/selectBusinessRegistrationProof`)
        } else {
          const missingData: any = {}
          if (!gstValues.value) missingData.GSTCertificate_No = false;
          if (!gstValues.valueInfo.trade_name) missingData.trade_name = false;
          if (Object.keys(missingData).length) dispatch(gstNumberMiss(missingData))
          history.push(`${path}/businessGstNumberGet`)
        } setModalOpenHandler(false);

        break;
      case `${path}/businessGstNumberGet`:
        {
          const gstFormVal = businessDetailsVal["BusReg_GSTCert_Img"];
          if ('trade_name' in gstMissingValObj) gstFormVal.valueInfo.trade_name = businessDetailsVal.trade_name.value;
          if ('GSTCertificate_No' in gstMissingValObj) gstFormVal.value = businessDetailsVal.GSTCertificate_No.value;
          sectionpopulatore("businessDetails", gstFormVal, props);
          gstImageAndNumberUpdate(gstFormVal);
          if (showBusinessRegProofHandler()) return history.push(`${path}/selectBusinessRegistrationProof`)

          history.push(`${path}/businessAddress`);
          // else history.push(`${path}/businessPan`);
        }
        break;
      case `${path}/businessPan`:
        let businessPanValues = businessDetailsVal["BusReg_PAN_Img"];
        let panNum = businessDetailsVal.BusReg_PAN_No;
        //pan image update
        // documentProofDataUpdateHandler(instanceID, "BusReg_PAN_Img", businessPanValues, data);
        dispatch(businessApiUpdateValues("BusReg_PAN_Img", imageUpdateFormateHandler(businessPanValues), "String"));
        if (panNum && panNum.value) dispatch(businessApiUpdateValues('BusReg_PAN_No', panNum.value, "String"));

        businessRegDocsInfo({
          registrationNumber: panNum && panNum.value ? panNum.value : "",
          registrationType: businessPanValues["valueInfo"]["regType"],
        });

        history.push(`${path}/MemorandumOfAssociation`);
        break;
      case `${path}/MemorandumOfAssociation`:
        let BusReg_MOA_ImgValue = businessDetailsVal["BusReg_MOA_Img"];
        let BusReg_MOA_NumValue = businessDetailsVal.BusReg_MOA_No || '';
        //memorandom image update
        // documentProofDataUpdateHandler(instanceID, "BusReg_MOA_Img", BusReg_MOA_ImgValue, data);
        dispatch(businessApiUpdateValues("BusReg_MOA_Img", imageUpdateFormateHandler(BusReg_MOA_ImgValue), "String"));
        dispatch(businessApiUpdateValues('BusReg_MOA_No', BusReg_MOA_NumValue.value || '', "String"));

        businessRegDocsInfo({
          registrationNumber: (BusReg_MOA_NumValue && BusReg_MOA_NumValue.value) || '',
          registrationType: BusReg_MOA_ImgValue["valueInfo"]["regType"],
        });

        history.push(`${path}/ArticlesOfAssociation`);
        break;
      case `${path}/ArticlesOfAssociation`:
        let BusReg_AOA_ImgValue = businessDetailsVal["BusReg_AOA_Img"];
        let BusReg_AOA_NumValue = businessDetailsVal["BusReg_AOA_No"] || '';
        //BusReg_AOA_Img image update

        dispatch(businessApiUpdateValues("BusReg_AOA_Img", imageUpdateFormateHandler(BusReg_AOA_ImgValue), "String"));
        dispatch(businessApiUpdateValues('BusReg_AOA_No', BusReg_AOA_NumValue.value || '', "String"));

        businessRegDocsInfo({
          registrationNumber: (BusReg_AOA_NumValue && BusReg_AOA_NumValue.value) || '',
          registrationType: BusReg_AOA_ImgValue["valueInfo"]["regType"],
        });

        history.push(`${path}/CertificationOfAssociation`);
        break;
      case `${path}/CertificationOfAssociation`:
        let BusReg_CIN_ImgValue = businessDetailsVal["BusReg_CIN_Img"];
        let BusReg_CIN_NumValue = businessDetailsVal["BusReg_CIN_No"] || '';
        //  BusReg_CIN_Img image update
        dispatch(businessApiUpdateValues("BusReg_CIN_Img", imageUpdateFormateHandler(BusReg_CIN_ImgValue), "String"));
        dispatch(businessApiUpdateValues('BusReg_CIN_No', BusReg_CIN_NumValue.value || '', "String"));

        businessRegDocsInfo({
          registrationNumber: (BusReg_CIN_NumValue && BusReg_CIN_NumValue.value) || '',
          registrationType: BusReg_CIN_ImgValue["valueInfo"]["regType"],
        });

        history.push(`${path}/resolutionCert`);
        break;
      case `${path}/resolutionCert`:
        let resolutionImg = businessDetailsVal["BusReg_BoardResolution_Img"];
        let resolutionNum = businessDetailsVal["BusReg_BoardResolution_No"] || '';
        dispatch(
          businessApiUpdateValues(
            "BusReg_BoardResolution_Img",
            imageUpdateFormateHandler(resolutionImg),
            "String"
          )
        );
        dispatch(businessApiUpdateValues('BusReg_BoardResolution_No', resolutionNum.value || '', "String"));
        businessRegDocsInfo({
          registrationNumber: (resolutionNum && resolutionNum.value) || "",
          registrationType: resolutionImg["valueInfo"]["regType"],
        });

        history.push("/businessDetails/udhyogRegAvailable");
        break;
      case `${path}/udyogAadhar`:
        //udyogAadhar value
        setModalOpenHandler(true);
        // try {
        //   if (businessDetailsVal && businessDetailsVal[imageVariName]) {
        const response = await udyogValueUpdateHandler(businessDetailsVal, 'udyam')
        if (response) history.push(`${path}/gstProofUpload`);
        setModalOpenHandler(false);

        break;
      case `${path}/udyogAadharNumber`:
        setModalOpenHandler(true);
        // if (businessDetailsVal && businessDetailsVal[imageVariName]) {
        const resposne = await udyogValueUpdateHandler(businessDetailsVal, "udyog")

        if (resposne) history.push(`${path}/gstProofUpload`);
        setModalOpenHandler(false);



        break;
      case `${path}/businessAddress`:
        setModalOpenHandler(true);
        let addressAPi: any = await businessAddressUpdate(BusinessDetailsForm.businessDetails, businesDetailsReduxStore["businessAddressDetails"], instanceID, data);

        //make change to process variabele update  in redux state
        let addressApiVar: any = {}
        Object.keys(addressAPi).map((proceVarName: any) => {
          return addressApiVar[proceVarName] = { value: addressAPi[proceVarName].value, type: 'string', valueInfo: {} }
        });
        dispatch(businessApiUpdateValues('', addressApiVar, ""));
        let businessPan = customeGet(processVariableList, `BusReg_PAN_Img.value`, null);
        const regType = customeGet(businessDetailsVal, `Applicant_BusinessRegProof.value`, null);
        if (regType && !regType.includes('Business Pan')) businessPan = false;
        const gstAvail = customeGet(processVariableList, `Applicant_GSTRegCertPresent.value`, null)

        const getUdyamType = customeGet(businessDetailsVal, 'Applicant_msmeCertType.valueInfo.value', null);
        const addrTypeAvail = (gstAvail && gstAvail.toLowerCase() === 'yes') || (getUdyamType && getUdyamType.toLowerCase() === 'udyam_regNo');
        if (addressAPi) {
          await dispatch(businessApiUpdateValues("Applicant_businessAddrMatch", 'NO', "String"));
          if (businessPan && !addrTypeAvail) history.push(`${path}/selecBusinessAddrProof`);
          else history.push(`${path}/isMatchCurrentBusinessAddress`);
          setModalOpenHandler(false);
        }
        break;
      case `${path}/isMatchCurrentBusinessAddress`:

        // setModalOpenHandler(true);
        // Applicant_businessAddrMatch update
        let Applicant_businessAddrMatchValue = businessDetailsVal["Applicant_businessAddrMatch"]["value"].toUpperCase();


        await dispatch(businessApiUpdateValues("Applicant_businessAddrMatch", Applicant_businessAddrMatchValue, "String"));
        if (Applicant_businessAddrMatchValue === "NO") {
          history.push(`${path}/selecBusinessAddrProof`);
        } else if (Applicant_businessAddrMatchValue === "YES") {


          const getUdyamType = customeGet(businessDetailsVal, 'Applicant_msmeCertType.valueInfo.value', null);
          const gstAvail = customeGet(processVariableList, `Applicant_GSTRegCertPresent.value`, null)

          const gstCheck = gstAvail && gstAvail.toLowerCase() === 'yes' ? true : false

          if (getUdyamType && getUdyamType === 'udyam_regNo' && gstCheck) {
            history.push(`${path}/selectBusinessAddrType`);
            return;
          } else {
            if (gstCheck) await dispatch(businessApiUpdateValues("Applicant_BusinessAddrDocument", 'GST', "String"));
            if (getUdyamType) {
              let msmeType = '';
              if (getUdyamType) msmeType = getUdyamType.includes("Udyam_RegNo") ? 'Udyam' : '';
              if (msmeType) await dispatch(businessApiUpdateValues("Applicant_BusinessAddrDocument", msmeType, "String"));
            }
            specialCaseCheck(businessDetailsVal)
          }
        }

        break;
      case `${path}/selectBusinessAddrType`: {
        const data = BusinessDetailsForm.businessDetails.Applicant_BusinessAddrDocument.valueInfo.value;
        await dispatch(businessApiUpdateValues("Applicant_BusinessAddrDocument", data, "String"));
        specialCaseCheck(businessDetailsVal)

        break;
      }
      case `${path}/selectAddrDoc`:
        {
          if (specialCase) history.push(`${path}/specialBusinessTypeCertificate`);
          else history.push(`${path}/confirmDeclaredVintage`)
          break;
        }

      case `${path}/confirmDeclaredVintage`:
        const registerVintage = getFieldValues(BusinessDetailsForm.businessDetails, 'businessRegisterationProvideVintage')
        dispatch(businessApiUpdateValues('', { businessRegisterationProvideVintage: { value: registerVintage.toUpperCase(), type: "String", valueInfo: {} } }, ''))

        if (registerVintage.toLowerCase() === 'no') return history.push(`${path}/vintageProof`)
        history.push(`${path}/businessPermisesPhoto`)
        break;
      case `${path}/vintageProof`:
        const vintagePrfInitiate = getFieldValues(BusinessDetailsForm.businessDetails, 'businessVintageProofDocumentInitiation')
        dispatch(businessApiUpdateValues('', { businessVintageProofDocumentInitiation: { value: vintagePrfInitiate, type: "String", valueInfo: {} } }, ''))

        if (vintagePrfInitiate !== "dontHaveVintageProof") return history.push(`${path}/vintageProofDoc`)
        history.push(kycOnProgessPath);
        setbuttonDisabled(true)
        completeHandlerFnCall(businessDetailsVal)
        break;
      case `${path}/vintageProofDoc`:

        const vintageProofType = getFieldValues(BusinessDetailsForm.businessDetails, 'businessVintageProofDocumentInitiation');
        const vintageProofData = BusinessVintageProofs.find((Item) => vintageProofType === Item.value);
        const vintageDocName = `${vintageProofData?.ImgParam}Initiation`;
        const imageUrl = imageUpdateFormateHandler(BusinessDetailsForm.businessDetails[vintageDocName])
        dispatch(businessApiUpdateValues('', { [vintageDocName]: { value: imageUrl, type: "String", valueInfo: {} } }, ''))
        history.push(`${path}/businessPermisesPhoto`)

        // history.push(kycOnProgessPath);
        // setbuttonDisabled(true)
        // completeHandlerFnCall(businessDetailsVal)
        break;
      case `${path}/businessPermisesPhoto`:
        const permisPicUrl = imageUpdateFormateHandler(BusinessDetailsForm.businessDetails.Business_photo)
        const locationInfo: any = await findLocality();
        const addrObj = { address: locationInfo.display_name, created_date: formatDateImgUpdate(new Date()), latitude: locationInfo?.lat, longitude: locationInfo?.lon }
        dispatch(businessApiUpdateValues('', {
          Business_photo_Meta: { value: JSON.stringify(addrObj), type: "string", valueInfo: {} },
          Business_photo: { value: permisPicUrl, type: "String", valueInfo: {} }
        }, ''));
        history.push(kycOnProgessPath);
        setbuttonDisabled(true)
        completeHandlerFnCall(businessDetailsVal)
        break;
      case `${path}/apiFailed`:
        history.push(kycOnProgessPath);
        setbuttonDisabled(true)
        completeHandlerFnCall(businessDetailsVal)
        break;
      case `${path}/selecBusinessAddrProof`:
        //Applicant_BusinessAddrProof
        let Applicant_BusinessAddrProofValue = getFieldValues(businessDetailsVal, "Applicant_BusinessAddrProof");
        let appBusAddrProofValInfo = customeGet(businessDetailsVal, "Applicant_BusinessAddrProof.valueInfo.value", null);
        if (Applicant_BusinessAddrProofValue === 'BV018') {
          rejectApplication('doNotHave', 'address proof document  not available');
          return;
        }

        dispatch(businessApiUpdateValues("Applicant_BusinessAddrProof", appBusAddrProofValInfo, "String"));

        history.push(`${path}/businessAddressProofDocs`);
        break;
      case `${path}/businessAddressProofDocs`:
        // setModalOpenHandler(true);
        let Applicant_BusinessAddrProofUploaderValue = businessDetailsVal.Applicant_BusinessAddrProof.valueInfo.value;

        // let businessAddressDoc = businessAddressProofDocs.find((v:any)=> v.code.addr == Applicant_BusinessAddrProofUploaderValue)["name"];
        let businessAddressDoc =
          businessAddressProofDocs[Applicant_BusinessAddrProofUploaderValue]["name"];
        let addressProofDocValues = businessDetailsVal[businessAddressDoc];

        await dispatch(businessApiUpdateValues(businessAddressDoc, imageUpdateFormateHandler(addressProofDocValues), "String"));

        await businessRegDocsInfo({
          registrationNumber: "",
          registrationType: addressProofDocValues["valueInfo"]["regType"],
        });

        if (specialCase) history.push(`${path}/specialBusinessTypeCertificate`);
        else history.push(`${path}/confirmDeclaredVintage`)



        break;

      case `${path}/partnerShipDeed`:
        let partnerShipDeepVal = businessDetailsVal["BusReg_partnerShipDeed_Img"];

        await dispatch(
          businessApiUpdateValues(
            "BusReg_partnerShipDeed_Img",
            imageUpdateFormateHandler(partnerShipDeepVal),
            "String"
          )
        );
        dispatch(businessApiUpdateValues('Applicant_partnerDeedPresent', 'YES', 'String'))
        await businessRegDocsInfo({
          registrationNumber: "",
          registrationType: partnerShipDeepVal["valueInfo"]["regType"],
        });
        // new brd chagnes
        history.push("/businessDetails/udhyogRegAvailable")
        // history.push(`${path}/selectBusinessRegistrationProof`);
        break;
      case `${path}/specialBusinessTypeCertificate`:
        setModalOpenHandler(false);
        let specialBusinessTypeImage = businessDetailsVal["Applicant_sectorAddProof"];
        await dispatch(businessApiUpdateValues("Applicant_sectorAddProofImg", imageUpdateFormateHandler(specialBusinessTypeImage), "String"));
        await dispatch(businessApiUpdateValues("Applicant_OtherBusRegProof", specialCase, "String"));
        await dispatch(businessApiUpdateValues("Applicant_BusinessRegAddKyc", specialCase, "String"));



        await businessRegDocsInfo({
          registrationNumber: "",
          registrationType: specialBusinessTypeImage["valueInfo"]["regType"],
        });
        history.push(`${path}/confirmDeclaredVintage`)


        break;
      case kycOnProgessPath:

        history.push(kycFailPath);

        break;

      case kycFailPath:
        if (reviewApi) history.push(`${path}/businessCompletionDetails`);
        else history.go(-2)
        break;
      case `${path}/businessCompletionDetails`:
        dispatch(eligibilityProcessVarUpdate("stageTimestamp", updateStageTimeStamp(processVariableUpdateList, "Document Upload")));
        history.push("/incomeVerification");
        break;
      default:
        history.push(`${path}`);
        break;
    }
  };



  //special case and complete handler 
  async function specialCaseCheck(businessDetailsVal: any) {
    if (specialCase) history.push(`${path}/specialBusinessTypeCertificate`);
    else history.push(`${path}/confirmDeclaredVintage`)
  }


  ///if required document is not available then reject this application ;
  async function rejectApplication(idProof: string, rejectReson: string) {
    //if document proof do not have then will reject the application 
    if (idProof === 'doNotHave') {
      setModalOpenHandler(true);
      const businessName = processVariableUpdateList && processVariableUpdateList.eligibile_BusinessName.value;
      const response = await rejectAppWhenDocNotHave('doNotHave', rejectReson, "Business Screening", loginRegStateValues, businessName, history,)
      if (response) setModalOpenHandler(false);
      return;


    } return true

  }


  async function completeHandlerFnCall(businessDetailsVal: any) {
    let businessComplete = await businessDetailsCompleteHandler(businessDetailsVal);
    if (businessComplete === 'Rejected') { history.push('/businessScreeningFails'); setbuttonDisabled(false); return }
    if (businessComplete === 'existing') return;
    if (businessComplete && businessComplete !== 'businessDetailsFailed') {
      setbuttonDisabled(false);

      setModalOpenHandler(false);
      history.push(kycFailPath);
    } else {

      setModalOpenHandler(false);
      setbuttonDisabled(false)
      if (businessComplete === 'businessDetailsFailed') history.push('/businessScreeningFails')
      else history.push(`${path}/apiFailed`)

    }
  };

  const handleBusFlagsData = async (businessScreenRes: any, custType: any, formValues: any) => {
    // let { formValues, fieldPopulator } = 
    let customerScreenResult = getFieldValues(formValues, `${custType}_customerScreenResult`, 'JSONString');
    let screenResultVar: any = {
      "error_response_code": "NA",
      "hervikas_discount": customeGet(businessScreenRes, 'data.hervikas_discount', '') ? customeGet(businessScreenRes, 'data.hervikas_discount', '') : 0,
      "hervikas_flag": customeGet(businessScreenRes, 'data.hervikas_flag', ''),
      "highmark_loan_details": customeGet(customerScreenResult, 'highmark_loan_details', []),
      "loan_amount": customeGet(customerScreenResult, 'loan_amount', ''),
      "message": customeGet(businessScreenRes, 'data.reason', ''),
      "screening_status": customeGet(businessScreenRes, 'data.application_status', '')
    }
    dispatch(businessApiUpdateValues('ScreeningCust_Result', JSON.stringify(screenResultVar), 'string'));
    dispatch(businessApiUpdateValues(`${custType}_bureauReportId`, customeGet(businessScreenRes, 'data.crif.reportId', ''), 'String'));
  }


  async function getBureaueBusHandler(wholeData: any, custType: string) {
    let processVariablesList: any = {}
    // dispatch(businessApiUpdateValues('', sherlockStoreData, '',))
    try {
      const variable = {
        ...processVariableUpdateList,
        ...mainApplicantProcessVarList,
        ...wholeData,
        ...businesDetailsReduxStore.businessDetailsProcessVarList
      };
      const businessScreenRes = await getBureaueBusResp(variable, 'Applicant');
      if (!businessScreenRes || (!businessScreenRes.status && !businessScreenRes.data)) { throw new Error(businessScreenRes.message ? businessScreenRes.message : "") }
      processVariablesList[`${custType}_businessScreenResult`] = { type: 'String', value: JSON.stringify(businessScreenRes.data) };
      const apiStatus = customeGet(businessScreenRes, 'data.application_status', null);
      if (!businessScreenRes.status && apiStatus === 'hold') { throw new Error(businessScreenRes.data.reason ? businessScreenRes.data.reason : "") }
      if (!businessScreenRes.status && apiStatus === 'reject') {
        // return 'Rejected';
        processVariablesList["Rejected"] = { type: "String", value: "true" };
        processVariablesList["RejectStage"] = { type: "String", value: customeGet(wholeData, 'currentStage.value', null) };
        processVariablesList["RejectStageReporting"] = { type: "String", value: customeGet(wholeData, 'currentStage.value', null) };
        processVariablesList["RejectedDate"] = { type: "String", value: new Date() };
        processVariablesList["ApplicationStatus"] = { type: "String", value: "Rejected" };
        processVariablesList["ApplicationRejectedBy"] = { type: "String", value: "Auto" };
        processVariablesList['RejectReasonObject'] = { type: 'String', value: JSON.stringify({ 'report_error_message': customeGet(businessScreenRes, 'data.reason', null), 'report_error_obj': businessScreenRes.data }) };

        dispatch(businessApiUpdateValues('', processVariablesList, ''));
        await allProcessVarUpdateHandler(instanceID, { ...processVariablesList });
        return 'Rejected';
        // customEventLogger("loanApplicationStatus", this.props.formValues, this.props);
        // dataPushtoDW(this.props.formValues); throw new Error(businessScreenRes.data.reason ? businessScreenRes.data.reason : "");
      }
      const reportId = customeGet(businessScreenRes, 'data.crif.reportId', null)
      await handleBusFlagsData(businessScreenRes, custType, variable);
      if (!businessScreenRes.status && reportId) {
        await handleBusFlagsData(businessScreenRes, custType, variable);
        throw new Error('unable to get the report.')
      }

      if (businessScreenRes.status) {
        if (apiStatus === 'accept' && !getFieldValues(variable, 'ScreeningCust_Result')) { await handleBusFlagsData(businessScreenRes, custType, variable); }
        processVariablesList['screeningCust_Status'] = { type: 'String', value: 'TRUE' };
        processVariablesList['processDocumentUpload'] = { type: 'Boolean', value: true };
        processVariablesList[`${custType}_commercialCibilGenerated`] = { type: 'Boolean', value: true };
        processVariablesList[`${custType}_bureauReportId`] = { type: 'String', value: '' };
        dispatch(businessApiUpdateValues('', processVariablesList, ''))
        return true;
      }

    } catch (error) {
      // this.set_Error_Msg_State('Business Screening Review', error && error.message ? error.message : error);
      processVariablesList['screeningCust_Status'] = { type: 'String', value: 'FALSE' };
      processVariablesList['processDocumentUpload'] = { type: 'Boolean', value: false };
      processVariablesList['screeningErrorPresent'] = { type: 'String', value: error.message ? error.message : JSON.stringify(error) };
      dispatch(businessApiUpdateValues('', processVariablesList, ''))
      return false;
    }
  }


  async function businessDetailsCompleteHandler(businessDetailsVal: any) {
    // const getloanType = customeGet(processVariableUpdateList, 'customer_productType.value', 'ltl')
    // const findFlow = getloanType && getloanType.toLowerCase();

    try {






      let wholeData: any = businesDetailsReduxStore.allProcVarialbes;
      const getExitData = await api.get(getAllValuesForParticularInstance(instanceID));
      const allProcVar = discondinueCustomerData ? { ...discondinueCustomerData, ...getExitData.data } : wholeData ? { ...getExitData.data, ...wholeData } : getExitData;
      if (!wholeData) { dispatch(updateAllVariables(allProcVar.data ? allProcVar.data : allProcVar)); wholeData = allProcVar?.data || allProcVar }



      const updateedValList = {
        ...processVariableUpdateList,
        ...mainApplicantProcessVarList,
        ...wholeData,
        ...businesDetailsReduxStore.businessDetailsProcessVarList
      };
      const businessKycHandler = await businessDedupeKyc(updateedValList);
      serviceApi.post(pushDataDW, { ...updateedValList, ...getExitData.data });
      if (businessKycHandler === 'existing') return 'existing';
      if(!businessKycHandler)return null;

      //b18 handler 
      const maualCheck = await manualCheckRequiredHandler();
      if (maualCheck) {
        if (businessDetailsVal["BusReg_GSTCert_Img"]) {
          let gstNumber = businessDetailsVal["BusReg_GSTCert_Img"]["value"];
          let gstVerifyResp = await serviceApi.post(gstVerifyApi, { gstin: gstNumber, });
          const respnse = !gstVerifyResp || !gstVerifyResp.status ? false : true;
          ['applicant_GSTVerified_Resp', 'manualCheck_Required'].map((value) => dispatch(businessApiUpdateValues(gstVerifyResp, respnse, "Boolean")));
        }
      }


      const bureauResp = await getBureaueBusHandler(wholeData, 'Applicant');
      if (bureauResp && bureauResp === 'Rejected') return 'Rejected';
      if (!bureauResp) return false;

      if (businessKycHandler && businessKycHandler !== 'apiFailed') {
        let businessCompleteTime = new Date().toLocaleString()
        let { stepOne } = taskCompletionStep
        taskStepCompleteStatus("stepTwo", { value: 1, data: businessCompleteTime, });
        dispatch(businessApiUpdateValues('taskCompletionStatus', JSON.stringify({ eligibilityCheck: stepOne.data, KycVerification: businessCompleteTime }), 'String'));
        // screeingStatusActionCreator(screenSecResp.data)
        screeingStatusActionCreator(bureauResp)
        dispatch(businessApiUpdateValues('businessBureauStatus', true))
        return true;


      } return false;
    } catch (error) {
      console.log(error, 'business complete error msg')
      message.info('Something Went Wrong!')
      return false;
    }
  }






  //udyog aadhar nubmer and registration number value update handler 
  async function udyogValueUpdateHandler(businessDetailsVal: any, imgType = 'udyog') {
    let udyogAadharVal = businessDetailsVal[imageVariName];
    if (imgType === 'udyam') {
      const resp: any = await udyamValidationHandler(businessDetailsVal, "Business Screening");
      if (resp === 'false') return false;
      if (resp === 'apiFailed') {
        await valueUpdateHandler(dispatch, businessApiUpdateValues, 'UDYOG', resp)
      } else {

        await valueUpdateHandler(dispatch, businessApiUpdateValues, 'UDYOG', resp)
        await nameSimilarityUpdateHandler({ name1: resp.data.tradeNam, name2: eligibile_BusinessName.value, type: "entity", }, dispatch, businessApiUpdateValues, 'UDYOG')
      }

    }
    // udyog aadhar image udpate
    // documentProofDataUpdateHandler(  instanceID,"imageVariName",udyogAadharVal,data );
    dispatch(businessApiUpdateValues(imageVariName, imageUpdateFormateHandler(udyogAadharVal), "String"));

    if (businessDetailsVal["Applicant_UdhyamRegNo"] && businessDetailsVal["Applicant_UdhyamRegNo"]['value']) {
      let udyogRegNum = businessDetailsVal["Applicant_UdhyamRegNo"]['value']
      businessRegDocsInfo({ registrationNumber: udyogRegNum, registrationType: 'Udyam Reg No' });
      dispatch(businessApiUpdateValues("Applicant_UdhyamRegNo", udyogRegNum, "String"))
      // dispatch(businessApiUpdateValues('Applicant_msmeCertType', "Udyam_RegNo", "String"))


    }
    if (customeGet(businessDetailsVal, 'Applicant_UdyamAcknowledgmentNo.value', null) && businessDetailsVal[imageVariName]) {

      let udyogAadharNumVal = businessDetailsVal["Applicant_UdyamAcknowledgmentNo"]["value"];
      dispatch(businessApiUpdateValues("Applicant_UdyamAcknowledgmentNo", udyogAadharNumVal, "String"))
      // dispatch(businessApiUpdateValues("Applicant_msmeCertType", 'Udyog_AadhaarNo', "String"))
      // businessRegDocsInfo({ registrationNumber: udyogAadharNumVal, registrationType: 'Udyog Aadhaar No', });
    }

    const deletionList = [];
    if (pathname === `${path}/udyogAadhar`) deletionList.push('Applicant_UdyamAcknowledgmentNo', 'Applicant_UdyamAcknowledgmentImg')
    else deletionList.push('Applicant_UdhyamRegNo', 'Applicant_Udyam_RegNo_Img')
    await allProcessVarUpdateHandler(instanceID, deletionList, true);
    dispatch(businessApiUpdateValues('currentStage', 'Business Screening', 'String', deletionList));
    dispatch(eligibilityProcessVarUpdate('currentStage', 'Business Screening'))

    dispatch(globalCurrentStage("Business Screening"));

    return true
  }



  // gst related values update

  function gstImageAndNumberUpdate(gstValues: any) {
    try {
      //gst image  update
      // documentProofDataUpdateHandler(instanceID, "BusReg_GSTCert_Img", gstValues, data);
      dispatch(
        businessApiUpdateValues(
          "BusReg_GSTCert_Img",
          imageUpdateFormateHandler(gstValues),
          "String"
        )
      );

      businessRegDocsInfo({
        registrationNumber: gstValues["value"],
        registrationType: gstValues["valueInfo"]["regType"],
      });

      //gst number update
      // processVariableUpdate(instanceID, "GSTCertificate_No", gstValues["value"], data);
      dispatch(businessApiUpdateValues("GSTCertificate_No", gstValues["value"], "String"));

      return true;
    } catch (error) {
      return false;
    }
  }


  // *******************************
  // business kyc check
  async function businessDedupeKyc(allFormVal: object): Promise<any> {
    // const appId = eligbilityContainerState.applicationId ? eligbilityContainerState.applicationId : eligbilityContainerState.processVariableUpdateList.value;
    // const getIdProofNum = await gettingIdProofNumber('Applicant', mainApplicantProcessVarList, processVariableList);
    // const result = await businessDedupeCheck({ ...getIdProofNum, "application_id": appId });
    // if (!result) { return 'apiFailed' }
    // if (result && result.body.existing_customer === 'true') {
    //   //new flow switched to existing flow

    //   const deletionResp = await variableDeletion(instanceID);
    //   if (!deletionResp) {
    //     message.info('Something went wrong, please try again');
    //     setModalOpenHandler(false)
    //   } else {
    //     history.push('/existingCustomerMsg');
    //     window.addEventListener("popstate", () => { history.go(1); });
    //     window.history.pushState(null, '', window.location.href);
    //     window.history.pushState(null, '', window.location.href);
    //     let formNames = ['eligibilityCheck', 'mainApplicant', 'coApplicant', 'BusinessDetails']
    //     switchToExistingCustomer(dispatch, resetLogRegStateAction, resetMainAppstateVal, resetEligibilityStateValue, resetCoAppStateVal, resetBusinessDetails)
    //     resetFormValue(dispatch, reset, formNames);
    //     dispatch(customEventLoggerUpdate({ ...customeEventData, customerType: 'Existing' }))
    //     // history.push("/contactUs-kinaraExistingCustomer");
    //     return 'existing'
    //   }
    //   return false;
    // } else {

    //   const data: any = await businesUrnDedupe(result.body, 'business');
    //   if (data === 'apiFailed') { return false }
    //   if (data === 'emptyData') {
    //     return true;
    //   } else {
    //     // const urnData = await reduxPayload('Applicant_existCustUrnData', JSON.stringify(data[0]), 'Json');
    //     if (data && Array.isArray(data) && data[0]) {
    //       const { applicantDetails, coApplicantDetails, ...rest } = data[0]
    //       dispatch(businessApiUpdateValues('Applicant_existBusUrnData', JSON.stringify(rest), 'Json'))
    //     }
    //   }
    //   // Applicant_existCustUrnData,
    // }
    // dispatch(businessApiUpdateValues('Applicant_dedupeKycBusiness_Resp', JSON.stringify(result), 'String'))
    // return true;
    let reduxPayload: any = {}
    function fieldPopulator(key: string, value: any) {
      reduxPayload[key] = value;
    }
    try {
      let firstHit_resp: any = await leadFirstHit({ formValues: allFormVal, custType: "Applicant", entity: "Business" });
      if (!firstHit_resp || !firstHit_resp.status) {
        let errorObj: any = getApiErrorResponse(firstHit_resp);
        if (errorObj.flag === 'reject') {
          fieldPopulator("Rejected", { type: "String", value: "true" }); fieldPopulator("RejectStage", { type: "String", value: customeGet(allFormVal, 'currentStage.value', '') });
          fieldPopulator("RejectStageReporting", { type: "String", value: customeGet(allFormVal, 'currentStage.value', '') }); fieldPopulator("RejectedDate", { type: "String", value: new Date() });
          fieldPopulator("ApplicationStatus", { type: "String", value: "Rejected" }); fieldPopulator("ApplicationRejectedBy", { type: "String", value: "Auto" });
          fieldPopulator('RejectReasonObject', { type: 'String', value: JSON.stringify({ 'report_error_message': errorObj.errorMessage, error_response_code: errorObj.code, 'report_error_obj': errorObj }) });
          // customEventLogger("loanApplicationStatus", this.props.formValues, this.props);
          // dataPushtoDW(this.props.formValues);
        }
        throw new Error(errorObj.errorUiMsg ? errorObj.errorUiMsg : "Lead creation api failed. Please try again later.")
      }

      if ((!businessDetialsExistingVal) && customeGet(firstHit_resp, 'data.stage', '') === 'FirstHit' && customeGet(firstHit_resp, 'data.customerStatus', '') === 'Existing') {
  
        return 'existing';
      } else if ((!businessDetialsExistingVal) && customeGet(firstHit_resp, 'data.stage', '') !== 'FirstHit' && customeGet(firstHit_resp, 'data.customerStatus', '') === 'Existing') {
        throw new Error('Unable to Verify. Please try again later.')
      }


      fieldPopulator(`Applicant_Business_firstHitResp`, { type: "Json", value: JSON.stringify(firstHit_resp.data) });
      fieldPopulator(`Applicant_busEntityId`, { type: "String", value: getEntityId(firstHit_resp, 'business') });
      fieldPopulator(`Applicant_kycsBusDedupeVerified`, { type: 'Boolean', value: false });
      dispatch(businessApiUpdateValues('', reduxPayload, ''))

      message.success("Dedupe Check -Kyc dedupe check success.");
      return true;
    } catch (error) {
      console.log(error);
      fieldPopulator(`Applicant_kycsBusDedupeVerified`, { type: 'Boolean', value: false });
      message.error(error && error.message ? error.message : error);
      dispatch(businessApiUpdateValues('', reduxPayload, ''))
      return false;
    }



  }
  // *******************************



  //mainual check required handler

  const manualCheckRequiredHandler = async () => {
    let businessDetailsValues = BusinessDetailsForm.businessDetails;
    let isRequiredManualCheck = [],
      processVarUpdate = [];

    if (businessDetailsValues["BusReg_GSTCert_Img"]) {
      let gstNameMismatchVal =
        businessDetailsValues["BusReg_GSTCert_Img"]["valueInfo"]["trade_name"];
      let gstNumber = businessDetailsValues["BusReg_GSTCert_Img"]["value"];

      let entityNameSimilarityResp = await nameSimilarityCheck({
        name1: gstNameMismatchVal,
        name2: eligibile_BusinessName.value,
        type: "entity",
      });
      // console.log(entityNameSimilarityResp,'########')
      isRequiredManualCheck.push(
        entityNameSimilarityResp.data ? entityNameSimilarityResp.data.result : entityNameSimilarityResp.status
      );
      //process var


      const GstVerifyResult = entityNameSimilarityResp.data ? entityNameSimilarityResp.data.result : entityNameSimilarityResp.status;

      dispatch(businessApiUpdateValues("Applicant_GST_NameMatched", GstVerifyResult, 'Boolean'))
      dispatch(businessApiUpdateValues("applicant_GST_AddInfoResp", JSON.stringify({ tradeName: gstNumber, ctb: businessType }), 'string'))
      dispatch(businessApiUpdateValues("Applicant_GSTBusiness_NameVerified", GstVerifyResult, 'Boolean'))
      dispatch(businessApiUpdateValues("Applicant_GST_DocVerified", GstVerifyResult, 'Boolean'))
      dispatch(businessApiUpdateValues("Applicant_GSTBusiness_ErrorMsg", entityNameSimilarityResp.message, 'string'))
      let gstNameMisMatch = await processVariableUpdate(instanceID, "Applicant_GST_NameMatched", GstVerifyResult, data, "boolean");
      processVariableUpdate(instanceID, "Applicant_GST_DocVerified", GstVerifyResult, data, "boolean");
      let gstAddInfo = await processVariableUpdate(
        instanceID,
        "applicant_GST_AddInfoResp",
        JSON.stringify({ tradeName: gstNumber, ctb: businessType }),
        data
      ),
        gstNameVeriyf = await processVariableUpdate(instanceID, "Applicant_GSTBusiness_NameVerified", GstVerifyResult, data, "boolean"),
        gstErrorMsg = await processVariableUpdate(
          instanceID,
          "Applicant_GSTBusiness_ErrorMsg",
          entityNameSimilarityResp.message,
          data
        );
      processVarUpdate.push(gstErrorMsg, gstNameVeriyf, gstAddInfo, gstNameMisMatch);
    }

    let b18Flow = isRequiredManualCheck.includes(false) ? true : false;

    //b18 flow check
    if (!processVarUpdate.includes(false)) {
      if (!processVariableList.hasOwnProperty('manualCheck_Required') || !processVariableList.manualCheck_Required.value) {
        await dispatch(businessApiUpdateValues("manualCheck_Required", b18Flow, 'boolean'))
      }


      return true;
    } else return false;
  };

  //tootl tip msg

  let businessToolTipMsg: any;
  let isValidUdyogPage = BusinessDetailsForm && BusinessDetailsForm.businessDetails;
  const udyogAadharToolTip = [`${path}/udyogAadharNumber`, `${path}/udyogAadhar`]
  if (udyogAadharToolTip.includes(pathname) && (!isValidUdyogPage || (!isValidUdyogPage["Applicant_UdyogAadhaarNo"] && !isValidUdyogPage[imageVariName]))) {
    // businessToolTipMsg = udyogAdhaar;
  } else businessToolTipMsg = ''

  //title
  switch (pathname) {
    case path:
      pageTitles = docuList;
      break;
    case kycOnProgessPath:
      pageTitles = kycVerification;
      break;
    case kycFailPath:
      pageTitles = customeGet(businessDetailsSuccessStatus, 'data.screening_status', '') === "success" || customeGet(processVariableList, `businessBureauStatus.value`, null) ? kycComplete : kycFail;
      if (businessDetialsExistingVal && businessDetialsExistingVal.hasOwnProperty('applicantDetails')) pageTitles = kycComplete;

      break;
    case '/businessDetails/businessCompletionDetails':
      pageTitles = progressUpdate
      break;
    case '/businessDetails/rejected':
      pageTitles = 'Application Rejected'
      break;
    default:
      pageTitles = businessDetail;
      break;
  }

  let hideStatusBar = parseInt(statusRng) > 100 ? "next_button_hide" : "";
  let noneValue;
  if (pathname === kycFailPath || pathname == '/businessDetails/apiFailed') noneValue = true

  let { retry, nextButton } = useMainApplicantMapingValues();
  let nextBtnValue;
  if (pathname === `${path}/apiFailed`) {
    nextBtnValue = retry;
  } else {
    nextBtnValue = nextButton;
  }

  const businessDetailsBackHandler = () => {
    let currenPath = pathname;
    if (currenPath === "/businessDetails") {
      let { Co_Applicant_Count, No_Of_Partner } = mainApplicantProcessVarList ? mainApplicantProcessVarList : discondinueCustomerData;
      let getLastArray
      if (Co_Applicant_Count['value'] && parseInt(No_Of_Partner['value'])) {
        getLastArray = coAppPathNames[`CoApp${Co_Applicant_Count['value']}`];
        if (getLastArray && getLastArray.length) history.push(getLastArray[getLastArray.length - 1]);
        else history.goBack();
      } else {
        let pathIndex = currentPathArray.findIndex((value: any) => value === currenPath);
        if (pathIndex > -1) history.push(`${currentPathArray[pathIndex - 1]}`);
        else history.goBack();
      }
    } else {
      let pathIndex = currentPathArray.findIndex((value: any) => value === currenPath);
      if (pathIndex > -1) history.push(`${currentPathArray[pathIndex - 1]}`);
      else history.goBack();
    }
  }
  //udyog Applicant_udhyogRegAvailable check available or not 
  function udyogRegAvailable({ variable, deleteVariables, labelOne, labelTwo, data, sizeCard }: {
    variable: string,
    deleteVariables: string[],
    labelOne?: string,
    labelTwo?: string
    data?: any[],
    sizeCard?: string
  }) {
    return {
      name: variable,
      data: data || yesNoData,
      sizeCard: sizeCard || 'xs-card',
      labelTwo: labelTwo,
      labelOne: labelOne,
      callBackHandler: () => { deleteFormVal({ variable: deleteVariables }) },
      centerAlign: true,
      spaceBetween: false,
    }
  }

  //udyog Applicant_udhyogRegAvailable check available or not 
  async function msmeCertType() {
    return new Promise((resolve, reject) => {

      getMdmDatas({ name: 'a8RegistrationaType', "query_type": "REGISTRATION TYPE" }).then(response => {

        const msmeData = response.filter((item: { label: string, value: string }) => ['RT029', 'RT030'].includes(item.value))
        // mdmData ||

        resolve({
          name: 'Applicant_msmeCertType',
          data: msmeData || [
            { label: 'Udyam Registration', value: 'Udyam_RegNo' },
            { label: 'Udyog Aadhaar', value: 'Udyog_AadhaarNo' },
          ],
          sizeCard: 'md-card',
          labelTwo: udyogDocType,
          labelOne: '',
          callBackHandler: () => {
            const variables: Array<string> = ['Applicant_UdhyamRegNo', 'Applicant_UdyamAcknowledgmentNo', `Applicant_Udyam_RegNo_Img`, `Applicant_UdyamAcknowledgmentImg`]
            deleteFormVal({ variable: variables })
          },
          centerAlign: true,
          spaceBetween: false,
        })
      })
    })
  }

  //delete form value
  function deleteFormVal({ variable = [] }: { variable: Array<string> }) {
    variable.forEach(item => BusinessDetailsForm && BusinessDetailsForm.businessDetails && delete BusinessDetailsForm.businessDetails[item])
  }

  const customeBtnState = ['/businessDetails/udhyogRegAvailable', `${path}/msmeCertType`, `${path}/confirmDeclaredVintage`, `${path}/vintageProof`, `${path}/vintageProofDoc`, `${path}/businessPermisesPhoto`].includes(pathname)
  async function msmeLinkcallBackHandler() {
    const linkSendToMb = await udyogAadharlink({ type: modalChildren.type, mobileNumber });
    if (linkSendToMb && linkSendToMb.status) {
      setmodalChildren((prevState) => {
        return {
          ...prevState,
          isOpen: false,
        }
      })
      setModalOpenHandler(false)
    }
  }
  return (<>
    <Header title={pageTitles} phoneICon={true} />
    <div>
      <div className="document_container isSliderTopTrue">
        <div className={`status_slider_top`} id={`${hideStatusBar}`} style={{ display: noneValue ? 'none' : '' }}>
          <SliderStatus step={5} value={statusRng} />
        </div>
        <form>
          <FormSection name="businessDetails">
            <Switch>
              <Route exact path={"/businessDetails"} render={() => <BusinessDocumentList BusinessType={businessType} />} />
              <Route exact path={[`${path}/RegistrationProof-forAddr`, `${path}/selectBusinessRegistrationProof`]} render={() => <SelectBusinessRegistrationProof businessType={businessType} />} />
              <Route exact path={[`${path}/businessDocsUpload-addrProofDoc`, `${path}/businessDocsUpload`]} component={BusinessDocsUploader} />
              <Route exact path={`${path}/businessRegisterProof`} component={BusinessRegisterProof} />
              <Route
                exact
                path={`${path}/gstProofUpload`}
                render={() => <BusinessRegisterProof parentProps={props} flowType={businessType} doccumentType={"GST_Certificate"} />}
              />
              <Route
                exact
                path={`${path}/businessPan`}
                render={() => <BusinessRegisterProof doccumentType={"Business_Pan"} />}
              />
              <Route
                exact
                path={`${path}/MemorandumOfAssociation`}
                render={() => (
                  <BusinessRegisterProof doccumentType={"Memorandum_of_Association"} />
                )}
              />
              <Route
                exact
                path={`${path}/ArticlesOfAssociation`}
                render={() => <BusinessRegisterProof doccumentType={"Articles_of_Association"} />}
              />
              <Route
                exact
                path={`${path}/CertificationOfAssociation`}
                render={() => (
                  <BusinessRegisterProof doccumentType={"Certification_of_Incorporation"} />
                )}
              />
              <Route
                exact
                path={`${path}/rejected`}
                render={() => (
                  <KycSuccessAndFailure apiFailed={"Rejected"} />
                )}
              />

              <Route
                exact
                path={`${path}/resolutionCert`}
                render={() => (
                  <BusinessRegisterProof doccumentType={"BoardResolution_Certificate"} />
                )}
              />
              <Route
                exact
                path={`${path}/partnerShipDeed`}
                render={() => (
                  <BusinessRegisterProof doccumentType={"BusReg_partnerShipDeed_Img"} />
                )}
              />
              <Route exact path={`${path}/udhyogRegAvailable`} render={() => {
                const nameObj: any = udyogRegAvailable({
                  labelOne: '', labelTwo: isUdyamDataAvail,
                  variable: 'Applicant_udhyogRegAvailable', deleteVariables: ['Applicant_msmeCertType']
                })
                updateFooter({ variableList: [nameObj.name] });
                return cardComponent(nameObj)
              }
              } />
              <Route exact path={`${path}/confirmDeclaredVintage`} render={() => {
                const vintageNameObj: any = udyogRegAvailable({
                  labelOne: ' ', labelTwo: vintageDeclaration.vintageDeclarationAvail,
                  variable: 'businessRegisterationProvideVintage', deleteVariables: ['']
                })
                updateFooter({ variableList: [vintageNameObj.name] });
                return cardComponent(vintageNameObj)
              }
              } />
              <Route exact path={`${path}/vintageProof`} render={() => {
                const vintageNameObj: any = udyogRegAvailable({
                  data: BusinessVintageProofs,
                  sizeCard: 'lg-card',
                  labelOne: '', labelTwo: vintageDeclaration.vintageProof,
                  variable: 'businessVintageProofDocumentInitiation', deleteVariables: [...BusinessVintageProofs.map(value => `${value.ImgParam}Initiation`)]
                })
                updateFooter({ variableList: [vintageNameObj.name] });
                return cardComponent(vintageNameObj)
              }
              } />
              <Route exact path={`${path}/vintageProofDoc`} render={() => {
                const vintageProofType = getFieldValues(BusinessDetailsForm.businessDetails, 'businessVintageProofDocumentInitiation');
                const vintageProofData = BusinessVintageProofs.find((Item) => vintageProofType === Item.value);
                const vintageDocName = `${vintageProofData?.ImgParam}Initiation`
                const vintageDocLabel = vintageProofData?.label;
                updateFooter({ variableList: [vintageDocName] });
                return uploaderComponent({
                  labelOne: '', labelTwo: vintageDocLabel, name: vintageDocName, type: "withoutParser", sizeCard: "lg-card"
                })
              }
              } />
              <Route exact path={`${path}/businessPermisesPhoto`} render={() => {

                const vintageDocName = `Business_photo`
                const vintageDocLabel = businessPermisesPic;
                updateFooter({ variableList: [vintageDocName] });
                return uploaderComponent({
                  labelOne: '', labelTwo: vintageDocLabel, name: vintageDocName, type: "withoutParser", sizeCard: "lg-card"
                })
              }
              } />
              <Route exact path={`${path}/msmeCertType`} render={() => {
                const response: any = cardObj;
                // console.log(msmeCertTypeObj, 'msmeCertTypeObj')
                updateFooter({ variableList: [response.name] })
                return cardComponent(response)
              }} />
              <Route exact path={[`${path}/udyogAadharNumber`, `${path}/udyogAadhar`]} render={() => <UdyogAadhaar parent={props} callBack={msmeLinkcallBackHandler} btnText={resendText} />} />
              <Route exact path={`${path}/businessAddress`} component={BusinessDetailsTypeCurrendAddress} />
              <Route exact path={`${path}/businessGstNumberGet`} component={GstNumber} />
              <Route exact path={[`${path}/selectAddrDoc`, `${path}/isMatchCurrentBusinessAddress`, `${path}/selectBusinessAddrType`]} component={BusinessRegProofMatchCurrentAddress} />
              <Route exact path={`${path}/selecBusinessAddrProof`} component={SelectBusinessAddressProof} />
              <Route exact path={`${path}/businessAddressProofDocs`} component={UploadBusinessAddressProof} />
              <Route exact path={`${path}/specialBusinessTypeCertificate`} render={() => <ApplicantsectorAddProof specialCaseDocs={specialCase} />} />
              <Route path={`${path}/apiFailed`} exact render={() => <KycSuccessAndFailure apiFailed={"serlockApiFailed"} />} />
              <Route exact path={kycFailPath} component={KycSuccessAndFailure} />
              <Route exact path={kycOnProgessPath} render={() => <KycVerification successTickMark={true} />} />
              <Route path={`${path}/businessCompletionDetails`} component={TaskCompletionSteps} />
            </Switch>
          </FormSection>
        </form>
      </div>
      {pathname !== `${path}/rejected` && <div className="button_control_wraper ">
        <div className={`back_button_wraper `}>
          <BackButton back={businessDetailsBackHandler} />
        </div>
        <div className={`status_slider status_slider_bottom_responsive`} id={`${hideStatusBar}`}>
          <SliderStatus step={5} value={statusRng} />
        </div>
        <div className={`nextArrowBtn `}>
          <Tooltip title={businessToolTipMsg} visible={businessToolTipMsg ? true : false} defaultVisible={true} placement="topLeft" >
            <span ><Button
              name={nextBtnValue}
              color={customeBtnState ? !bindParamsData.buttonEnable : nextBtn ? false : true}
              forawardArr={true}
              appStart={nextPageNavigateHandler}
              loadingNextBtn={buttonDisabled}
            /></span>
          </Tooltip>
        </div>

        <div></div>
      </div>}

      {/* modal window open when  api call */}
      {!ModalOpenHandler ? (
        ""
      ) : (
        <ModalWindow closeModal={modalChildren.isOpen ? () => { } : () => {
          if (modalChildren.isOpen) { setModalOpenHandler(false) }
          setmodalChildren(() => {

            return {
              isOpen: false,
              type: '',
              text: ''
            }
          })
        }} spinner={modalChildren.isOpen ? null : <Spinner />}>
          {modalChildren && modalChildren.isOpen ? quotationSelectNoCard({ closeCallBack: () => setModalOpenHandler(false), text: modalChildren.text ? modalChildren.text : '', callBack: () => { }, height: { first: '350px', second: '' }, buttonText: resendText, secondChildren: false, closeIcon: true }) : ''}
        </ModalWindow>
      )}
    </div>
  </>
  );
};

// getting values

const mapStateToProps = (state: any) => {
  return {};
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    businessRegDocsInfo: (docInfo: any) => dispatch(ApplicantBusinessRegDocsInfo(docInfo)),
    screeingStatusActionCreator: (status: any) => dispatch(screenigCustomerStatus(status)),
    taskStepCompleteStatus: (stepNum: any, value: any) => dispatch(taskStatusStep(stepNum, value)),
  };
};
let connectWraper = connect(mapStateToProps, mapDispatchToProps)(BusinessDetailIndex);

//redux form
const BusinessDetailIndexWraper = reduxForm({
  form: "BusinessDetails",
  destroyOnUnmount: false,
  // enableReinitialize: true
})(connectWraper);
export default BusinessDetailIndexWraper;



