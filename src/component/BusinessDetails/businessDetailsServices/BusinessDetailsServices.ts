// //update business address

import { message } from "antd";
import randomstring from 'randomstring';
import { api, serviceApi } from "../../../baseUrl/baseUrl";
import {
  assingToFieldAgentPincodeBaced,
  cibilScoreChecking,
  coApplicantProcessVarUpdateApi,
  getAllValuesForParticularInstance,

  nameSimilarityAPi,
  smsTomobile_msmeLink,
  uploader,
  validateUdyam, forCloserApi, finalAcceptanceApi, ifscApi, reAssignToBranchHead
} from "../../../constant/Api";
import { CustomEventLogger } from "../../../CustomEventLogger/CustomEventLogger";
import { allProcessVarUpdateHandler, customeEventLoggerUpdateVarList } from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import { countryCode } from "../../Helper/stateCodeConverter/stateCodeConverter";
import {
  customeGet, dateMonthYearFormate, dayDiff, ddMMYYYY, getISODate, isValidParamData, yearFirstGivenDateChange, /* yearFirstGivenDateChange */YearMonthDateformatDate
} from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import { getAge } from '../../Helper/form/Validation/Validate';
import { IsJsonString } from '../../../store/actions/loanApprovalActionCreator'
import { a8GetFunction, isLocationEnable } from "../../IncomeVerification/Helper/helper";
import { sleep } from "../../BillDiscounting/commonMethod";
import { businessDedupeCheck, mobileNumDedupe, UrnNumberGetting } from "../../../customeHooks/lastAccessScreen/dedupeCheck";
import { selectBusinessRegistrationProofDocs } from "../../../mapingValue/mapingValue";
import axios from "axios";

export const businessAddressUpdate = async (
  formValues: any,
  stateDistricVal: any,
  instanceID: any,
  data?: object | any
) => {

  try {
    let {
      Applicant_Business_AddrHNo,
      Applicant_Business_AddrLine_1,
      Applicant_Business_AddrLine_2,
      Applicant_Business_AddrLandMark,
      Applicant_Business_AddrPincode,
      Applicant_Business_AddrLocality,
      Applicant_Business_AddrStreet,
    } = formValues;
    // 
    let { district } = stateDistricVal;
    let stateFormatterValAdhar = countryCode(stateDistricVal.state ? stateDistricVal.state : ""),
      state = stateFormatterValAdhar;

    let updatedBusinessValues = {
      Applicant_Business_AddrHNo: { ...Applicant_Business_AddrHNo },
      Applicant_Business_AddrLine_1: { ...Applicant_Business_AddrLine_1 },
      Applicant_Business_AddrLine_2: { ...Applicant_Business_AddrLine_2 },
      Applicant_Business_AddrLandMark: { ...Applicant_Business_AddrLandMark },
      Applicant_Business_AddrStreet: { ...Applicant_Business_AddrStreet },
      Applicant_Business_AddrLocality: { ...Applicant_Business_AddrLocality },
      Applicant_Business_AddrPincode: { ...Applicant_Business_AddrPincode },
      Applicant_Business_AddrState: { value: state, type: "String", valueInfo: {} },
      Applicant_Business_AddrCity: { ...Applicant_Business_AddrLocality },
      Applicant_Business_AddrDistrict: { value: district, type: "String", valueInfo: {} },
    };

    return updatedBusinessValues;
  } catch (error) {
    // let addressProcessVarUpdateFailure = {
    //     status:"process variable update faulure"
    // }
    // CustomEventLogger('businessAddressValuesUpdate',addressProcessVarUpdateFailure,data)
    return false;
  }
};


export const imageUpdateFormateHandler = (filedVal: any) => {
  try {

    let {
      imageInfo: { imageType, imageName },
      imageUrl,
    } = filedVal["valueInfo"];

    return JSON.stringify({
      contentType: imageType,
      fileName: imageName || "image",
      url: imageUrl,
    });
  } catch (error) {
    console.log(error.message);
    return false;
  }
};

export const documentProofDataUpdateHandler = async (
  id: any,
  proceeVarName: any,
  docsValues: any,
  data: any
) => {
  try {
    let {
      imageInfo: { imageType, imageName },
      imageUrl,
    } = docsValues["valueInfo"];

    let processVarUrl: any = coApplicantProcessVarUpdateApi(id, proceeVarName);
    let documentUpdateResp = await api.put(processVarUrl, {
      type: "String",
      value: JSON.stringify({
        contentType: imageType,
        fileName: imageName,
        url: imageUrl,
      }),
    });

    console.log(documentUpdateResp);
    return true;
  } catch (error) {
    return false;
  }
};

//gst number update
//mobile nuumber values

export const processVariableUpdate = async (
  id: any,
  processVarName: any,
  docsValues: any,
  data?: any,
  docValtype?: any
) => {
  let docValueType = docValtype ? docValtype : "String";
  try {
    let processVarUrl: any = coApplicantProcessVarUpdateApi(id, processVarName);
    let documentUpdateResp = await api.put(processVarUrl, {
      type: docValueType,
      value: docsValues,
    });
    return documentUpdateResp.status === 200 || documentUpdateResp.status === 204 ? true : false;
  } catch (error) {
    return false;
  }
};


export async function udyamValidationHandler(formValue: any, stage: string) {

  try {
    let payload: any;
    if (formValue.Applicant_UdhyamRegNo && formValue.Applicant_UdhyamRegNo.value)
      payload = {
        param_Type: "Udyam_RegNo",
        param_No: formValue.Applicant_UdhyamRegNo.value,
        param_stageName: stage,
      };
    else if (formValue && formValue.Applicant_UdyogAadhaarNo)
      payload = {
        param_Type: "Udyog_AadhaarNo",
        param_No: formValue.Applicant_UdyamAcknowledgmentNo.value,
        param_stageName: stage,
      };
    const udyogResp: any = await serviceApi.post(validateUdyam, payload);
    const errormessage =
      udyogResp.data.status === false && udyogResp.data.message ? udyogResp.data.message : "";
    if (errormessage) message.info(errormessage);
    if (udyogResp.data.status) return udyogResp.data;
    else if (udyogResp.status === 200 && !udyogResp.data.status && stage === "Pre-Disbursement Questions") return udyogResp.data;
    else return "apiFailed";

  } catch (error) {
    return "false";
  }
}

export const valueUpdateHandler = async (
  mpDisapatch: any,
  actionCreator: any,
  docsType: string,
  response: any,
  objData = false
) => {
  const updateVariable = [`applicant_${docsType}_DocVerified`, `applicant_${docsType}_AddInfoResp`];
  // eslint-disable-next-line array-callback-return
  updateVariable.map((value: any) => {
    const validateStatus = response === "apiFailed" ? false : response.status;
    if (response.status && value === `applicant_${docsType}_AddInfoResp`) {
      if (!objData) mpDisapatch(actionCreator(value, JSON.stringify(response.data), "string"));
      if (objData)
        mpDisapatch(
          actionCreator({
            processVarName: value,
            value: JSON.stringify(response.data),
            type: "string",
          })
        );
    } else if (value !== `applicant_${docsType}_AddInfoResp`) {
      if (!objData) mpDisapatch(actionCreator(value, validateStatus, "Boolean"));
      if (!value.includes("_DocVerified") && objData)
        mpDisapatch(
          actionCreator({ processVarName: value, value: validateStatus, type: "Boolean" })
        );
    }
  });
};

// name similariy
export async function nameSimilarityCheck(names: any) {
  try {
    let nameSimilarityResp = await serviceApi.post(nameSimilarityAPi, names);

    let response = nameSimilarityResp.data;
    if (!response.status && response.message) message.info(response.message);
    return response;

  } catch (error) {
    return false;
  }
}

//chack name similarity for udyam
export const nameSimilarityUpdateHandler = async (
  nameObj: any,
  dispatchEvent: any,
  varUpdatefun: any,
  certType: any,
  objData = false
) => {
  try {
    const udyamNameResp = await nameSimilarityCheck(nameObj);
    // eslint-disable-next-line array-callback-return
    [`Applicant_${certType}_NameMatched`, `Applicant_${certType}Business_NameVerified`].map((variable: string) => {
      if (!objData) dispatchEvent(varUpdatefun(variable, udyamNameResp.status, "Boolean"));
      if (objData && variable.includes("_NameMatched"))
        dispatchEvent(varUpdatefun({ processVarName: variable, value: udyamNameResp.status, type: "Boolean" }));
    }
    );
    // if (!udyamNameResp.status && objData){ return 'api failed'}
    if (objData) { return udyamNameResp; }
    if (udyamNameResp.status) { return true; }
    else {
      if (!objData) {
        dispatchEvent(varUpdatefun(`manualCheck_Required`, true, "Boolean"));
        dispatchEvent(varUpdatefun(`Applicant_${certType}Business_ErrorMsg`, udyamNameResp.message, "string"));
      }
    }
  } catch (error) {
    return "errorCatch";
  }
};



///commercial credit score  not it user ******

export async function commercialCreditScoreHandler(procVar: any, businessData: any) {
  function getAddress(custType: string, processValue: any) {
    let fullAddr = '';
    let businessAddrArr = [`Applicant_${custType}_AddrHNo`, `Applicant_${custType}_AddrLine_1`, `Applicant_${custType}_AddrLine_2`, `Applicant_${custType}_AddrLandMark`, `Applicant_${custType}_AddrLocality`, `Applicant_${custType}_AddrStreet`, `Applicant_${custType}_AddrPincode`, `Applicant_${custType}_AddrCity`, `Applicant_${custType}_AddrState`];
    businessAddrArr.map((varValue) => fullAddr += `${processValue[varValue].value} `)
    return fullAddr
  }
  try {
    let businessAddr = getAddress('Business', businessData);
    let { mobileNumber, panCardNumber, eligibile_BusinessName, businessOwnerName, sector, loanAmount, loanType, businessRegistered, dateOfBirth, } = procVar;
    const adharAvail = customeGet(procVar, 'Applicant_aadhaarAvailable.value', null);
    const addrProof = customeGet(procVar, 'Applicant_AddrDocsProof.value', null);
    const aadharAddrMatch = customeGet(procVar, 'Applicant_aadhaarAddrMatch.value', null);
    const idAddrCurrentMatch = customeGet(procVar, 'Applicant_IdAddrCurrentMatch.value', null)
    let appAddrType = adharAvail === "NO" && idAddrCurrentMatch === 'YES' ? 'ovdId' : addrProof && ((adharAvail === "NO" && idAddrCurrentMatch === 'NO') || (adharAvail === "YES" && aadharAddrMatch === 'NO')) ? "Resi" : "aadhaar";
    const applicantAddr = getAddress(appAddrType, procVar);
    const busiState = businessData.Applicant_Business_AddrState.value;
    let data: any = {
      borrower_name: eligibile_BusinessName.value,
      legal_constitution: businessRegistered.value,
      class_of_activity: sector.value,
      business_pan: panCardNumber.value,
      business_cin: "",
      business_service_tax_no: "",
      business_mobile_type: "Phone1",
      business_mobile: mobileNumber.value,
      business_address_type: "Residence",
      business_address: businessAddr,
      business_locality: businessData.Applicant_Business_AddrLocality.value,
      business_city: businessData.Applicant_Business_AddrCity.value,
      business_state: busiState.length > 4 ? countryCode(busiState) : busiState,
      business_pin: businessData.Applicant_Business_AddrPincode.value,
      loan_type: loanType.value,
      loan_amount: loanAmount.value,
      entity_type: "Other",
      applicant_name: businessOwnerName.value,
      applicant_dob: dateMonthYearFormate(dateOfBirth.value),
      applicant_pan: panCardNumber.value,
      applicant_cin: "",
      applicant_din: "12345",
      applicant_mobile_type: "Phone1",
      applicant_mobile: mobileNumber.value,
      applicant_address_type: "Residence",
      applicant_address: applicantAddr,
      applicant_city: procVar[`Applicant_${appAddrType}_AddrCity`].value,
      applicant_state: procVar[`Applicant_${appAddrType}_AddrState`].value,
      applicant_pin: procVar[`Applicant_${appAddrType}_AddrPincode`].value,
    };
    if ("Applicant_commercial_cibil_Report_Id" in businessData) data["report_id"] = businessData.Applicant_commercial_cibil_Report_Id.value;
    let cibilScoreResp = await serviceApi.post(cibilScoreChecking, { ...data });
    if (!cibilScoreResp.data.status) return { ...cibilScoreResp.data };
    if (cibilScoreResp.data && cibilScoreResp.data.status) {
      return customeGet(cibilScoreResp, 'data.COMMERCIAL-REPORT-FILE.COMMERCIAL-ACE-REPORTS.COMMERCIAL-REPORT.SCORES.SCORE.SCORE-VALUE', null) ?? '-1'
    } else {
      throw new Error("Please try again later.");
    }
  } catch (error) {
    console.log(error);
    message.info(error ? error.message : error)
    return "failedApi";
  }
}

// ********* custome event logger

export async function customeEventTillBusinessDetailsData(
  customeEventData: any,
  eligibilityData: any,
  mainApplicantProcessVarList: any,
  businessData?: any,
  incomeAllVariables?: any
) {
  let CustomUpdateVariables: any = { ...customeEventData };
  if (mainApplicantProcessVarList)
    Object.keys(mainApplicantProcessVarList).map((mainAppProcessVarName: any, index: any) => {
      if (customeEventLoggerUpdateVarList.includes(mainAppProcessVarName)) {
        // console.log(mainAppProcessVarName);
        CustomUpdateVariables[mainAppProcessVarName] =
          mainApplicantProcessVarList[mainAppProcessVarName]["value"];
      }
      return "";
    });
  //eligibilitycheck process var update

  if (eligibilityData)
    Object.keys(eligibilityData).map((eligibilityCheckProcessVar: any, index: any) => {
      if (customeEventLoggerUpdateVarList.includes(eligibilityCheckProcessVar)) {
        CustomUpdateVariables[eligibilityCheckProcessVar] =
          eligibilityData[eligibilityCheckProcessVar]["value"];
      }
      return "";
    });


  // business details
  if (businessData)
    Object.keys(businessData).map((businessCustomeEventLogUpdate: any) => {
      if (customeEventLoggerUpdateVarList.includes(businessCustomeEventLogUpdate)) {
        CustomUpdateVariables[businessCustomeEventLogUpdate] =
          businessData[businessCustomeEventLogUpdate]["value"];
      }
      return "";
    });

  if (incomeAllVariables) {
    Object.keys(incomeAllVariables).map((incomeUpdate: any) => {
      if (customeEventLoggerUpdateVarList.includes(incomeUpdate)) {
        CustomUpdateVariables[incomeUpdate] = incomeAllVariables[incomeUpdate]["value"];
      }
      return "";
    });
  }

  return CustomUpdateVariables;
}

// prepare highmark payload

export function highmarkPayloadPrepare(custType: string, procVar: any) {
  const commonVariables = [
    `${custType}_Resi_AddrHNo`,
    `${custType}_Resi_AddrLine_1`,
    `${custType}_Resi_AddrLine_2`,
    `${custType}_Resi_AddrLocality`,
    `${custType}_Resi_AddrCity`,
    `${custType}_Resi_AddrDistrict`,
    `${custType}_Resi_AddrState`,
    `${custType}_Resi_AddrPincode`,
  ];

  let ADDRESS = "";
  let STATE_CODE = procVar[commonVariables[6]].value;
  let CITY = procVar[commonVariables[4]].value;
  const baseName = custType === "Applicant" ? "" : `${custType}_`;
  const NAME = procVar[`${baseName}businessOwnerName`].value;
  const MOBILE = procVar[`${baseName}mobileNumber`].value;
  const DOB = procVar[`${baseName}dateOfBirth`].value;
  const PAN = procVar[`${baseName}panCardNumber`] ? procVar[`${baseName}panCardNumber`].value : '';
  const PINCODE = procVar[commonVariables[7]].value;
  commonVariables.map((variable) => (ADDRESS += `${procVar[variable].value} `));
  const addtionPayload: any = {};
  if (procVar[`${baseName}aadharNumber`]) addtionPayload["UID"] = procVar[`${baseName}aadharNumber`].value;
  if (procVar[`${baseName}dlNumber`]) addtionPayload["DL_NUMBER"] = procVar[`${baseName}dlNumber`].value;
  if (procVar[`${baseName}voterIdNumber`]) addtionPayload["VOTER_ID_NBR"] = procVar[`${baseName}voterIdNumber`].value;
  if (procVar[`${baseName}passportNumber`]) addtionPayload["PASSPORT"] = procVar[`${baseName}passportNumber`].value;
  if (procVar[`${baseName}fatherName`]) addtionPayload["FATHERNAME"] = procVar[`${baseName}fatherName`].value;
  return {
    NAME,
    ADDRESS,
    ADDRESS_TYPE: "D05",
    CITY,
    MOBILE,
    DOB,
    PAN,
    PINCODE,
    USER_TYPE: custType,
    LOAN_AMOUNT: procVar.loanAmount.value,
    STATE_CODE,

    ...addtionPayload,
  };
}


export function getSherlockPayload(custType: any, procVar: any, highmark: any, case_id = '') {

  const baseName = custType === 'Applicant' ? '' : `${custType}_`;
  const EMAIL = customeGet(procVar, `${baseName}emailAddress.value`, null) ? customeGet(procVar, `${baseName}emailAddress.value`, null) : '';
  const EMAIL_TYPE = customeGet(procVar, `${baseName}emailType.value`, null) ? customeGet(procVar, `${baseName}emailType.value`, null) : '';
  const GENDER = customeGet(procVar, `${baseName}gender.value`, null)
  return {

    RATION_CARD: null,
    OTHERS: null,
    LTV: "",
    LOAN_TYPE: "IA14",
    TERM: procVar.vintage.value,
    EMAIL,
    EMAIL_TYPE,
    GENDER,
    ...highmark,
    case_id,
  }
}


export async function previousValueUpdateHandler(value: any) {

  // let apiClient = new ApiClient(APP_BASEURL.replace('.com/', '.com'), `Bearer ${localStorage.getItem('token')}`)
  let preveValOb: any = {};
  Object.keys(value).map((eachObj) => preveValOb[eachObj] = value[eachObj]['value']);
  var buff = Buffer.from(JSON.stringify(preveValOb)).toString("base64");
  let urlResp = await api({
    url: uploader, method: "post", data: {
      'contentType': 'application/json',
      data: buff,
      fileName: 'text.txt'
    }
  })
  return urlResp.status === 200 || urlResp.status === 204 ? urlResp.data.url : false

}



export async function assignToFieldOfficer(formValue: any, history: any, loginRegData: any) {
  const custLapType = formValue && formValue.customer_productType && formValue.customer_productType.value;
  if (custLapType === 'lap' || custLapType === 'combo') {
    const getSpokeDetail = (JSON.parse(formValue.emp_verify_resp.value));
    const reAssignUserId = getSpokeDetail.employeeCode
    let response = await serviceApi.post(assingToFieldAgentPincodeBaced, { reAssignUserId });
    const {
      application_Id,
      eligibile_BusinessName,
      currentStage,
      currentTask,
      mobileNumber
    } = formValue;
    const customeEventData = {
      application_Id: application_Id.value,
      businessName: eligibile_BusinessName.value,
      transferStage: currentStage.value,
      transferTask: currentTask.value,
      transferredFrom: mobileNumber.value,
      transferredTo: reAssignUserId,
      dateOfTransfer: new Date().toISOString()
    }
    await CustomEventLogger('interoperability', customeEventData, loginRegData)
    let url = await previousValueUpdateHandler(formValue);
    let prevVal = {
      "loanInitiation_profileUrl": {
        "type": "String",
        "value": url,
        "valueInfo": {}
      },
      'isAssisted': {
        "type": 'Boolean',
        'value': true,
        'valueInfo': {}
      },
    }
    delete formValue.startedBy;
    const instanceID = loginRegData.processInstanceId
    await allProcessVarUpdateHandler(instanceID, { ...formValue, ...prevVal, });
    if ((response.status === 200 || response.status === 200) && response.data.status) {
      history.push('/assingedToFieldAgent');
      window.addEventListener("popstate", () => { history.go(1); });
      window.history.pushState(null, '', window.location.href);
      window.history.pushState(null, '', window.location.href);
    } else message.info(response?.data?.message);
    return true;
  } else return false;
}
//update event logger everty section load

export async function updateEventLogger(data: any, stage: string) {
  let fetched = await api.get(`${getAllValuesForParticularInstance(data.processInstanceId.trim())}`);
  if (fetched && fetched.data) {
    let CustomUpdateVariables = await customeEventTillBusinessDetailsData({}, { ...fetched.data, currentStage: { value: stage, valueInfo: {}, type: "string" } }, { currentStage: { value: stage, valueInfo: {}, type: "string" } },)
    CustomEventLogger("loanApplicationStatus", { ...CustomUpdateVariables }, data);
  }
};


//service api
export async function udyogAadharlink({ type, mobileNumber }: { mobileNumber: string | number, type: string }) {
  // return {status:true}
  try {
    const payload = type === 'udyog' ? { mobileNumber, "msmeLinkType": "msme_newRegLink" } : { mobileNumber, "msmeLinkType": "msme_conversionLink" };
    const response: any = await serviceApi.post(smsTomobile_msmeLink, payload);
    if (response?.data?.status === true) return response.data;
    else throw new Error(response?.data.message);

  } catch (error) {
    return { message: error.message, status: false }
  }
}

export const get_coApp_type_info = (formValues: any, coAppIndex: any) => {
  let customer_productType = getFieldValues(formValues, 'customer_productType');
  let coAppRelation = '';
  if (customer_productType && ['stl', 'ltl', 'apl', 'bill discounting'].includes(customer_productType)) {
    if (getFieldValues(formValues, 'businessRegistered') === 'LC002') {
      return "BR002"
    } else if (getFieldValues(formValues, 'businessRegistered') === 'LC003') {
      return "BR003"
    } else if (getFieldValues(formValues, 'businessRegistered') === 'LC001') {
      if (getFieldValues(formValues, 'ApplicantMarriedStatus') === 'YES') {
        if (getFieldValues(formValues, 'CoApp_Family_gender') === "GN001") {
          coAppRelation = 'RE005';
        } else {
          coAppRelation = 'RE010';
        }
      }
      if (getFieldValues(formValues, 'ApplicantMarriedStatus') === 'NO' && getFieldValues(formValues, 'CoApplicantPerson')) {
        if (getFieldValues(formValues, 'CoApp_Family_gender') === "GN002") {
          if (getFieldValues(formValues, 'CoApplicantPerson') === 'AE001') { coAppRelation = "RE006" }
          if (getFieldValues(formValues, 'CoApplicantPerson') === 'AE002') { coAppRelation = "RE002" }
          if (getFieldValues(formValues, 'CoApplicantPerson') === 'AE003') { coAppRelation = "RE008" }
          if (getFieldValues(formValues, 'CoApplicantPerson') === 'AE004') { coAppRelation = "RE015" }
        } else if (getFieldValues(formValues, 'CoApp_Family_gender') === "GN001") {
          if (getFieldValues(formValues, 'CoApplicantPerson') === 'AE001') { coAppRelation = "RE003" }
          if (getFieldValues(formValues, 'CoApplicantPerson') === 'AE002') { coAppRelation = "RE009" }
          if (getFieldValues(formValues, 'CoApplicantPerson') === 'AE003') { coAppRelation = "RE001" }
          if (getFieldValues(formValues, 'CoApplicantPerson') === 'AE004') { coAppRelation = "RE014" }
        }
      }
    }
  } else if (customer_productType && ['lap'].includes(customer_productType)) {
    // else if (customer_productType && ['lap'].includes(customer_productType)) {
    let existCoAppDetails = getFieldValues(formValues, 'existCust_PresentInfo', 'JSONString', 'coApplicantDetails');
    if (existCoAppDetails && Array.isArray(existCoAppDetails) && existCoAppDetails.length > 0) {
      let coAppObjData = existCoAppDetails.find(coApObj => coApObj.coAppRegType === `CoApp${coAppIndex}`);
      coAppRelation = customeGet(coAppObjData, 'relation_code', '') || existCoAppDetails[0].relation_code;
    }
    // }

    // let existCoAppDetails = getFieldValues(formValues, 'existCust_PresentInfo', 'JSONString', 'coApplicantDetails');
    // const existingCoAppDetails = existCoAppDetails[coAppIndex] ||  existCoAppDetails[coAppIndex-1];
    // if (existCoAppDetails && existingCoAppDetails && existingCoAppDetails.relation) {
    // 	coAppRelation = existingCoAppDetails.relation;
    // } else if (existCoAppDetails && existingCoAppDetails && existingCoAppDetails.app_relation) {
    // 	coAppRelation = existingCoAppDetails.app_relation;
    // }
  }
  return coAppRelation;
}



//final acceptance api call for customer (appproval/final approval) stage

export function isBdProductAvail(formVal: any) {
  return customeGet(formVal, 'customer_productType.value', 'ltl') === 'bill discounting';
}
const getBdFlowTypeInfo = (formValues: any) => customeGet(formValues, 'customer_productLimitType.value', '');

export const getFieldValues = (formValues: any, fieldParams: any, fieldType: any = null, subFieldValues: any = null) => {
  if (fieldType && fieldType === "JSONString") {
    let getJSOnInfo = formValues && fieldParams in formValues && formValues[fieldParams].value && IsJsonString(formValues[fieldParams].value) ? JSON.parse(formValues[fieldParams].value) : ""
    return getJSOnInfo && subFieldValues && subFieldValues in getJSOnInfo ? getJSOnInfo[subFieldValues] : getJSOnInfo;
  } else {
    return formValues && formValues[fieldParams] && formValues[fieldParams].value ? formValues[fieldParams].value : ""
  }
}

const getBdLimit = (formValues: any) => {
  if (getFieldValues(formValues, 'calculateLoanAmountDSResponse', 'JSONString')) {
    let calculateLoanAmount: any = JSON.parse(formValues["calculateLoanAmountDSResponse"].value).body;
    let bill_discounting_limit_info = calculateLoanAmount.bill_discounting_limit_info ? JSON.parse(calculateLoanAmount.bill_discounting_limit_info.replace(/'/g, "\"")) : {};
    return customeGet(bill_discounting_limit_info, 'total_limit', '');
  }
}
const getBdInvDetails = (formValues: any) => {

  if (getFieldValues(formValues, 'calculateLoanAmountDSResponse', 'JSONString')) {
    let calculateLoanAmount: any = JSON.parse(formValues["calculateLoanAmountDSResponse"].value).body;
    let assetBDInvoiceRecords = a8GetFunction({ object: formValues, path: 'assetBDInvoiceRecords.value', defValue: null }), invAmtInfo: any = {};
    let bill_discounting_disbursement_info = calculateLoanAmount && calculateLoanAmount.bill_discounting_disbursement_info ? JSON.parse(calculateLoanAmount.bill_discounting_disbursement_info.replace(/'/g, "\"")) : {};
    let bill_discounting_additional_info = calculateLoanAmount && calculateLoanAmount.bill_discounting_additional_info ? JSON.parse(calculateLoanAmount.bill_discounting_additional_info.replace(/'/g, "\"")) : {};
    let rejected_invoices_after_discounting = bill_discounting_additional_info && bill_discounting_additional_info.rejected_invoices_after_discounting && Array.isArray(bill_discounting_additional_info.rejected_invoices_after_discounting) ? bill_discounting_additional_info.rejected_invoices_after_discounting : [];
    assetBDInvoiceRecords = IsJsonString(assetBDInvoiceRecords) ? JSON.parse(assetBDInvoiceRecords) : assetBDInvoiceRecords;
    assetBDInvoiceRecords.forEach((invData: any, invIndex: any) => {
      if (a8GetFunction({ object: invData, path: 'invoiceIndex.value', defValue: null }) && !rejected_invoices_after_discounting.includes(a8GetFunction({ object: invData, path: 'invoiceIndex.value', defValue: null }))) {
        invAmtInfo[a8GetFunction({ object: invData, path: 'invoiceIndex.value', defValue: null })] = {
          "invoice_amount": Number(a8GetFunction({ object: invData, path: 'invoiceAmount.value', defValue: '' })),
          "invoice_disbursement_amount": a8GetFunction({ object: bill_discounting_disbursement_info, path: a8GetFunction({ object: invData, path: 'invoiceIndex.value', defValue: null }), defValue: '' }),
          "invoice_date": yearFirstGivenDateChange(a8GetFunction({ object: invData, path: 'invoiceDate.value', defValue: '' })),
          "invoice_due_date": yearFirstGivenDateChange(a8GetFunction({ object: invData, path: 'invoiceDueDate.value', defValue: '' })),
        }
      }
    })
    return JSON.stringify(invAmtInfo);
  }
}
export async function handleFinalAcceptanceInput(props: any) {
  let fieldPopulator: any = {};
  let { formValues } = props;
  let foreCloseDetailsFinalAcceptance: any = [];
  if (formValues.hasOwnProperty('ExistingCust_foreclose_Details') && formValues.ExistingCust_foreclose_Details.value && IsJsonString(formValues.ExistingCust_foreclose_Details.value)) {
    let ForeCloseInfo = JSON.parse(formValues.ExistingCust_foreclose_Details.value);
    let ExistingCust_foreLoan_Info: any = [];
    for (let account of ForeCloseInfo) {
      let config: any = { url: forCloserApi, data: { account_id: account.account_number, value_date: YearMonthDateformatDate() }, method: "POST" }
      const Response = await serviceApi(config)
      try {
        if (Response.data && Response.data.status) {
          ExistingCust_foreLoan_Info.push(Response.data.data);
          foreCloseDetailsFinalAcceptance.push({
            account_number: Response.data && Response.data.data && Response.data.data.transactionSummary && Response.data.data.transactionSummary.accountId,
            pos: Response.data && Response.data.data && Response.data.data.transactionSummary && Response.data.data.transactionSummary.part3,
            total_deductions: Response.data && Response.data.data && Response.data.data.linkedAccountPayOffAmountWithDue,
            total_charges: Response.data && Response.data.data && Response.data.data.transactionSummary && Response.data.data.transactionSummary.part7
          });
        }
      } catch (error) {
        console.log("Error:", error);
      }
    }
    fieldPopulator["ExistingCust_foreLoan_Info"] = { type: "Json", value: JSON.stringify(ExistingCust_foreLoan_Info) };
  }
  let form: any = {
    "age": Number(getAge(customeGet(formValues, 'dateOfBirth.value', new Date()))),
    "tenure": Number(formValues.Tenure && formValues.Tenure.value),
    "loan_amount": parseFloat((formValues.TotalLoanAmount && formValues.TotalLoanAmount.value) || 0),
    "application_id": formValues.application_Id && formValues.application_Id.value,
    "account_details": formValues.tempa8var_accountDetailsFinalAcceptance && formValues.tempa8var_accountDetailsFinalAcceptance.value && JSON.parse(formValues.tempa8var_accountDetailsFinalAcceptance.value),
    "foreclose_data": foreCloseDetailsFinalAcceptance.length ? foreCloseDetailsFinalAcceptance : undefined,
    "kinara_emi": formValues.KinaraEMI && formValues.KinaraEMI.value,
    "interest_rate": formValues.InterestRate && formValues.InterestRate.value,
    "is_existing_customer": formValues.customerFlowType && formValues.customerFlowType.value ? formValues.customerFlowType.value === "Existing" ? 'yes' : 'no' : undefined,
    "product_type": customeGet(formValues, 'customer_productType.value', ''),
    "business_register_type": customeGet(formValues, 'businessRegistered.value', '')

  }
  // property params.
  if (['combo', 'lap'].includes(customeGet(formValues, 'customer_productType.value', ''))) {
    form['building_value'] = customeGet(formValues, 'property_valuationBuildingValue.value', '');
    form['property_state'] = customeGet(formValues, 'property_document_AddrState.value', '');
  }


  if (isBdProductAvail(formValues)) {
    form.bill_discounting_type = getBdFlowTypeInfo(formValues);
    form.bill_discounting_invoice_details = getBdInvDetails(formValues);
    form.foreclose_data = [];
    form.bill_discounting_limit = getBdLimit(formValues);
    form['kinara_emi'] = 0; form['tenure'] = 12;
    form['loan_amount'] = getBdLimit(formValues);
  }

  let insuranceConfig: any = { url: finalAcceptanceApi, data: form, method: "POST" };
  if (!formValues.InsurancePremium || (formValues["D9updated"] && formValues["D9updated"].value && formValues["D9updated"].value === "true")) {
    const Response = await serviceApi(insuranceConfig)
    try {
      if (Response.data.status && Response.data.data.final_acceptance_inputs_status === "success") {
        let responseData = Response.data.data;

        if (customeGet(form, 'customer_productType.value', 'ltl') !== 'bill discounting') {
          fieldPopulator["tempa8var_finalAcceptanceApiStatus"] = { type: "string", valueInfo: {}, value: 'Success' };
          fieldPopulator["tempa8var_finalAcceptanceApiMessage"] = { type: "string", valueInfo: {}, value: '' };
          fieldPopulator["tempa8var_SecurityEMIAmount"] = { type: "string", valueInfo: {}, value: responseData.security_emi_amount };
          fieldPopulator["tempa8var_SecurityEMIAmount"] = { type: "string", valueInfo: {}, value: responseData.security_emi_amount };
          fieldPopulator["tempa8var_ProcessingFees"] = { type: "string", valueInfo: {}, value: responseData.processing_fee };
          fieldPopulator["tempa8var_GSTonProcessing"] = { type: "string", valueInfo: {}, value: responseData.processing_fee_with_gst };
          fieldPopulator["tempa8var_DocumentationCharges"] = { type: "string", valueInfo: {}, value: responseData.documentation_charges };
          fieldPopulator["tempa8var_GSTonDocCharges"] = { type: "string", valueInfo: {}, value: responseData.documentation_charges_with_gst };
          fieldPopulator["tempa8var_InsurancePremium"] = { type: "string", valueInfo: {}, value: responseData.insurance_premium };
          fieldPopulator["tempa8var_GSTonInsurancePremium"] = { type: "string", valueInfo: {}, value: responseData.insurance_premium_with_gst };
          fieldPopulator["tempa8var_TotalDeductionAmount"] = { type: "string", valueInfo: {}, value: responseData.total_deductions };
          fieldPopulator["tempa8var_TotalBpiAmount"] = { type: "string", valueInfo: {}, value: responseData.bpi };
          fieldPopulator["tempa8var_NetDisbursementAmount"] = { type: "string", valueInfo: {}, value: responseData.net_disbursement };
          if (['lap', 'combo'].includes(customeGet(formValues, 'customer_productType.value', 'ltl'))) {
            fieldPopulator["tempa8var_Motd_charges"] = { valueInfo: {}, value: responseData.motd_charges, type: "String" };
            fieldPopulator["tempa8var_GSTonLegalValuation_charges"] = { valueInfo: {}, value: responseData.legal_and_valuation_charges_with_gst, type: "String" };
            // fieldPopulator["tempa8var_GSTonFireInsurance_charges"] = { valueInfo: {}, value: responseData.fire_insurance_charges_with_gst, type: "String" };
            fieldPopulator["tempa8var_LegalValuation_charges"] = { valueInfo: {}, value: responseData.legal_and_valuation_charges, type: "String" };
            // fieldPopulator["tempa8var_FireInsurance_charges"] = { valueInfo: {}, value: responseData.fire_insurance_charges, type: "String" };
          }
        }
        if (isBdProductAvail(formValues)) {
          const reponse = await getBdFinalChanges(responseData, formValues, fieldPopulator);
          if (typeof reponse === 'object') {
            fieldPopulator = {
              ...fieldPopulator,
              ...reponse,

            }
          } else {
            console.log('final acceptance api failed')
            message.info('Something went wrong please try again.')
            return false;
          }

        }

      } else if (Response.data.status && customeGet(Response, 'data.data.final_acceptance_inputs_status', '') === 'fail' && customeGet(Response, 'data.data.error_response_code', '')) {
        let rejectObject: any = { 'RejectStageReporting': customeGet(formValues, 'currentStage.value', ''), 'ApplicationRejectedBy': "Auto", 'RejectReasonObject': { 'report_error_message': customeGet(Response, 'data.data.message', '') } };
        const response = await HandleRejectStatusVariables(formValues, 'FAILURE', rejectObject);
        fieldPopulator["finalAcceptanceApiStatus"] = { valueInfo: {}, type: "String", value: "Rejected" };
        fieldPopulator["finalAcceptanceApiMessage"] = { valueInfo: {}, type: "String", value: customeGet(Response, 'data.data.message', '') };
        fieldPopulator = {
          ...fieldPopulator,
          ...response
        }

      } else {
        console.log(Response)
      }

    } catch (error) {
      console.log(error, 'Customer Approval Final Acceptance Api Error.');
      message.info("Unable to fetch Final Acceptance Inputs");
    }
  }
  return fieldPopulator;
}

function parseData(obj: any) {
  try {
    return JSON.parse(obj.replace(/'/g, "\""))
  } catch (error) {
    return obj;
  }
}

export function getBdFinalChanges(finalResp: any, formValues: any, fieldPopulator: any) {
  try {


    let calculateLoanAmountDSResponse = a8GetFunction({ object: formValues, path: 'calculateLoanAmountDSResponse.value', defValue: null });
    console.log(calculateLoanAmountDSResponse, 'calculateLoanAmountDSResponse')
    calculateLoanAmountDSResponse = IsJsonString(calculateLoanAmountDSResponse) ? JSON.parse(calculateLoanAmountDSResponse) : calculateLoanAmountDSResponse;
    let bill_discounting_additional_info = parseData(calculateLoanAmountDSResponse.body.bill_discounting_additional_info);
    let bill_discounting_disbursement_info = parseData(calculateLoanAmountDSResponse.body.bill_discounting_disbursement_info);
    let rejected_invoices_after_discounting = bill_discounting_additional_info && bill_discounting_additional_info.rejected_invoices_after_discounting && Array.isArray(bill_discounting_additional_info.rejected_invoices_after_discounting) ? bill_discounting_additional_info.rejected_invoices_after_discounting : [];
    let assetBDInvoiceRecords = a8GetFunction({ object: formValues, path: 'assetBDInvoiceRecords.value', defValue: null });
    assetBDInvoiceRecords = IsJsonString(assetBDInvoiceRecords) ? JSON.parse(assetBDInvoiceRecords) : assetBDInvoiceRecords;
    let finalAcceptance = finalResp; let finalRespCont: any = [];
    if (assetBDInvoiceRecords && Array.isArray(assetBDInvoiceRecords)) {
      assetBDInvoiceRecords.map((invdata, invIndex) => {
        const rePaymentDateOne = a8GetFunction({ object: finalAcceptance, path: `bill_discounting_repayment_dates.${a8GetFunction({ object: invdata, path: 'invoiceIndex.value', defValue: '' })}`, defValue: '' })
        const rePaymentDateTwo = a8GetFunction({ object: finalAcceptance, path: `bill_discounting_disbursement_dates.${a8GetFunction({ object: invdata, path: 'invoiceIndex.value', defValue: '' })}`, defValue: '' });

        // const invRePaymentDate = a8GetFunction({ object: finalAcceptance, path: `bill_discounting_repayment_dates.${a8GetFunction({ object: invdata, path: 'invoiceIndex.value', defValue: '' })}`, defValue: '' });
        return finalRespCont.push({
          invObjId: a8GetFunction({ object: invdata, path: '_id.value', defValue: '' }),
          buyerObjId: a8GetFunction({ object: invdata, path: 'buyerObjId.value', defValue: '' }),
          invIndex: a8GetFunction({ object: invdata, path: 'invoiceIndex.value', defValue: '' }),
          invDSRejectStatus: a8GetFunction({ object: invdata, path: 'invoiceIndex.value', defValue: '' }) && rejected_invoices_after_discounting.includes(a8GetFunction({ object: invdata, path: 'invoiceIndex.value', defValue: '' })) ? true : false,
          invDate: getISODate(ddMMYYYY(a8GetFunction({ object: invdata, path: 'invoiceDate.value', defValue: '' }))),
          invNumber: a8GetFunction({ object: invdata, path: 'invoiceNumber.value', defValue: '' }),
          invAmount: a8GetFunction({ object: invdata, path: 'invoiceAmount.value', defValue: '' }),
          invDueDate: getISODate(ddMMYYYY(a8GetFunction({ object: invdata, path: 'invoiceDueDate.value', defValue: '' }))),
          invMargin: a8GetFunction({ object: bill_discounting_additional_info, path: `invoice_margin_info.${a8GetFunction({ object: invdata, path: 'invoiceIndex.value', defValue: '' })}`, defValue: '' }),
          invDisburseDate: getISODate(ddMMYYYY(a8GetFunction({ object: finalAcceptance, path: `bill_discounting_disbursement_dates.${a8GetFunction({ object: invdata, path: 'invoiceIndex.value', defValue: '' })}`, defValue: '' }))),
          invDisburseAmt: Number(Number(a8GetFunction({ object: bill_discounting_disbursement_info, path: `${a8GetFunction({ object: invdata, path: 'invoiceIndex.value', defValue: '' })}`, defValue: '' })).toFixed(2)),
          invRepaymentDate: getISODate(ddMMYYYY(rePaymentDateOne)),
          invRepaymentDays: dayDiff(rePaymentDateOne, rePaymentDateTwo),
          invProcessingFee: Number(Number(a8GetFunction({ object: finalAcceptance, path: `bill_discounting_processing_fee.${a8GetFunction({ object: invdata, path: 'invoiceIndex.value', defValue: '' })}`, defValue: '' })).toFixed(2)),
          invProcessingFeeGst: Number(Number(a8GetFunction({ object: finalAcceptance, path: `bill_discounting_processing_fee_with_gst.${a8GetFunction({ object: invdata, path: 'invoiceIndex.value', defValue: '' })}`, defValue: '' })).toFixed(2)),
          invDeductionAmt: Number(Number(a8GetFunction({ object: finalAcceptance, path: `bill_discounting_deductions.${a8GetFunction({ object: invdata, path: 'invoiceIndex.value', defValue: '' })}`, defValue: '' })).toFixed(2)),
          invNetDisburseAmt: Number(Number(a8GetFunction({ object: finalAcceptance, path: `bill_discounting_net_disbursement.${a8GetFunction({ object: invdata, path: 'invoiceIndex.value', defValue: '' })}`, defValue: '' })).toFixed(2)),
        })
      })
    }

    finalRespCont.sort(function (invA: any, invB: any) { return invB.invDeductionAmt - invA.invDeductionAmt; });
    finalRespCont[0].invDocCharges = Number(Number(a8GetFunction({ object: finalAcceptance, path: `documentation_charges`, defValue: '' })).toFixed(2));
    finalRespCont[0].invDocChargesGst = Number(Number(a8GetFunction({ object: finalAcceptance, path: `documentation_charges_with_gst`, defValue: '' })).toFixed(2));
    finalRespCont[0].invInsurancePremium = Number(Number(a8GetFunction({ object: finalAcceptance, path: `insurance_premium`, defValue: '' })).toFixed(2));
    finalRespCont[0].invInsurancePremiumGst = Number(Number(a8GetFunction({ object: finalAcceptance, path: `insurance_premium_with_gst`, defValue: '' })).toFixed(2));
    finalRespCont.forEach((chargesData: any, chargesIndex: any) => {
      for (let i in chargesData) {
        fieldPopulator[`tempa8var_inv${chargesIndex + 1}_${i}`] = { value: String(chargesData[i]), type: 'string', valueInfo: {} }
      }
    })
    fieldPopulator["TotalDeductionAmount"] = { value: Number(Number(finalAcceptance.total_deductions).toFixed(2)), type: "string", valueInfo: {} }
    fieldPopulator["NetDisbursementAmount"] = { value: Number(Number(finalAcceptance.net_disbursement).toFixed(2)), type: "string", valueInfo: {} };
    fieldPopulator["bdInvLoanApprovalCharges"] = { type: "Json", value: JSON.stringify(finalRespCont), valueInfo: {} };
    fieldPopulator["bdInvFinalAccptanceCharges"] = { type: "Json", value: JSON.stringify(finalRespCont), valueInfo: {} };
    return fieldPopulator;
  } catch (error) {
    console.log(error)
    return false
  }
}


export async function HandleRejectStatusVariables(formValues: any, statusType: String, statusResponse: any) {
  let fieldPopulator: any = {};
  if (statusType === "FAILURE" && statusResponse) {
    fieldPopulator["Rejected"] = { type: "String", value: "true" };
    fieldPopulator["RejectStage"] = { type: "String", value: customeGet(formValues, 'currentStage.value', '') };
    fieldPopulator["RejectStageReporting"] = { type: "String", value: statusResponse['RejectStageReporting'] };
    fieldPopulator["RejectedDate"] = { type: "String", value: new Date().toISOString() };
    fieldPopulator["RejectReasonObject"] = { type: "String", value: statusResponse['RejectReasonObject'] };
    fieldPopulator["ApplicationStatus"] = { type: "String", value: "Rejected" };
    fieldPopulator["ApplicationRejectedBy"] = { type: "String", value: statusResponse['ApplicationRejectedBy'] };
  } else if (statusType === "SUCCESS" || statusType === "RESET") {
    fieldPopulator["Rejected"] = { type: "String", value: "false" };
    fieldPopulator["RejectStage"] = { type: "String", value: "" };
    fieldPopulator["RejectStageReporting"] = { type: "String", value: "" };
    fieldPopulator["RejectedDate"] = { type: "String", value: '' };
    fieldPopulator["RejectReasonObject"] = { type: "String", value: '{}' };
    fieldPopulator["ApplicationStatus"] = { type: "String", value: "In-Progress" };
    fieldPopulator["ApplicationRejectedBy"] = { type: "String", value: "" };
  }
  return fieldPopulator;
}




export async function getFinalAccpentaceAcDetails(props: any) {
  let { formValues } = props;
  let accountDetails: any = [];
  let accountDetailswithAddress = [];
  let applicantAccountDetailsLength = formValues.Applicant_uploadDocumentsLogs && formValues.Applicant_uploadDocumentsLogs.value && formValues.Applicant_uploadDocumentsLogs.value.length;
  applicantAccountDetailsLength = applicantAccountDetailsLength && IsJsonString(formValues.Applicant_uploadDocumentsLogs.value) ? JSON.parse(formValues.Applicant_uploadDocumentsLogs.value).length : [].length;
  for (let iter = 0; iter < applicantAccountDetailsLength; iter++) {
    if ((formValues[`Applicant_finBitDocsRes_${iter + 1}`] && formValues[`Applicant_finBitDocsRes_${iter + 1}`].value && IsJsonString(formValues[`Applicant_finBitDocsRes_${iter + 1}`].value)) ||
      (formValues[`Applicant_cartDocsRes_${iter + 1}`] && formValues[`Applicant_cartDocsRes_${iter + 1}`].value && IsJsonString(formValues[`Applicant_cartDocsRes_${iter + 1}`].value))) {
      let finBitResponse = formValues[`Applicant_finBitDocsRes_${iter + 1}`] && formValues[`Applicant_finBitDocsRes_${iter + 1}`].value && IsJsonString(formValues[`Applicant_finBitDocsRes_${iter + 1}`].value) ? JSON.parse(formValues[`Applicant_finBitDocsRes_${iter + 1}`].value) : {};
      let cartResponse = formValues[`Applicant_cartDocsRes_${iter + 1}`] && formValues[`Applicant_cartDocsRes_${iter + 1}`].value && IsJsonString(formValues[`Applicant_cartDocsRes_${iter + 1}`].value) ? JSON.parse(formValues[`Applicant_cartDocsRes_${iter + 1}`].value) : {};
      let accountDetailsTemp = IsJsonString(formValues.Applicant_uploadDocumentsLogs.value) ? JSON.parse(formValues.Applicant_uploadDocumentsLogs.value)[iter] : formValues.Applicant_uploadDocumentsLogs.value[iter];
      let cartResponseAvailable = Object.keys(cartResponse).length > 0 ? true : false;
      let ifscConfig: any = {
        url: `${ifscApi}`,
        data: {
          ifsc: accountDetailsTemp.bankifsc && accountDetailsTemp.bankifsc.value
        },
        method: "POST"
      };
      const ifscResponse = await serviceApi(ifscConfig);
      try {
        if (ifscResponse.data && ifscResponse.data.status) {
          accountDetails.push({
            account_number: accountDetailsTemp.AcNumber && accountDetailsTemp.AcNumber.value,
            account_type: accountDetailsTemp.account_type && accountDetailsTemp.account_type.value,
            bank_name: ifscResponse.data.data && ifscResponse.data.data[0].bankName,
            average_bank_balance: cartResponseAvailable ? cartResponse.average_bank_balance : finBitResponse.average_bank_balance,
            average_bank_deposit: cartResponseAvailable ? cartResponse.average_bank_deposit : finBitResponse.average_bank_deposit,
          });
          accountDetailswithAddress.push({
            account_number: accountDetailsTemp.AcNumber && accountDetailsTemp.AcNumber.value,
            account_type: accountDetailsTemp.account_type && accountDetailsTemp.account_type.value,
            bank_name: ifscResponse.data.data && ifscResponse.data.data[0].bankName,
            average_bank_balance: cartResponseAvailable ? cartResponse.average_bank_balance : finBitResponse.average_bank_balance,
            average_bank_deposit: cartResponseAvailable ? cartResponse.average_bank_deposit : finBitResponse.average_bank_deposit,
            bank_address: ifscResponse.data.data && ifscResponse.data.data[0].branchAddress,
            branch_name: ifscResponse.data.data && ifscResponse.data.data[0].branchName,
            ifsc_code: ifscResponse.data.data && ifscResponse.data.data[0].ifscCode,
            account_holder_name: accountDetailsTemp.AcHolderName && accountDetailsTemp.AcHolderName.value,
          });
        }
      } catch (error) {
        console.log("IFSC Error");
      };
    }
  }
  let businessAccountDetailsLength = formValues.Business_uploadDocumentsLogs && formValues.Business_uploadDocumentsLogs.value && formValues.Business_uploadDocumentsLogs.value.length;
  businessAccountDetailsLength = businessAccountDetailsLength && IsJsonString(formValues.Business_uploadDocumentsLogs.value) ? JSON.parse(formValues.Business_uploadDocumentsLogs.value).length : [].length;
  for (let iter = 0; iter < businessAccountDetailsLength; iter++) {
    if ((formValues[`Business_finBitDocsRes_${iter + 1}`] && formValues[`Business_finBitDocsRes_${iter + 1}`].value && IsJsonString(formValues[`Business_finBitDocsRes_${iter + 1}`].value)) ||
      (formValues[`Business_cartDocsRes_${iter + 1}`] && formValues[`Business_cartDocsRes_${iter + 1}`].value && IsJsonString(formValues[`Business_cartDocsRes_${iter + 1}`].value))) {
      let finBitResponse = formValues[`Business_finBitDocsRes_${iter + 1}`] && formValues[`Business_finBitDocsRes_${iter + 1}`].value && IsJsonString(formValues[`Business_finBitDocsRes_${iter + 1}`].value) ? JSON.parse(formValues[`Business_finBitDocsRes_${iter + 1}`].value) : {};
      let cartResponse = formValues[`Business_cartDocsRes_${iter + 1}`] && formValues[`Business_cartDocsRes_${iter + 1}`].value && IsJsonString(formValues[`Business_cartDocsRes_${iter + 1}`].value) ? JSON.parse(formValues[`Business_cartDocsRes_${iter + 1}`].value) : {};
      let accountDetailsTemp = IsJsonString(formValues.Business_uploadDocumentsLogs.value) ? JSON.parse(formValues.Business_uploadDocumentsLogs.value)[iter] : formValues.Business_uploadDocumentsLogs.value[iter];
      let cartResponseAvailable = Object.keys(cartResponse).length > 0 ? true : false;
      let ifscConfig: any = {
        url: `${ifscApi}`,
        data: {
          ifsc: accountDetailsTemp.bankifsc && accountDetailsTemp.bankifsc.value
        },
        method: "POST"
      };
      const ifscResponse = await serviceApi(ifscConfig);
      try {
        if (ifscResponse.data && ifscResponse.data.status) {
          accountDetails.push({
            account_number: accountDetailsTemp.AcNumber && accountDetailsTemp.AcNumber.value,
            account_type: accountDetailsTemp.account_type && accountDetailsTemp.account_type.value,
            bank_name: ifscResponse.data.data && ifscResponse.data.data[0].bankName,
            average_bank_balance: cartResponseAvailable ? cartResponse.average_bank_balance : finBitResponse.average_bank_balance,
            average_bank_deposit: cartResponseAvailable ? cartResponse.average_bank_deposit : finBitResponse.average_bank_deposit,
          });
          accountDetailswithAddress.push({
            account_number: accountDetailsTemp.AcNumber && accountDetailsTemp.AcNumber.value,
            account_type: accountDetailsTemp.account_type && accountDetailsTemp.account_type.value,
            bank_name: ifscResponse.data.data && ifscResponse.data.data[0].bankName,
            average_bank_balance: cartResponseAvailable ? cartResponse.average_bank_balance : finBitResponse.average_bank_balance,
            average_bank_deposit: cartResponseAvailable ? cartResponse.average_bank_deposit : finBitResponse.average_bank_deposit,
            bank_address: ifscResponse.data.data && ifscResponse.data.data[0].branchAddress,
            branch_name: ifscResponse.data.data && ifscResponse.data.data[0].branchName,
            ifsc_code: ifscResponse.data.data && ifscResponse.data.data[0].ifscCode,
            account_holder_name: accountDetailsTemp.AcHolderName && accountDetailsTemp.AcHolderName.value,
          });
        }
      } catch (ifscError) {
        console.log("IFSC Error");
      };
    }
  }
  if (accountDetails.length !== 0) return { "tempa8var_accountDetailsFinalAcceptance": { value: JSON.stringify(accountDetails) } }
}

export type RE_ASSIGN_RESPONE = {
  status: boolean,
  data: { taskStatus: string, assignedTo: string, modifications?: any | object },
  message: any | string,
}

export async function reAssignFileBranchHead({ pincode, instanceId }: { pincode: string, instanceId: string }): Promise<Partial<RE_ASSIGN_RESPONE>> {
  try {
    const config: any = {
      url: reAssignToBranchHead,
      method: 'POST',
      data: {
        pincode,
        instanceId
      }

    }
    const dataResp = await serviceApi(config);
    if ([200, 204].includes(dataResp.status) && customeGet(dataResp, 'data.taskStatus', '') === 'Reassigned') {
      return {
        status: true,
        data: dataResp.data,
        message: '',
      }
    } else return dataResp.data
  } catch (error) {
    return {
      status: false,
      message: error,
    }
  }
}
export const isPropertyProductAvail = (formValue: any) => ['lap', 'combo'].includes(customeGet(formValue, 'customer_productType.value', '')) ? true : false;
export const isAssetProductAvail = (formValue: any) => ['apl'].includes(customeGet(formValue, 'customer_productType.value', '')) ? true : false;


export const getshortId = () => randomstring.generate({ length: 9, charset: "alphanumeric" });
interface BillDiscountingReduxState {
  buyerDetails: { totalCnt: number | string, currentCnt: number | string },
  buyerListForInvoice: {
    activeBuyer: string,
    order: string[],
  }
}

const buyerMandatoryVariables: string[] = [
  "_id",
  "businessName",
  "businessRegistered",
  "isGstPresent",
  "gstNumber",
  "ownerName",
  "ownerDesignation",
  "ownerMobileNo",
  "ownerEmailId",
  "addressDetails",
  "dedupeResp",
  "dedupeVerified",
  "registrationType",
  "registrationNumber"
]
const invoiceDataVariables: string[] = [
  "_id",
  "invoiceImgKey",
  "buyerName",
  "buyerObjId",
  "invoiceNumber",
  "invoiceAmount",
  "invoiceDueDate",
  "repaymentDueDate",
  "invoiceDate",
  "paymentTerms"
]
export async function billDiscountingVariables(formValue: any, reduxState: Partial<BillDiscountingReduxState>) {
  // if (1 < 2) return null;

  let formKeys = Object.keys(formValue);
  const buyerTotalCnt = Number(reduxState.buyerDetails?.totalCnt)
  const result: any = { assetBDBuyerRecords: [], assetBDInvoiceRecords: [] };
  for (let buyerCnt = 1; buyerCnt <= buyerTotalCnt; buyerCnt++) {
    const generateIdBuyer = getshortId();
    let eachBuyerData: any = {
      addressDetails: {},
      dedupeResp: {},
      _id: { type: 'string', valueInfo: {}, value: generateIdBuyer }
    };

    const eachInvoiceData: any = {}
    const invoiceDocList: any = {}
    const getMobileNum = a8GetFunction({ object: formValue, path: `ownerMobileNo-${buyerCnt}.value`, defValue: 0 })
    const appId = a8GetFunction({ object: formValue, path: `application_Id.value`, defValue: 0 })
    const dedupeResp = await mobileNumDedupe({ "phoneNumber": getMobileNum, "application_id": appId });
    if (dedupeResp === false || dedupeResp === 'apiFailed' || !dedupeResp) {
      console.error('mobile number dedupe api failed')
    } else {
      eachBuyerData.dedupeResp.phoneDedupeRes = dedupeResp;
      const businessKycReq = await getBdCustKycReq(formValue, buyerCnt, dedupeResp, true);
      const businessDedupe = await businessDedupeCheck({ ...businessKycReq, "application_id": appId })
      if (businessDedupe && businessDedupe.request_status === "success") {
        eachBuyerData.dedupeResp.businessDedupeRes = businessDedupe?.body;
        const dedupeResp = await urnDedupePayload(businessDedupe);
        if (dedupeResp !== 'empty' && dedupeResp) {
          eachBuyerData.dedupeResp.existCustBusInfo = dedupeResp;
        }
        if (!dedupeResp) break;

      }
    }
    eachBuyerData['dedupeVerified'] = { value: true, type: "boolean", valueInfo: {} }
    for (let key of formKeys) {
      const invoiceVariable = key.startsWith('invoice') && key.includes(`_${buyerCnt}_`);
      const address = key.includes(`billDiscountingAddress_${buyerCnt.toString()}_`)
      const nonAddressBuyer = key.includes(`-${buyerCnt}`);
      if (address || nonAddressBuyer) {
        if (address) {
          let addrKey = key.replace(`billDiscountingAddress_${buyerCnt.toString()}_`, '');
          addrKey = addrKey.slice(0, 1).toLowerCase() + addrKey.slice(1);
          if (addrKey === 'addrHNo') addrKey = 'addrHno'
          if (addrKey === 'addrLandMark') addrKey = 'addrLandmark'
          eachBuyerData.addressDetails.Business = {
            ...eachBuyerData?.addressDetails?.Business,
            [addrKey]: formValue[key]
          }



        } else {
          const variableVal = a8GetFunction({ object: formValue, path: `${key}.value`, defValue: '' });
          const variableValInfo = a8GetFunction({ object: formValue, path: `${key}.valueInfo.value`, defValue: variableVal });
          const buyerOtherVarKey = key.slice().replace(`-${buyerCnt}`, '');
          if (!buyerMandatoryVariables.includes(buyerOtherVarKey)) continue;
          eachBuyerData[buyerOtherVarKey] = { value: variableValInfo, valueInfo: {}, type: 'string' }
        }
      }
      if (invoiceVariable) {
        const changeKey = key.split('-')[1].split('_')[0]
        if (!invoiceDataVariables.includes(changeKey)) continue;
        const dateValue = changeKey.endsWith('Date') ? { type: "String", value: formValue[key].valueInfo.dateIsoFormate, valueInfo: {} } : '';
        eachInvoiceData[`invoice${key.slice(-1)}`] = {
          ...eachInvoiceData[`invoice${key.slice(-1)}`],
          [changeKey]: dateValue || formValue[key]
        }
      }
    }
    const invoiceKey = Object.keys(eachInvoiceData);
    for (let invoiceKeyStart = 0; invoiceKeyStart <= invoiceKey.length - 1; invoiceKeyStart++) {
      const buyerAndInvoiceCnt = `${buyerCnt}_${invoiceKeyStart + 1}`
      const invoiceId = getshortId();

      eachInvoiceData[invoiceKey[invoiceKeyStart]]['_id'] = { value: invoiceId, type: "string", valueInfo: {} };
      eachInvoiceData[invoiceKey[invoiceKeyStart]]['buyerName'] = { value: generateIdBuyer, type: "string", valueInfo: {} };
      eachInvoiceData[invoiceKey[invoiceKeyStart]]['buyerObjId'] = { value: generateIdBuyer, type: "string", valueInfo: {} };
      eachInvoiceData[invoiceKey[invoiceKeyStart]]['invoiceImgKey'] = { value: `buyerInvoiceDoc_${invoiceId}`, type: "string", valueInfo: {} };
      const imageValue = imageUpdateFormateHandler(formValue[`invoice-buyerInvoiceDoc_${buyerAndInvoiceCnt}`])
      invoiceDocList[`buyerInvoiceDoc_${invoiceId}`] = { value: imageValue, type: "string", valueInfo: {} };


    }
    let invoiceDataObj = Object.values(eachInvoiceData)
    result[`assetBDBuyerRecords`] = result[`assetBDBuyerRecords`].concat(eachBuyerData)
    result[`assetBDInvoiceRecords`] = result.assetBDInvoiceRecords.concat(invoiceDataObj)
    result[`invoice_img`] = {
      ...result[`invoice_img`],
      ...invoiceDocList
    }
    await sleep(500)
  }
  return result
}


export async function urnDedupePayload(inditualKyc: any) {
  try {
    const { individual_urn, primary_business_urn, secondary_business_urn, bus_kyc_urn_bd } = inditualKyc.body;
    let urn_reqpayload: any = {}; let urnsMap = [];
    if (isValidParamData(individual_urn)) { urnsMap.push(individual_urn) }
    if (isValidParamData(primary_business_urn)) { urnsMap.push(primary_business_urn) }
    if (isValidParamData(secondary_business_urn)) { urnsMap.push(secondary_business_urn) }
    if (isValidParamData(bus_kyc_urn_bd)) { urnsMap.push(bus_kyc_urn_bd) }
    if (!urnsMap.length) return 'empty'
    urn_reqpayload['urn'] = urnsMap = Array(new Set([].concat.apply([], urnsMap)));
    urn_reqpayload['existing_customer'] = inditualKyc.body.existing_customer;
    const urnResp = await UrnNumberGetting(urn_reqpayload);
    if (!urnResp || urnResp === 'apiFailed') { return; }
    let bd_buyerBusUrn = !isValidParamData(primary_business_urn) && isValidParamData(bus_kyc_urn_bd) ? bus_kyc_urn_bd : primary_business_urn;
    const existingCustInfo = urnResp.businessDetails.find((v: any) => v.businessURN === bd_buyerBusUrn)
    const { applicantDetails, coApplicantDetails, businessRegProofs, ...rest } = existingCustInfo;
    return rest;
  } catch (error) {
    console.log(error)
    return false;
  }
}



export async function getBdCustKycReq(formValues: any, member: number | string, phoneDedupeRes: any, phoneDedupePresent: any) {
  let customerKycs: any = {}; customerKycs.kyc_businessDocs = []; customerKycs.kyc_phoneDocs = {}; customerKycs.kyc_phoneDocs.primary_urn = {}; customerKycs.kyc_phoneDocs.primary_urn.business = []; customerKycs.kyc_phoneDocs.primary_urn.individual = [];
  let buyerInfo = formValues;
  console.log(buyerInfo, 'buyerInfo..');
  const isGstPresentVar = `isGstPresent-${member}`;
  const gstNumberVar = `gstNumber-${member}`;
  const registrationTypeVar = `registrationType-${member}`;
  const registrationNumberVar = `registrationNumber-${member}`;
  //kyc Resp...
  console.log(customeGet(buyerInfo, `${isGstPresentVar}.value`, '').toLowerCase() === 'yes' && customeGet(buyerInfo, `${gstNumberVar}.value`, ''))
  if (customeGet(buyerInfo, `${isGstPresentVar}.value`, '').toLowerCase() === 'yes' && customeGet(buyerInfo, `${gstNumberVar}.value`, '')) { customerKycs.kyc_businessDocs.push({ 'type': 'gstno', 'number': customeGet(buyerInfo, `${gstNumberVar}.value`, null) }) }
  if (customeGet(buyerInfo, `${isGstPresentVar}.value`, '').toLowerCase() === 'no' && customeGet(buyerInfo, `${registrationTypeVar}.valueInfo.value`, '') === 'Udyam_RegNo' && customeGet(buyerInfo, `${registrationNumberVar}.value`, '')) { customerKycs.kyc_businessDocs.push({ 'type': 'udyamregistration', 'number': customeGet(buyerInfo, `${registrationNumberVar}.value`, '') }) }

  if (customeGet(buyerInfo, `${isGstPresentVar}.value`, '').toLowerCase() === 'no' && customeGet(buyerInfo, `${registrationTypeVar}.valueInfo.value`, '') !== 'Udyam_RegNo' && customeGet(buyerInfo, `${registrationNumberVar}.value`, '')) {
    let otherBusRegType = selectBusinessRegistrationProofDocs.find(el => el.value === customeGet(buyerInfo, `${registrationTypeVar}.valueInfo.value`, ''));
    if (customeGet(otherBusRegType, 'dedupeChkType', null)) { customerKycs.kyc_businessDocs.push({ 'type': customeGet(otherBusRegType, 'dedupeChkType', null), 'number': customeGet(buyerInfo, `${registrationNumberVar}.value`, '') }) }
  }

  // Phone Dedupe Resp..
  if (phoneDedupePresent) {
    let bodyData = phoneDedupeRes || {};
    if (customeGet(bodyData, 'phone_number', '')) { customerKycs['kyc_phoneDocs']['number'] = bodyData.phone_number }
    if (customeGet(bodyData, 'existing_customer', '')) { customerKycs['kyc_phoneDocs']['existing_customer'] = bodyData.existing_customer }
    if (isValidParamData(customeGet(bodyData, 'primary_urn.business', ''))) { customerKycs.kyc_phoneDocs.primary_urn.business = bodyData.primary_urn.business }
    if (isValidParamData(customeGet(bodyData, 'primary_urn.individual', ''))) { customerKycs.kyc_phoneDocs.primary_urn.individual = bodyData.primary_urn.individual }
    // false case - 
    if (!isValidParamData(customeGet(bodyData, 'primary_urn.business', ''))) { customerKycs.kyc_phoneDocs.primary_urn.business = 'nan' }
    if (!isValidParamData(customeGet(bodyData, 'primary_urn.individual', ''))) { customerKycs.kyc_phoneDocs.primary_urn.individual = 'nan' }
  }
  console.log(JSON.stringify(customerKycs), 'buyerInfoKycs')
  return customerKycs;
}


export async function getVariables(id: string) {
  try {
    const { data } = await api.get(getAllValuesForParticularInstance(id));
    console.log(data, '..........')
    return data;

  } catch (e) {
    console.error(e)
    return false;
  }
}

export function findLocality() {
  return new Promise((resolve, reject) => {
    isLocationEnable(navigator.geolocation.getCurrentPosition(async (position) => {
      const latitude = position?.coords?.latitude, longitude = position?.coords?.longitude;
      let localityResp = await axios.get(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
      let response = await localityResp.data;
      resolve(response)
    }, () => { console.log('unable to get location'); reject('unable to get location') }, {
      enableHighAccuracy: true,
      maximumAge: Infinity
    }), () => { reject('unable to get location') })
  })

}


export function formatDateImgUpdate(date: any) {
  // Get ISO 8601 format string
  var isoString = date.toISOString();

  // Extract time zone offset
  var offsetHours = padZero(Math.abs(date.getTimezoneOffset() / 60));
  var offsetMinutes = padZero(Math.abs(date.getTimezoneOffset() % 60));
  var offsetSign = date.getTimezoneOffset() < 0 ? "+" : "-";

  // Construct the formatted time zone offset string
  var offsetString = offsetSign + offsetHours + offsetMinutes;

  // Replace the time zone offset part of the ISO string
  var formattedDate = isoString.replace("Z", offsetString);

  return formattedDate;
}

function padZero(num: any, length?: any) {
  length = length || 2;
  return ('00' + num).slice(-length);
}
