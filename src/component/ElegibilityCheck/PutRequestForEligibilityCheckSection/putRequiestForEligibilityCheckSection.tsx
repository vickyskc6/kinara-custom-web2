import { message } from "antd";

import { APP_BASEURL, api, serviceApi } from "../../../baseUrl/baseUrl";
import {
  getSpoke,
  checkActivityCount,
  // eligibilityCheckTaskCompleteUrl,
  // eligibityCheckUrlType,
  // eligibilityCheckContructUrl,
  exinstingDedupe,
  // exitingCustomerEligibilityCheck,
  detailedDedupeCheck,
  multiProcessVarApi,
  forCloserApi,
  applicationIdGenerate,
  submitFormShortUrl,
  highmarkBasic,
  // propertyEligiblity,
  getCurrentStatus,
  // getAllValuesForParticularInstance,
  // pushDataDW,
  businessStructure,
  // businessTypes,
  leadFirsthit,
  leadEligibility as leadEligibilityUrl,
  mdmEndpoints,
  serviceApp,
  employeeLogin
} from "../../../constant/Api";
import { customeGet, YearMonthDateformatDate } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import { getFieldValues } from "../../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
import { retrieveItem, storeItem } from "../../IncomeVerification/Helper/helper";
import { IsJsonString } from "../../../store/actions/loanApprovalActionCreator";
import { persitVariableVar } from "../../../chatBot";
import { BusinessAddr_Map, BusinessReg_pvtMap } from "../../../mapingValue/mapingValue";
import { BusinessReg_soloMap } from "../../../assets/languageStrings/BusinessDetails/businessDetialMapingVal";
import { genderMdmMapping } from "../../BillDiscounting/commonMethod";
// import { processVariableUpdate } from "../../BusinessDetails/businessDetailsServices/BusinessDetailsServices";


//current stage

export async function currentStageUpdate(id: any, curretnStage: any) {
  try {
    // let { eligiblecurrentState } = eligibityCheckUrlType;

    // let currentStageAPi = eligibilityCheckContructUrl(id, eligiblecurrentState);

    //current state
    let currentStateRequest = api.put(`${APP_BASEURL}engine-rest/process-instance/${id}/variables/currentStage`, {
      type: "string",
      value: curretnStage,
    });

    return currentStateRequest;
  } catch (error) {
    console.log(error.message);
  }
}

// applicant id
export const applicantId = async () => {
  try {
    const applicationDynamicId = await serviceApi.get(applicationIdGenerate);
    return applicationDynamicId.data && applicationDynamicId.data.status && applicationDynamicId.data.data.application_Id ? applicationDynamicId.data.data.application_Id : false;


  } catch (error) {
    return false;
    // let minm = 1000000,
    //   maxm = 9999999;
    // let applicationId = Math.floor(Math.random() * (maxm - minm + 1)) + minm;
    // return `KN${applicationId}`;
  }

};

//get spoke

export const getSpokeValues = async (pinCode: any, id: any, assignToAgent = false) => {
  let data = { pincode: `${pinCode}` };
  try {
    let getSpokeReq = await serviceApi({ url: getSpoke, method: "post", data: data, });
    if (getSpokeReq.data && getSpokeReq.data.message === "") {
        
      //  getSpokeReq.data.data[0]
      // call spoke related api
      // if (getSpokeReq.data.data.length === 1) {
        let getSpokeRes = getSpokeReq.data.data?.filter((item:any) => item.role_designation === "Sales Officer");
        let empVerifyData = await emplVerifyData(getSpokeRes[0], id);
          
        if (empVerifyData) {
          let spokeValue = getSpokeRes[0], employeeVerifyRespVal = empVerifyData
          return { spokeValue, employeeVerifyRespVal }
        } return '';
      // } 
      // else {
      //   // "spoke value morethan one "
      //   let salesOfficerId = await checkActivityLeastCount(getSpokeReq.data.data);
      //   if (!salesOfficerId) return { spokeValue: false, employeeVerifyRespVal: false };
      //   let { leastActivityCountUser } = salesOfficerId.data.data;
      //   console.log(getSpokeReq.data.data)
      //   let getLeastCountSpokeAgent = getSpokeReq.data.data.filter((value: any) => value.role_designation === salesOfficerId['availableRole'] && value.officer_id === leastActivityCountUser);


      //   // SpokeRelatedDataCall(getLeastCoutSpokeAgent[0], id);
      //   let empVerifyDataresp = await emplVerifyData(getLeastCountSpokeAgent[0], id);


      //   if (empVerifyDataresp) {
      //     let employeeVerifyRespVal = empVerifyDataresp, spokeValue = getLeastCountSpokeAgent[0];
      //     return { spokeValue, employeeVerifyRespVal }
        // }
      // }
    } else message.info(getSpokeReq.data.message); return false;
  } catch (error) {

    return false;
  }
};

//if spoke value more than one then we call this api
const checkActivityLeastCount = async (arrOfData: any[]): Promise<any> => {
  let spokeValue: any = [];
  let availableRole = 'Branch Head';
  arrOfData.filter((value: any, index: any) => value.role_designation === 'Branch Head' && spokeValue.push(value.officer_id));
  if (!spokeValue.length) {
    arrOfData.filter((value: any, index: any) => value.role_designation === 'Sales Officer' && spokeValue.push(value.officer_id));
    availableRole = 'Sales Officer';
  }
  if (!spokeValue.length) { /* message.info(`There is no Branch Head and sales officer available for this pincode`); */ return false; }
  let checkActivityLeastCount = await serviceApi.post(checkActivityCount, spokeValue);
  return { ...checkActivityLeastCount, availableRole };
};


//employee verify 
async function emplVerifyData(spoke: any, id: any) {
  try {
    let { officer_id } = spoke;

    let formateEmpVerifyValue = await serviceApi({
      method: "post",
      url: employeeLogin,
      data: {
        employeeCode: `${officer_id}`,
        officialMailId: "",
      },
    });
    if (!formateEmpVerifyValue.data.status && formateEmpVerifyValue.data.message) {
      message.info(formateEmpVerifyValue.data.message);
      return false;
    }

    let employeeVerifyData = formateEmpVerifyValue.data.data;
    if (employeeVerifyData) {

      let stringyfyBodyVal = JSON.stringify(employeeVerifyData);

      // let empVerifyAPi = eligibilityCheckContructUrl(
      //   id,
      //   eligibityCheckUrlType.eligibilityCheckEMp_Veryfy_resp
      // );
      let EmpverifyReq = await api.put(`${APP_BASEURL}engine-rest/process-instance/${id}/variables/emp_verify_resp`, {
        type: "String",
        value: stringyfyBodyVal,
      });
      return EmpverifyReq.status === 200 || EmpverifyReq.status === 204 ? employeeVerifyData : '';
    }

  } catch (error) {
    console.log(error.message);
  }
}





//a8 dedupe check then update is A8_Dedupe_Verified this variables

export const a8DedupeProcessVariableUpdate = async (id: any, val: any) => {
  // eligibilityCheckContructUrl(id, eligibityCheckUrlType.A8_Dedupe_Verified),
  let a8DedupeResponse = await api.put(
    `${APP_BASEURL}engine-rest/process-instance/${id}/variables/A8_Dedupe_Verified`,
    {
      type: "Boolean",
      value: val,
    }
  );
  return a8DedupeResponse;
};



//task completion steps(eligibiltyStatus  component) form submit

export const formSubmitTastCompletionReq = async (id: any | any, type: any | any, value: any, process: any, restVariable?: any) => {
  try {
    let taskCompletionState = await api.post(submitFormShortUrl(id), {
      variables: {
        ...(value && { [process]: { type: "String", value } }),
        ManuallyRejected: { type: "String", value: "false" },
        ...(restVariable && { ...restVariable })
      },
    });
    console.log(taskCompletionState);
    return true;
  } catch (error) {
    return false;
  }
};





//existing customer flow

export async function ExistingCustomerPanNumber(panNum: any, applicationId: any, otherDocType = "Pan Card") {

  try {

    let existingDedupe = await serviceApi.post(exinstingDedupe, JSON.stringify({
      cust_pan: panNum,
      cust_mobile: '',
      OtherDocs: [{
        doc_type: otherDocType,
        doc_number: panNum
      }]
    }));

    if (existingDedupe.data.status) {
      let dedupeVal = existingDedupe.data && existingDedupe.data.data && existingDedupe.data.data.rel_details;
      if (dedupeVal) return dedupeVal[0] ? dedupeVal : 'NewFlow';
      else return 'NewFlow'
    } else return 'apiFailure'

  } catch (error) {
    return 'apiFailure';
  }
}


//forecloser api
export async function foreCloserCheckHandler(accountId: any) {
  try {

    let foreCloserResp = await serviceApi.post(forCloserApi, { 'account_id': accountId, 'value_date': YearMonthDateformatDate() })
    if ((foreCloserResp.data.status) && foreCloserResp['data']['data']['transactionSummary']) {
      return await foreCloserResp['data'];
    } else return false
  } catch (error) {
    console.log(error.message);
    return false;
  }
}

//detailed dedupe api


export async function detailedDedupeApi(panNum: any) {
  try {
    let detailedDedupeApi = await serviceApi.post(detailedDedupeCheck, { "OtherDocs": [{ "doc_type": "Pan Card", "doc_number": `${panNum}` }] });
    if (detailedDedupeApi.data.status) {
      return detailedDedupeApi.data;
    } return 'apiFailure'

  } catch (error) {
    console.log(error.message)
    return false
  }
}



//all processVarUpdate api handler 

export const allProcessVarUpdateHandler = async (instanceId: any, variables: any, deletion = false) => {
  try {
    let processVarUpdate: any;
    if (!deletion) {
      const stateVar = persitVariableVar();
      const mappingVal = { mdmMapVariable: { value: JSON.stringify(JSON.parse(stateVar.eligibilityContainer).mdmMapping), type: 'json' } }
      processVarUpdate = await api.post(multiProcessVarApi(instanceId), { modifications: { ...variables, 'lastUpdatedTime': { value: `${new Date().toISOString()}`, type: 'String', valueInfo: {} }, ...mappingVal }, deletions: [] })
    }
    if (deletion) processVarUpdate = await api.post(multiProcessVarApi(instanceId), { modifications: {}, deletions: [...variables] })
    if (processVarUpdate.status === 200 || processVarUpdate.status === 204) {
      return true
    } else return false;
  } catch (error) {
    return false;
  }
}




//existing customer values 

export const sectionpopulatore = (sectionName: any, value: any, props: any) => {
  if (!sectionName) return;
  props.change(sectionName, (fieldValue: any, allValues: any) => {
    return { ...(allValues && allValues[sectionName] && { ...allValues[sectionName] }), ...value }
  })
}
export const sectionpopulatoreOutSideForm = (sectionName: any, value: any, change: any) => {
  change(sectionName, (fieldValue: any, allValues: any) => {
    return { ...(allValues && allValues[sectionName] && { ...allValues[sectionName] }), ...value }
  })
}



///web camera is available or not 
export const iswebCameAvailable = () => {
  //  (navigator.getUserMedia || navigator.webkitGetUserMedia ||navigator.mozGetUserMedia ||navigator.msGetUserMedia);

  let md = navigator.mediaDevices;
  if (!md || !md.enumerateDevices) return false;
  else return true;
}


export const isMobileDevice = () => (typeof window.orientation !== "undefined") || (navigator.userAgent.indexOf('IEMobile') !== -1);

///custom event logger update proess variable list

export const customeEventLoggerUpdateVarList = [
  "RejectionReason",
  "RejectStageReporting",
  "RejectedDate",
  "reAssign_prevEmployeeCode",
  "RejectReasonObject",
  "ApplicationRejectedBy",
  "ApplicationStatus",
  "emp_verify_resp",
  "agentBranchInfo",
  "startedBy",
  "application_Id",
  "customerType",
  "applicationSource",
  "pincode",
  "eligibile_BusinessName",
  "businessOwnerName",
  "currentTask",
  "currentStage",
  "partnerCode",
  "eligibility_Status",
  "screeningCust_Status",
  "businessType",
  "sector",
  "subsector",
  "haveGst",
  "vintage",
  "Applicant_credit_Score",
  "Applicant_commercial_cibil_Score",
  "CoApp_Family_credit_Score",
  "CoApp1_credit_Score",
  "calculateLoanAmount",
  "annualTurnOver",
  "TotalLoanAmount",
  "InterestRate",
  "Tenure",
  "KinaraEMI",
  "loanPurpose",
  "loanAmount",
  "loanTerm",
  "lastUpdatedTime",
  "mobileNumber",
  "is_Application_Approved",
  "application_Rejection_Reason",
  "campaign",
  "StartprocessGeolocation",
  "customerFlowType",
  "averageMonthlyRevenue",
  "calculateLoanAmountDSResponse",
  "assignCoLender",
  "colendingStatus",
  "colendingStatusResponseTimeStamp",
  "assignCoLenderDSTimestamp",
  "perdixLoanInsertionTimestamp",
  "colendingStatusResponse",
  "coLendingPartnerGeolocation",
  "businessStructure",
  "mdmMapVariable",
  "sectorValue",
  "subsectorValue",
  "loanPurposeValue",
  "businessStructureValue",
  "businessTypeValue"
];

///multiple foreclosure data find
export async function findMultiForeClosureData(accArr: any) {
  // return new Promise((resolve,rejects)=> {
  let foreCloserData: any = [];
  if (accArr.length) accArr.map(async (value: any, Index: any) => foreCloserData.push(value.account_number))
  if (!foreCloserData.length) return false;
  const data: any = await foreCloserData.map(async (id: any) => await serviceApi.post(forCloserApi, { 'account_id': id, 'value_date': YearMonthDateformatDate() }))
  const promiseResp = await Promise.all(data)
  const returnData: any = [];
  promiseResp.map((response: any) => {
    if ((response.data.status) && response['data']['data']['transactionSummary']) {
      return returnData.push(response['data']);
    } else return returnData.push(false)
  })

  return returnData

}



//eligibilityCheck basic

export const highmarkBasicHandler = async (data: object) => {
  try {
    const highmarkBasicResp = await serviceApi.post(highmarkBasic, data);
    if (highmarkBasicResp.data && highmarkBasicResp.data.status && highmarkBasicResp.data.xml) { return highmarkBasicResp.data }
    else if (highmarkBasicResp.data.status && highmarkBasicResp.data.highmarkBasicRedirectURL) return highmarkBasicResp.data;
    else throw new Error("Something went wrong please try again");
  } catch (error) {
    message.info(error && error.message ? error.message : 'Please try again later')
    return false
  }
}

export const propertyEligibilityCheck = async (data: any, indexOfProperty: number = 1, originalProp?: String) => {

  const isPropertyGiftDeed = getFieldValues(data, `property_isPropertyGiftDeed_${indexOfProperty}`);

  try {
    const payload = {
      application_id: data[`application_Id`].value,
      property_type: data[`property_collateralCategory_${indexOfProperty}`].value,
      occupancy_type: data[`property_occupancyType_${indexOfProperty}`].value,
      isApplicantPropertyOwner: data[`property_isApplicantOwner_${indexOfProperty}`].value.toLowerCase(),
      applicantPropertyOwnerRelation: getFieldValues(data, `property_ownerApplicantRelation_${indexOfProperty}`),
      coowner_count: String(data[`property_coownerCount_${indexOfProperty}`].value),
      coowner_below_minage: data[`property_coownerBelowMinAge_${indexOfProperty}`].value.toLowerCase(),
      coowner_above_maxage: data[`property_coownerAboveMaxAge_${indexOfProperty}`].value.toLowerCase(),
      declared_property_value: data[`property_approxValue_${indexOfProperty}`].value,
      activeloan_against_property: data[`property_currentLoanPresent_${indexOfProperty}`].value.toLowerCase() === 'yes' ? "true" : "false",
      property_pincode: String(data[`property_pincode_${indexOfProperty}`].value),
      original_docs: customeGet(data, `property_originalDocsPresent_${indexOfProperty}.value`, "").toLowerCase(),
      requiredLoanAmount: data[`loanAmount`].value,
      product_type: "lap",
      propertyNo_index: indexOfProperty,
      isPropertyGiftDeed: isPropertyGiftDeed ? isPropertyGiftDeed.toLowerCase() : isPropertyGiftDeed,
      noOfTenants: getFieldValues(data, `property_noOfTenants_${indexOfProperty}`),
      propGiftRegSixtyDaysBefore: getFieldValues(data, `property_propGiftRegSixtyDaysBefore_${indexOfProperty}`)?.toLowerCase(),
    };
    return payload;
    // const propertyEligibilityResp: any = await serviceApi.post(propertyEligiblity, payload);
    // if (!propertyEligibilityResp || !propertyEligibilityResp.data.status) return propertyEligibilityResp.data;
    // else if (propertyEligibilityResp || propertyEligibilityResp.status) return propertyEligibilityResp.data;
    // else throw new Error("Something went wrong please try again");
  } catch (error) {
    console.log(error)
    message.info(error && error.message ? error.message : "Please try again later");
    return false;
  }
};

export const getCurrentAppStatusHandler = async (appId: string) => {
  try {
    const data = {
      "variables": [
        {
          "name": "application_Id",
          "operator": "eq",
          "value": appId
        }
      ]
    }
    const currentAppStatusResp = await api.post(getCurrentStatus, data);

    if (currentAppStatusResp.status === 200) {
      return currentAppStatusResp.data[0] || false;
    }
  } catch (error) {
    return false;
  }
}

export function handleForeclosureEmi(valueStatus: any, formValues: any) {
  let foreclosetPos = getFieldValues(formValues, 'ExistingCust_foreclose_totPos');
  if (foreclosetPos) {
    let ExistingCust_foreclose_Details = getFieldValues(formValues, 'ExistingCust_foreclose_Details', 'JSONString');
    let foreCloseEmi = customeGet(ExistingCust_foreclose_Details[0], `emi_amount`, '');
    if (foreCloseEmi && parseInt(valueStatus)) {
      let tempaForeCloseEmi = parseInt(foreCloseEmi) + parseInt(valueStatus);
      // fieldPopulator('tempa8var_loanTermForeclose', { type: 'String', value: tempaForeCloseEmi })
      return tempaForeCloseEmi;
    }
  }
}


//get business structure
export async function getBusinessStructure() {
  try {
    const { data } = await serviceApi.get(businessStructure);
    return data;
  } catch (error) {
    return {
      status: false,
      message: error.message ? error.message : 'something went wrong..'
    }
  }
}


export async function getMdmData({ endPoint, query = {} }: { endPoint: string, query?: any }) {

  try {
    const urlEndPoint: any = mdmEndpoints;
    const getEndPoint = urlEndPoint[endPoint]
    if (!getEndPoint) throw new Error('Invalid endpoint please check.')
    const baseUrl = `${APP_BASEURL}${serviceApp}`;
    const config: any = {
      url: `${baseUrl}${getEndPoint}`,
      data: query,
      method: "POST"
    }
    const { data } = await serviceApi(config)
    return data;
  } catch (error) {
    return {
      status: false,
      message: error.message,
    }
  }
}



export async function getMdmDatas({ name, query_type, query_category }: { name: string, query_type: string, query_category?: any }) {

  try {
    let getItem: any = retrieveItem(name);
    console.log(getItem, 'getItem...')
    if (getItem) return getItem;
    const query = {
      "query_type": query_type,
      "query_category": query_category
    }
    let response = await getMdmData({ endPoint: 'independent', query });
    if (response.status && response.data && Array.isArray(response.data) && response.data.length) {
      const datas: Array<{ label: string, value: string }> = response.data.map(({ attribute_type_name: value, code }: { attribute_type_name: string, code: string }) => ({ label: value, value: code, id: value }))
      storeItem({ item: datas, name: name })
      return datas;
    }
  } catch (error) {
    console.log('error:', error)
  }
}


export const getBusinessSectors = async ({ dataType = '', formValue }: { dataType: string, formValue: any }) => {
  // const global: any = globalThis;

  try {
    if (!dataType) return false;

    const businessType = getFieldValues(formValue, 'businessType')
    const sector = getFieldValues(formValue, 'sector');
    let getItem: any = retrieveItem(dataType);
    if (getItem) return getItem

    let query: any = {
      getBusinessType: {},
      getSector: { businessType },
      getSubSector: {
        "businessType": businessType,
        "sector": sector
      }
    };
    let response = await getMdmData({ endPoint: dataType, query: query[dataType] });
    if (response.status && response.data && Array.isArray(response.data) && response.data.length) {
      const businessTypeList: Array<{ label: string, value: string }> = response.data.map(({ value, code }: { value: string, code: string }) => ({ label: value, value: code }))
      storeItem({ item: businessTypeList, name: dataType })
      return businessTypeList;
    }

  } catch (error) {
    if (error.message === "Network Error") {
      message.error("Please check your internet connection");
    }
  }
};


export function getMdmLabel(value: string, query: any, storeName: string) {
  return new Promise((resolve, reject) => {
    getMdmDatas({ name: storeName, ...query }).then(resp => {
      let label = resp.find((v: { value: string, label: string }) => v.value === value)?.label;
      resolve(label)

    }).catch(e => reject(false))
  })
}

// export const techErrorCodeMap = [400, 401, 500, "400", "401", "500", "TECHNICAL_ERROR"]
export const techErrorCodeMap = [400, 401, 409, 500, "400", "401", "409", "500", "TECHNICAL_ERROR"]

export const getApiErrorResponse = (apiErrorResponse: any) => {
  let errorObj: any = { flag: 'hold', errorMessage: '', code: "" }
  errorObj.errorMessage = apiErrorResponse.message ? apiErrorResponse.message : errorObj.message;
  if (apiErrorResponse.errorMetaData && Array.isArray(apiErrorResponse.errorMetaData) && apiErrorResponse.errorMetaData.length > 0) {
    errorObj.errorMessage = apiErrorResponse.errorMetaData.map((error: any) => error.msg).join(', ');
    errorObj.errorUiMsg = apiErrorResponse.errorMetaData.map((error: any) => error.ui_msg ? error.ui_msg : '').join(', ');
    errorObj.flag = apiErrorResponse.errorMetaData.some((error: any) => techErrorCodeMap.includes(error.code)) ? 'hold' : 'reject';
    errorObj.code = apiErrorResponse.errorMetaData.map((error: any) => error.code).join(', ')
  }
  return errorObj;
}

export const getBusinessRegDocs = (formValues: object) => {
  let businessType = getFieldValues(formValues, 'businessRegistered');
  return businessType === "LC003" ? getDocsCollection({ formValues, busType: "pvtLtd" }) : getDocsCollection({ formValues, busType: "solo_partner" })
}

const getDocsCollection = ({ formValues, busType }: { formValues: object, busType: string }) => {
  let docsCollection = [];
  if (busType === "pvtLtd") {
    BusinessReg_pvtMap.forEach((busDocs: any) => getFieldValues(formValues, busDocs.ImgParam, 'JSONString', 'url') ? docsCollection.push({ "registrationType": busDocs.regType, "registrationNumber": getFieldValues(formValues, busDocs.RegNoParam) }) : null)
  } else if (busType === "solo_partner") { BusinessReg_soloMap.forEach((busDocs: any) => busDocs.value === getFieldValues(formValues, 'Applicant_BusinessRegProof') ? docsCollection.push({ "registrationType": busDocs.regType, "registrationNumber": getFieldValues(formValues, busDocs.RegNoParam) }) : null) }


  // GST data.
  if (getFieldValues(formValues, 'Applicant_GSTRegCertPresent') === 'YES' && getFieldValues(formValues, 'BusReg_GSTCert_Img', 'JSONString', 'url')) {
    docsCollection.push({ "registrationType": 'GST', "registrationNumber": getFieldValues(formValues, 'GSTCertificate_No') })
  }

  if (getFieldValues(formValues, 'Applicant_GSTRegCertPresent') === 'NO' && getFieldValues(formValues, 'd13addGSTDetails') === 'Yes' && getFieldValues(formValues, 'GSTNumber')) {
    docsCollection.push({ "registrationType": 'GST', "registrationNumber": getFieldValues(formValues, 'GSTNumber') })
  }
  // // udyog aadhaar number
  // if (getFieldValues(formValues, 'Applicant_udhyogRegAvailable') === 'YES' && getFieldValues(formValues, 'Applicant_msmeCertType') === 'Udyog_AadhaarNo') {
  // 	docsCollection.push({ "registrationType": 'Udyog Aadhaar No', "registrationNumber": getFieldValues(formValues, 'Applicant_UdyogAadhaarNo') })
  // }
  // udyam reg number
  if (getFieldValues(formValues, 'Applicant_udhyogRegAvailable') === 'YES' && getFieldValues(formValues, 'Applicant_msmeCertType') === 'Udyam_RegNo') {
    docsCollection.push({ "registrationType": 'Udyam Reg No', "registrationNumber": getFieldValues(formValues, 'Applicant_UdhyamRegNo') })
  }
  // 
  if (getFieldValues(formValues, 'Applicant_OtherBusRegProof')) { docsCollection.push({ "registrationType": getFieldValues(formValues, 'Applicant_OtherBusRegProof'), "registrationNumber": '' }) }
  if (getFieldValues(formValues, 'BusReg_partnerShipDeed_Img', 'JSONString', 'url')) { docsCollection.push({ "registrationType": 'partnership Deed', "registrationNumber": '' }) }

  return docsCollection;
}

export const getFirstHitReq = ({ formValues, custType, entity }: { formValues: object, custType: string, entity?: string }) => {
  let indivKycs = [];
  let businessKycs: any = [];
  let entityTypeObj: any = { "Applicant": 'applicant', "CoApp_Family": 'coApp1', "CoApp1": 'coApp1', "CoApp2": 'coApp2', "CoApp3": 'coApp3', "CoApp4": 'coApp4', "CoApp5": 'coApp5', "Guarantor1": 'guarantor1', "Business": 'business', }
  let application_Id = getFieldValues(formValues, `application_Id`), employeeCode = getFieldValues(formValues, `employeeCode`);
  let mobile_no = custType === 'Applicant' ? getFieldValues(formValues, `mobileNumber`) : getFieldValues(formValues, `${custType}_mobileNumber`);
  let uid_No = custType === 'Applicant' ? getFieldValues(formValues, `aadharNumber`) : getFieldValues(formValues, `${custType}_aadharNumber`);
  let pan_No = custType === 'Applicant' ? getFieldValues(formValues, `panCardNumber`) : getFieldValues(formValues, `${custType}_panCardNumber`);
  let voterid = custType === 'Applicant' ? getFieldValues(formValues, `voterIdNumber`) : getFieldValues(formValues, `${custType}_voterIdNumber`);
  let passport = custType === 'Applicant' ? getFieldValues(formValues, `passportNumber`) : getFieldValues(formValues, `${custType}_passportNumber`);
  let drivinglicenseno = custType === 'Applicant' ? getFieldValues(formValues, `dlNumber`) : getFieldValues(formValues, `${custType}_dlNumber`);
  let leadGeolocation = getFieldValues(formValues, `StartprocessGeolocation`); mobile_no = mobile_no ? mobile_no : getFieldValues(formValues, 'tempa8var_mobileNumber');
  let app_leadId = getFieldValues(formValues, 'Applicant_firstHitResp', 'JSONString', 'leadId');
  let leadId = getFieldValues(formValues, 'leadId'); app_leadId = !app_leadId && leadId ? leadId : app_leadId ? app_leadId : '';
  // Business kycs - 
  if (entity === 'Business') {
    let BusinessRegDocs = getBusinessRegDocs(formValues)
    let certMap = [
      {
        "label": "Business Pan",
        "value": "Business_Pan",
        "regType": "PAN",
        "ImgParam": "BusReg_PAN_Img",
        "RegNoParam": "BusReg_PAN_No",
        "dedupeChkType": "pan",
        "kinaraMapName": "PAN"
      },
      {
        "label": "Memorandum of Association",
        "value": "Memorandum_of_Association",
        "regType": "Memorandum of Association",
        "ImgParam": "BusReg_MOA_Img",
        "RegNoParam": "BusReg_MOA_No",
        "dedupeChkType": "memorandumofassociation",
        "kinaraMapName": "Memorandum of Association"
      },
      {
        "label": "Articles of Association",
        "value": "Articles_of_Association",
        "regType": "Articles of Association",
        "ImgParam": "BusReg_AOA_Img",
        "RegNoParam": "BusReg_AOA_No",
        "dedupeChkType": "articlesofassociation",
        "kinaraMapName": "Articles of Association"
      },
      {
        "label": "Certificate of Incorporation",
        "value": "Certification_of_Incorporation",
        "regType": "Certificate of Incorporation",
        "ImgParam": "BusReg_CIN_Img",
        "RegNoParam": "BusReg_CIN_No",
        "dedupeChkType": "certificateofincorporation",
        "kinaraMapName": "Certificate of Incorporation"
      },
      {
        "label": "Board Resolution Certificate",
        "value": "BoardResolution_Certificate",
        "regType": "Board Resolution Certificate",
        "ImgParam": "BusReg_BoardResolution_Img",
        "RegNoParam": "BusReg_BoardResolution_No",
        "dedupeChkType": "boardresolutioncertificate",
        "kinaraMapName": "Board Resolution Certificate"
      },
      {
        "label": "Shop & Establishment Certificate",
        "value": "ShopEstablishment_Certificate",
        "regType": "S & E",
        "ImgParam": "BusReg_ShopESTCert_Img",
        "RegNoParam": "BusReg_ShopESTCert_No",
        "dedupeChkType": "s&e",
        "kinaraMapName": "S & E"
      },
      {
        "label": "Trade License Certificate",
        "value": "TradeLicense_Certificate",
        "regType": "Trade License Certificate",
        "ImgParam": "BusReg_TradeLicenseCert_Img",
        "RegNoParam": "BusReg_TradeLicenseCert_No",
        "dedupeChkType": "tradelicensecertificate",
        "kinaraMapName": "Trade License Certificate"
      },
      {
        "label": "Factory Registration Certificate",
        "value": "FactoryRegistration_Certificate",
        "regType": "Factory Registration Certificate",
        "ImgParam": "BusReg_FactoryRegCert_Img",
        "RegNoParam": "BusReg_FactoryRegCert_No",
        "dedupeChkType": "factoryregistrationcertificate",
        "kinaraMapName": "Factory Registration Certificate"
      },
      {
        "label": "Small Scale Industry Certificate",
        "value": "SmallScaleIndustry_Certificate",
        "regType": "SSI No",
        "ImgParam": "BusReg_SSICert_Img",
        "RegNoParam": "BusReg_SSICert_No",
        "dedupeChkType": "ssino",
        "kinaraMapName": "SSI No"
      },
      {
        "label": "District/Industrial Certificate",
        "value": "DistrictIndustrial_Certificate",
        "regType": "District/Industrial Certificate",
        "ImgParam": "BusReg_DistrictIndusCert_Img",
        "RegNoParam": "BusReg_DistrictIndusCert_No",
        "dedupeChkType": "districtindustrialcertificate",
        "kinaraMapName": "District/Industrial Certificate"
      },
      {
        "label": "Sales Tax Certificate",
        "value": "SalesTax_Certificate",
        "regType": "Sales Tax Certificate",
        "ImgParam": "BusReg_SalesTaxCert_Img",
        "RegNoParam": "BusReg_SalesTaxCert_No",
        "dedupeChkType": "salestaxcertificate",
        "kinaraMapName": "Sales Tax Certificate"
      }
    ]
    BusinessRegDocs.map(regDocs => {
      if (regDocs && regDocs.registrationType === 'GST') { businessKycs.push({ 'type': 'gstno', 'value': regDocs.registrationNumber }) }
      if (regDocs && regDocs.registrationType === 'Udyam Reg No') { businessKycs.push({ 'type': 'udyamregistration', 'value': regDocs.registrationNumber }) }
      certMap.forEach((certName: any) => certName && regDocs && certName.regType === regDocs.registrationType ? businessKycs.push({ 'type': certName.dedupeChkType, 'value': regDocs.registrationNumber || getFieldValues(formValues, certName.RegNoParam) }) : null)
      return true;
    })

    if (getFieldValues(formValues, 'Applicant_businessAddrMatch') === 'NO' && getFieldValues(formValues, 'Applicant_BusinessAddrProof')) {
      [...BusinessAddr_Map, { label: ' Business Pan', value: 'Business_Pan', regType: "PAN", ImgParam: 'busAddr_PAN_Img', RegNoParam: 'busAddr_PAN_No', dedupeChkType: 'pan', kinaraMapName: 'Business Pan Card No' },]
        .filter(filDocs => !["Latest_Electricity_Bill", "Latest_Water_Bill", "Latest_Telephone_Bill"].includes(filDocs.value))
        .filter(revisedDocs => revisedDocs.value === getFieldValues(formValues, 'Applicant_BusinessAddrProof'))
        .map(busAddrDocs => busAddrDocs.RegNoParam && getFieldValues(formValues, busAddrDocs.RegNoParam) ?
          businessKycs.push({ "type": busAddrDocs.dedupeChkType, "value": getFieldValues(formValues, busAddrDocs.RegNoParam) }) : null)
    }
  }
  // Indiv Kycs...
  if (entity === 'Individual') {
    if (uid_No) { indivKycs.push({ type: 'aadhar', value: uid_No }) }; if (voterid) { indivKycs.push({ type: 'voter', value: voterid }) }
    if (passport) { indivKycs.push({ type: 'passport', value: passport }) }; if (drivinglicenseno) { indivKycs.push({ type: 'licence', value: drivinglicenseno }) }
  }

  let firstHitReqObj = {
    "mobileNumber": String(mobile_no),
    "application_Id": application_Id,
    "pancardNumber": custType === 'Applicant' && entity === 'Individual' ? pan_No : '',
    "employeeCode": employeeCode,
    "leadGeolocation": leadGeolocation,
    "app_leadId": app_leadId,
    "individualKycs": indivKycs,
    "businessKycs": businessKycs,
    "typeOfApplicant": entity === 'Business' ? entityTypeObj[entity] : entityTypeObj[custType],
    "isSwapped": false
  }
  return firstHitReqObj;
}


export async function leadFirstHit({ formValues, custType, entity }: { formValues: object, custType: string, entity: string }) {
  try {
    const payload = getFirstHitReq({ formValues, custType, entity })
    const { data } = await serviceApi.post(leadFirsthit, payload)
    console.log(data)
    return data;



  } catch (error) {
    return {
      status: false,
      message: error.message
    }
  }
}


export async function leadEligibility({ formData }: { formData: any }) {


  try {

    const mobileNumber = getFieldValues(formData, 'mobileNumber')
    const appId = getFieldValues(formData, 'application_Id')
    const businessOwnerName = getFieldValues(formData, 'businessOwnerName')
    const panNumber = getFieldValues(formData, 'panCardNumber')
    //  const empCode = getFieldValues(formData,'empCode')
    const locationVal = getFieldValues(formData, 'StartprocessGeolocation', 'JSONString');
    const eligibile_BusinessName = getFieldValues(formData, 'eligibile_BusinessName');
    const pincode = getFieldValues(formData, 'pincode');
    const avgMonthlyTurnOver = getFieldValues(formData, 'avgMonthlyTurnover');
    const loanAmount = getFieldValues(formData, 'loanAmount');
    const businessLoanReason = getFieldValues(formData, 'businessLoanReason');
    locationVal.user = '';
    let app_leadId = getFieldValues(formData, 'Applicant_firstHitResp', 'JSONString', 'leadId');
    if (!app_leadId) throw new Error('Unable to get the app lead id')
    const payload = {
      "mobileNumber": mobileNumber,
      "application_Id": appId,
      "employeeCode": "",
      "leadGeolocation": locationVal,
      "app_leadId": app_leadId,
      "customerName": businessOwnerName,
      "customerPanNo": panNumber,
      "businessName": eligibile_BusinessName,
      "businessVintage": businessLoanReason,
      "businessPincode": pincode,
      "avgMonthlyTurnover": avgMonthlyTurnOver,
      "requiredLoanAmount": loanAmount
    }
    const { data } = await serviceApi.post(leadEligibilityUrl, payload);
    return data;
  } catch (e) {
    return {
      status: false,
      message: e.message
    }
  }

}


export function getPreScreeningCheckReq(formValues: any) {
  let application_Id = getFieldValues(formValues, `application_Id`);
  let mobile_no = getFieldValues(formValues, `mobileNumber`), businessPincode = getFieldValues(formValues, 'pincode');
  let app_leadId = getFieldValues(formValues, 'Applicant_firstHitResp', 'JSONString', 'leadId'), businessName = getFieldValues(formValues, `eligibile_BusinessName`);
  let loanAmount = getFieldValues(formValues, 'loanAmount');
  let sector = getFieldValues(formValues, `sector`), subsector = getFieldValues(formValues, `subsector`);
  let businessStructure = getFieldValues(formValues, `businessStructure`), vintage = getFieldValues(formValues, `vintage`);
  let annualTurnOver = getFieldValues(formValues, `annualTurnOver`), loanPurpose = getFieldValues(formValues, `loanPurpose`);
  let loanTerm = getFieldValues(formValues, `loanTerm`), businessType = getFieldValues(formValues, `businessType`);
  let emailAddress = getFieldValues(formValues, `emailAddress`), emailType = getFieldValues(formValues, `emailType`, 'EMT01');
  let productType = getFieldValues(formValues, `customer_productType`), productCategory = customeGet(formValues, `customer_productCategory.value`, '');
  let machinePurchaseProofPresent = getFieldValues(formValues, `machinePurchaseProofPresent`);
  let machinePurposeCategory = getFieldValues(formValues, `machinePurposeCategory`);
  const lowerCase = (v: string) => v.toLowerCase();

  machinePurposeCategory = machinePurposeCategory && (IsJsonString(machinePurposeCategory) ? JSON.parse(machinePurposeCategory).map(lowerCase) : machinePurposeCategory.map(lowerCase))
  let productLimitType = getFieldValues(formValues, `customer_productLimitType`);
  // emailType = emailType === 'EMT01' ? 'personal' : emailType === 'EMT02' ? 'official' : '';
  machinePurchaseProofPresent = machinePurchaseProofPresent === 'YES' ? 'Yes' : machinePurchaseProofPresent === 'NO' ? 'No' : '';
  let prescreeningReqObj: any = {
    "app_leadId": app_leadId,
    "mobileNumber": mobile_no,
    "application_Id": application_Id,
    "businessName": businessName,
    "businessPincode": businessPincode,
    "businessType": businessType,
    "businessSector": sector,
    "businessSubSector": subsector,
    "businessStructure": businessStructure,
    "requiredLoanAmount": loanAmount,
    "vintage": vintage,
    "monthlyTurnover": annualTurnOver,
    "monthlyEmi": loanTerm,
    "loanPurpose": loanPurpose,
    "emailAddress": emailAddress,
    "lonaProductCategory": productCategory,
    "loanProduct": productType,
    "productLimitType": productLimitType,
    "typeOfMachine": machinePurposeCategory,
    "emailType": emailType,
    "quotationAPLAvailable": machinePurchaseProofPresent.toLowerCase(),
    applicantGender: genderMdmMapping(getFieldValues(formValues, `isFemalePrimaryApp`).toLowerCase() === 'yes' ? 'female' : 'male'),
    // "applicationSource": getFieldValues(formValues, 'product_sourceCategory'),
    // "optMoratorium": getFieldValues(formValues, 'optedForMoratorium')?.toLowerCase(),
    // "moraToriumDays": getFieldValues(formValues, 'optedMoratoriumInDays'),
    // "channelPartnerName": "",
  }
  // if (productType === 'lap') { prescreeningReqObj['lapDetails'] = lapScreeningReqBody(formValues, propertyNo) }
  return prescreeningReqObj;
}






export async function verifyExistCus({ props, formData, panCardNumber, mobileNumber }: { props: any, formData: any, panCardNumber: string, mobileNumber: string, Applicant_firstHitResp?: any }) {
  // let { formValues, fieldPopulator, formSyncError, S_key } = this.props, 

  // const { panCardNumber, mobileNumber, } = formData;
  // const locationVal = getFieldValues(formData, 'StartprocessGeolocation', 'JSONString');
  // let application_Id = getFieldValues(formData, `application_Id`);

  let processVariables: any = {};
  try {
    let firstHit_resp: any = await leadFirstHit({ formValues: formData, custType: "Applicant", entity: 'Individual' });
    if (!firstHit_resp || !firstHit_resp.status) {

      let errorObj: any = getApiErrorResponse(firstHit_resp);
      if (errorObj.flag === 'reject') {
        processVariables["Rejected"] = { type: "String", value: "true" }
        processVariables["RejectStage"] = { type: "String", value: "Eligibility Check" }
        processVariables["RejectStageReporting"] = { type: "String", value: "Eligibility Check" }
        processVariables["RejectedDate"] = { type: "String", value: new Date() }
        processVariables["ApplicationStatus"] = { type: "String", value: "Rejected" }
        processVariables["ApplicationRejectedBy"] = { type: "String", value: "Auto" }
        processVariables['RejectReasonObject'] = { type: 'String', value: JSON.stringify({ 'report_error_message': errorObj.errorMessage, 'report_error_obj': firstHit_resp, 'error_response_code': errorObj.code }) }
        return {
          status: false,
          message: errorObj.errorMessage,
          rejected: true,
          processVariables

        }


      } else throw new Error(errorObj.errorUiMsg ? errorObj.errorUiMsg : "Lead creation api failed. Please try again later.")

      // allProcessVarUpdateHandler()
      // return history.push('eligibilityCheck/eligibility-fail')


    }
    const existCustomer = customeGet(firstHit_resp, 'data.customerStatus', '') === 'Existing';
    sectionpopulatore("eligibilityCheck", { Applicant_firstHitResp: { type: "Json", value: JSON.stringify(firstHit_resp.data) } }, props);
    sectionpopulatore("eligibilityCheck", { customerType: { type: "String", value: existCustomer ? 'Existing' : 'New' } }, props);
    sectionpopulatore("eligibilityCheck", { customerFlowType: { type: "String", value: existCustomer ? 'Existing' : 'New' } }, props);
    // this.set_cust_verify_State(true, false, 'check');
    sectionpopulatore('eligibilityCheck', { "existCust_isAvailable": { type: "Boolean", value: true } }, props);
    // console.log(firstHit_resp.data)

    let existPresentInfo = customeGet(firstHit_resp.data, 'data.EligibilityStageData.existinCustomerInfo', '');
    if (existPresentInfo.businessName) sectionpopulatore('eligibilityCheck', { eligibile_BusinessName: { type: 'String', value: existPresentInfo.businessName } }, props);
    if (existPresentInfo.businessPincode) sectionpopulatore('eligibilityCheck', { pincode: { type: 'string', value: String(existPresentInfo.businessPincode), valueInfo: {} } }, props);
    if (existPresentInfo.customerName) sectionpopulatore('eligibilityCheck', { businessOwnerName: { type: 'String', value: existPresentInfo.customerName } }, props);

    return {
      status: true,
      existingCustomer: true,
      Applicant_firstHitResp: firstHit_resp
    }
    // await save_Current_Variables(this.props.ipc);
  } catch (error) {
    console.log(error);
    // sendNotification("error", "Customer Verification Failed", error && error.message ? error.message : error);
    sectionpopulatore('eligibilityCheck', { "existCust_isAvailable": { type: "Boolean", value: false } }, props)
    // this.set_cust_verify_State(false, false, this.state.emp_verify_Btn_Icn);
    message.error(error && error.message ? error.message : error);
    return {
      status: false,
      existingCustomer: false,
    }
  }
}



export async function handleExistCustRespData({ eligiblityResp }: { eligiblityResp: any }) {

  function convertObject(obj: any) {
    try {
      JSON.parse(obj)
    } catch (error) {
      return obj
    }
  }

  let existinCustomerInfo: any = customeGet(eligiblityResp, 'data.eligibilityStageData.existingCustomerInfo.data', '');
  let { urn_details, predix_preclosure_details, ...existingEligiblityResp } = existinCustomerInfo;
  let existCustomerInfo = urn_details.businessDetails[0];
  let { applicantDetails, coApplicantDetails, ...businessEntity } = existCustomerInfo;
  let variables: any = {};
  if (customeGet(existingEligiblityResp, 'total_pos', '')) { variables["ExistingCust_foreclose_totPos"] = { type: "String", value: String(customeGet(existingEligiblityResp, 'total_pos', '')) } }
  if (customeGet(existingEligiblityResp, 'bd_available_limit', '')) { variables["customer_existAvailLimit"] = { type: "String", value: String(customeGet(existingEligiblityResp, 'bd_available_limit', '')) } }
  if (customeGet(existingEligiblityResp, 'foreclose_data', []) && existingEligiblityResp?.foreclose_data) { variables["ExistingCust_foreclose_Details"] = { type: "Json", value: existingEligiblityResp?.foreclose_data ? JSON.stringify(convertObject(existingEligiblityResp?.foreclose_data)) : JSON.stringify([]) } }
  if (customeGet(urn_details, 'rel_details', [])) { variables["ExistingCust_rel_Details"] = { type: "Json", value: JSON.stringify(customeGet(urn_details, 'rel_details', [])) } }
  if (predix_preclosure_details) { variables["ExistingCust_foreLoan_Info"] = { type: "Json", value: JSON.stringify(predix_preclosure_details) } }
  if (existingEligiblityResp) { variables["ExistingCust_eligibility_Resp"] = { type: "Json", value: JSON.stringify(existingEligiblityResp) } }


  // Existing customer Set details..
  if (applicantDetails && applicantDetails[0]) {
    let existCust_PresentInfo = { businessEntity: businessEntity, applicantDetails: applicantDetails[0], coApplicantDetails: coApplicantDetails, };

    variables["existCust_PresentInfo"] = { type: "Json", value: JSON.stringify(existCust_PresentInfo) };
    variables["existCust_PresentInfo_Original"] = { type: "Json", value: JSON.stringify(existCust_PresentInfo) };
    variables["Applicant_existCustUrnData"] = { type: "Json", value: JSON.stringify(applicantDetails[0]) };
    variables["Applicant_existBusUrnData"] = { type: "Json", value: JSON.stringify(businessEntity) };
    variables["existCust_isAvailable"] = { type: "Boolean", value: true };
    return { status: true, message: '', variables };
  } else {
    return { status: false, message: 'Unable to get Customer Info.please try again', variables }
  }
};



//get single variable 
export function singleVarhandler(ins: string, varName: string): Promise<{
  "type": string,
  "value": string | any,
  "valueInfo": {},
  "metadata": null | any
}> {
  return new Promise((resolve, reject) => {
    const getUrl = `${multiProcessVarApi(ins)}/${varName}`;
    api.get(getUrl).then((response) => resolve(response.data)).catch((e) => reject(e))
  })

}