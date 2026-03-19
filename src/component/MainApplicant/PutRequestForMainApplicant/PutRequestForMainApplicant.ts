import { getAllValuesForParticularInstance, getCurrentTask, livenessdetection, mainApplicantHighMark, MainAPplicantverifyPandCard, sherlockApi, uploader } from "../../../constant/Api";
import { api, APP_BASEURL, serviceApi } from "../../../baseUrl/baseUrl";
import { getFieldValues, processVariableUpdate } from "../../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
import { countryCode } from "../../Helper/stateCodeConverter/stateCodeConverter";
import { eligibilityProcessVarUpdate } from "../../../store/actions/EligibilityCheck";
import { allProcessVarUpdateHandler, customeEventLoggerUpdateVarList, formSubmitTastCompletionReq } from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import { message } from "antd";
import { BusinessReg_pvtMap, selectBusinessRegistrationProofDocs } from "../../../mapingValue/mapingValue";
import { CustomEventLogger } from "../../../CustomEventLogger/CustomEventLogger";
import axios from "axios";
import { UrnNumberGetting } from "../../../customeHooks/lastAccessScreen/dedupeCheck";
import { formatDateValue } from "../../Helper/helperMethod";
import { IsJsonString } from "../../../store/actions/loanApprovalActionCreator";

//highMark post request called by showAddress file
export const highMarkMainApplicantHandler = async (address: any) => {
  try {
    let highMarkResp = await serviceApi.post(mainApplicantHighMark, { ...address });
    return !highMarkResp.data.message ? highMarkResp.data.data : 'false';

  } catch (error) {
    return false;
  }
}


//current resi address
export const currentResiAddressUpdate = async (addressOne: any, addressTwo: any, instanceID: any, dymicProcVarMidName: any) => {

  let { Applicant_Resi_AddrHNo,
    Applicant_Resi_AddrLine_1,
    Applicant_Resi_AddrLine_2,
    Applicant_Resi_AddrLocality,
    Applicant_Resi_AddrLandMark,
    Applicant_Resi_AddrPincode,
    Applicant_Resi_AddrStreet
  } = addressOne;

  let { Applicant_Resi_AddrDistrict,
    // Applicant_Resi_AddrState,
    Applicant_Resi_AddrCity } = addressTwo
  let stateFormatter = countryCode(addressTwo.Applicant_Resi_AddrState['value']),
    Applicant_Resi_AddrState = { value: stateFormatter, type: 'String', valueInfo: {} }

  try {



    let currentResiAddressUpdate = {
      [`Applicant_${dymicProcVarMidName}_AddrHNo`]: { ...Applicant_Resi_AddrHNo },
      [`Applicant_${dymicProcVarMidName}_AddrLine_1`]: { ...Applicant_Resi_AddrLine_1 },
      [`Applicant_${dymicProcVarMidName}_AddrLine_2`]: { ...Applicant_Resi_AddrLine_2 },
      [`Applicant_${dymicProcVarMidName}_AddrLocality`]: { ...Applicant_Resi_AddrLocality },
      [`Applicant_${dymicProcVarMidName}_AddrLandMark`]: { ...Applicant_Resi_AddrLandMark },
      [`Applicant_${dymicProcVarMidName}_AddrPincode`]: { ...Applicant_Resi_AddrPincode },
      [`Applicant_${dymicProcVarMidName}_AddrDistrict`]: { ...Applicant_Resi_AddrDistrict },
      [`Applicant_${dymicProcVarMidName}_AddrState`]: { ...Applicant_Resi_AddrState },
      [`Applicant_${dymicProcVarMidName}_AddrCity`]: { ...Applicant_Resi_AddrCity },
      [`Applicant_${dymicProcVarMidName}_AddrStreet`]: { ...Applicant_Resi_AddrStreet }
    }

    return currentResiAddressUpdate;

  } catch (error) {
    console.log(error.message)
    return false;
  }

}


//current aadhar address getting handler 
export function currentAadharAddrHandler(anotherAadharAddress: any, address: any) {

  let anotherAadharValues: any = {};
  function updatePinAadharVal(houseNumber: any, street: any, pin: any, line1: any, line2: any, locality: any) {
    anotherAadharValues.houseNumber = houseNumber;
    anotherAadharValues.street = street;
    anotherAadharValues.line1 = line1;
    anotherAadharValues.line2 = line2;
    anotherAadharValues.pin = pin;
    anotherAadharValues.locality = locality;
  }

  if (anotherAadharAddress && anotherAadharAddress.valueInfo.address) {
    let { houseNumber, street, locality, pin, line1, line2 } = anotherAadharAddress["valueInfo"]["address"];
    updatePinAadharVal(houseNumber, street, pin, line1, line2, locality);
  }


  if (address && Object.values(address).filter(v => v).length > 0) {
    //aadhar card values
    let { houseNumber, street, locality, pin, line1, line2 } = address;
    updatePinAadharVal(houseNumber, street, pin, line1, line2, locality);
  }

  return anotherAadharValues;
}




//pancard verify
export const panVerifyHandler = async (Dob: any, fullName: any, panCardNumber: any, instanceID: any, data: any, procVarUpdate: string) => {


  try {
    let panCardVarVerify = await serviceApi({
      method: "post",
      url: MainAPplicantverifyPandCard,
      data: JSON.stringify({
        consent: "Y",
        dob: Dob,
        name: fullName,
        pan: panCardNumber,
      }),
    })

    if (panCardVarVerify.data.status && (panCardVarVerify.status === 200 || panCardVarVerify.status === 204)) {

      let panVerifyResultUpdate = await processVariableUpdate(instanceID, procVarUpdate, panCardVarVerify.data.status, data, 'Boolean');
      return panVerifyResultUpdate
    } else { message.info(panCardVarVerify.data.message); return false };

  } catch (error) {
    console.log(error.message)
    return false;
  }
}













//applicant sherlock report
export const appplicantsherlockReport = async (address: any) => {
  try {

    let applicantSherlockReportResp = await serviceApi.post(sherlockApi, { ...address });

    return applicantSherlockReportResp.data.status ? applicantSherlockReportResp : applicantSherlockReportResp.data.case_id ? applicantSherlockReportResp : 'apiFailed';

  } catch (error) {
    return 'apiFailed'
  }
}


//bottom label handler 
export const addressProofHandlerLabel = (proofType: any, proofSide: string, firstpage?: boolean, lngString?: any) => {
  if (proofType === 'Voter ID') {
    if (firstpage && lngString && proofSide) return (proofSide === 'voterid front') || (proofSide === 'voterid front new') ? lngString.frontImg : lngString.backImg;
    else if (lngString && !proofSide && firstpage) return lngString.frontImg;
    else return (proofSide === 'voterid front') || (proofSide === 'voterid front new') ? lngString.backImg : lngString.frontImg;

  } else if (proofType === 'Passport') {
    if (firstpage && lngString && proofType) return proofSide === 'passport back' ? lngString.backImg : lngString.frontImg;
    else if (lngString && !proofSide && firstpage) return lngString.frontImg;
    else if (firstpage) return proofSide === 'passport back' ? lngString.backImg : lngString.frontImg;
    else return proofSide === 'passport back' ? lngString.frontImg : lngString.backImg;
  } else if (proofType === 'Driver’s Licence') {
    if (firstpage) return proofSide === "dl front" ? 'Driver licence front image' : 'Driver licence back image';
    else return proofSide === "dl front" ? 'Driver licence back image' : 'Driver licence front image'

  }
}


//validate date formate

export function validDateFormate(defaultDateFormate: string | any) {

  const monthDate = (defaultDateFormate.includes('Z')) ? yearFirstGivenDateChange(defaultDateFormate, true) : 'NaN';
  if (!monthDate.includes('NaN')) return monthDate;
  let dateOfBirth = defaultDateFormate;
  let dateVal = dateOfBirth.slice(0, 2),
    monthVal = dateOfBirth.slice(3, 5),
    yearVal = dateOfBirth.slice(6, 10);
  return `${monthVal}/${dateVal}/${yearVal}`;

}

// date diff function 
export function dayDiff(dateOne: any, dateTwo: any) {
  const date1: any = new Date(dateOne);
  const date2: any = new Date(dateTwo);

  const diffInMs = Math.abs(date2 - date1);
  const diffInDays = Math.ceil(diffInMs / (1000 * 60 * 60 * 24));
  console.log(diffInDays);
  return diffInDays;

}

//iso string time 
export const getISODate = (date: any) => {
  let splitDate = date.split("/"), timeOffset = 5.50;
  let RedefineDate = new Date(parseInt(splitDate[2]), parseInt(splitDate[1]) - 1, parseInt(splitDate[0]));
  return new Date(RedefineDate.getTime() + timeOffset * 1000 * 3600).toISOString();
}

//input date of setvalid formate
export const inputDateFormateChange = (inputDate: any, monthFormate?: any) => {
  const date = inputDate.slice(0, 2)
  const month = inputDate.slice(2, 4)
  const year = inputDate.slice(4)
  if (monthFormate) return `${month}/${date}/${year}`
  return `${date}/${month}/${year}`

}

export function ddMMYYYY(date: any) {
  const dateVal = new Date(date);
  let getData: string | number = dateVal.getDate();
  let geMonth: string | number = dateVal.getMonth() + 1;
  getData = getData > 9 ? getData : `0${getData}`;
  geMonth = geMonth > 9 ? geMonth : `0${geMonth}`;

  return `${getData}/${geMonth}/${dateVal.getFullYear()}`

}
export function inputDateObj(param: any) {
  const dateObj = new Date(param);
  let date: any = dateObj.getDate();
  let month: any = dateObj.getMonth();
  let year: any = dateObj.getFullYear();
  date = date.toString().length > 1 ? date : `0${date}`;
  month = month.toString().length > 1 ? month : `0${+month + 1}`;

  return {
    value: `${date}${month}${year}`,
    type: "string",
    valueInfo: {
      date: 'Valid',
      dateIsoFormate: param
    }
  }
}

//year month  date formte 
export function YearMonthDateformatDate() {
  const currentDate = new Date(new Date().getTime() + 24 * 60 * 60 * 1000);
  let day: any = currentDate.getDate();

  day = day.toLocaleString().length < 2 ? `0${day}` : day;

  let month: any = currentDate.getMonth() + 1;

  month = month.toLocaleString().length < 2 ? `0${month}` : month;
  const year = currentDate.getFullYear()

  return [year, month, day].join('-');
}


//YYYY-MM-DD formate given date
export function yearFirstGivenDateChange(date: any, monthFirstVal: any = false) {
  let givenDate: any = new Date(date);
  let year: any = givenDate.getFullYear();
  let month: any = givenDate.getMonth() + 1;
  let dateval: any = givenDate.getDate();
  month = 10 <= parseInt(month) ? month : `0${month}`;
  dateval = 10 <= parseInt(dateval) ? dateval : `0${dateval}`

  if (!monthFirstVal) return [year, month, dateval].join('-');
  else if (monthFirstVal === 'date') return [dateval, month, year].join('/')
  else return [month, dateval, year].join('/')
}


// DD-MM-YYYY 12:00:00 am => DD-MM-YYYY
export function dateMonthYearFormate(date: any) {
  let givenDate = new Date(date);
  let getDate, getMonth, getYear;
  getDate = givenDate.getDate();
  getMonth = (givenDate.getMonth()) + 1;
  getYear = givenDate.getFullYear();

  if (getMonth < 10) getMonth = `0${getMonth}`
  if (getDate < 10) getDate = `0${getDate}`;
  return `${getDate}/${getMonth}/${getYear}`;


}


//5th day of August 2021 like this formate
export function nthFormate() {
  const nth = function (d: any) {
    if (d > 3 && d < 21) return 'th';
    switch (d % 10) {
      case 1: return "st";
      case 2: return "nd";
      case 3: return "rd";
      default: return "th";
    }
  }

  const fortnightAway = new Date();
  const date = fortnightAway.getDate();
  const month = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][fortnightAway.getMonth()];
  return ` ${date}${nth(date)} day of ${month} ${fortnightAway.getFullYear()}`
}



//new flow to existing flow  change
export const variableDeletion = async (insId: any, persistVarList?: any) => {

  try {
    let variableResp = await api.get(getAllValuesForParticularInstance(insId));
    const updatedVar = Object.keys(variableResp.data);
    console.log(updatedVar)
    console.log(insId)
    let variableList: any = []
    let nonDeletableField = [
      "existingEligibility_request_response_1",
      "auditlogs",
      "startedBy",
      "mobileNumber",
      "otpVerified",
      "application_Id",
      "customerMobileNoType",
      "customerType",
      "mobileNumber_OTP",
      "ApplicationStatus",
      "campaign", "Applicant_dedupePhoneNo_Resp",
      "lastUpdatedTime",
      "customerFlowType",
      "A8_Dedupe_Verified",
      "StartprocessGeolocation",
      "applicationSource",
      "eligibilityPrefferedLanguage", "Applicant_firstHitResp",
    ]
    // eslint-disable-next-line array-callback-return
    updatedVar.map((field: any) => { if (!nonDeletableField.includes(field)) variableList.push(field) });
    const deleteResp = await allProcessVarUpdateHandler(insId, variableList, true);
    return deleteResp;
  } catch (error) {
    console.log(error)
    return false;
  }

}
// reset form value
export const resetFormValue = async (dispatch: any, reset: any, resetVal: any) => {
  if (Array.isArray(resetVal)) resetVal.map((formName: any) => dispatch(reset(formName)));
  else dispatch(reset(resetVal))
}


//persist values
export const persistFieldNames = [
  "Applicant_dedupePhoneNo_Resp",
  "startedBy",
  "StartprocessGeolocation",
  "customerFlowType",
  "customerMobileNoType",
  "customerType",
  "application_Id",
  "applicationSource",
  "campaign",
  "ApplicationStatus",
  "mobileNumber",
  "mobileNumber_OTP",
  "otpVerified",
  "eligibilityPrefferedLanguage",
  "customerEligible",
  "preScreeningEligible",
  "customerTypeSwitched",
]

export async function resetStoreVal({ dispatch, resetMainAppstateVal, resetCoAppStateVal, businessProcList, resetEligibilityStateValue, resetLogRegStateAction }: any) {
  return new Promise((resolve, reject) => {
    let resetLogRegState = ['coAppPathNames', 'pathNames', 'discondinueCustomerData'];
    // let eligibilityState = ['existingCustomerValue', 'specialCase', 'businessData']
    resetLogRegState.map((stateName: any) => dispatch(resetLogRegStateAction(stateName)));
    dispatch(resetMainAppstateVal('allValues'))
    dispatch(resetCoAppStateVal('allValues'))
    if (businessProcList) dispatch(businessProcList('allValues'))
    dispatch(resetEligibilityStateValue('allValues'))
    // eligibilityState.map((eligibility: any) => dispatch(resetEligibilityStateValue(eligibility)))
    resolve('success')
  })
}
//new customer to existing customer flow change
export async function switchToExistingCustomer(dispatch: any, resetLogRegStateAction: any, resetMainAppstateVal: any, resetEligibilityStateValue: any, resetCoAppStateVal: any, businessProcList?: any) {
  let resetLogRegState = ['coAppPathNames', 'pathNames', 'discondinueCustomerData'];
  let eligibilityState = ['existingCustomerValue', 'specialCase', 'businessData']
  resetLogRegState.map((stateName: any) => dispatch(resetLogRegStateAction(stateName)));
  dispatch(resetEligibilityStateValue(persistFieldNames))
  dispatch(eligibilityProcessVarUpdate('customerType', 'Existing', 'String'))
  dispatch(eligibilityProcessVarUpdate('customerFlowType', 'Existing', 'String'))
  dispatch(eligibilityProcessVarUpdate('customerMobileNoType', 'New', 'String'))
  dispatch(eligibilityProcessVarUpdate('currentStage', "Eligibility Check", 'String'));
  eligibilityState.map((eligibility: any) => dispatch(resetEligibilityStateValue(eligibility)))
  dispatch(resetMainAppstateVal('allValues'))
  dispatch(resetCoAppStateVal('allValues'))
  if (businessProcList) dispatch(businessProcList('allValues'))
}

//documer value check 
export function addressProofDocumentValueCheck(addressType: any, formVal: any) {
  let missingValue: any = {}
  if (addressType.name.includes('voterIdsecondIdVar') || addressType.name.includes('dlsecondIdVar')) {
    const value = (formVal[addressType.name] && formVal[addressType.name].value) || (formVal[addressType.name2] && formVal[addressType.name2].value);
    if (!value) missingValue[addressType.name] = false
  } else {
    const value = formVal[addressType.name].value || formVal[addressType.name2].value;
    const fileNumber = formVal[addressType.name].valueInfo.passport_file_number || formVal[addressType.name2].valueInfo.passport_file_number;
    const Doi = formVal[addressType.name].valueInfo.date_of_issue || formVal[addressType.name2].valueInfo.date_of_issue;
    if (!value) missingValue['passportNumber'] = false;
    if (!fileNumber) missingValue['fileNumber'] = false;
    if (!Doi) missingValue['Doi'] = false;

  }
  return missingValue
}

export function coAppIdProofDocValCheck(idProofTypeFront: any, idProofTypeBack: any, formVal: any, idProof = false, storeOb: any) {
  let missingValue: any = {}
  const { reduxStore, base } = storeOb;

  if (idProofTypeFront.includes('voterIdsecondIdVar') || idProofTypeFront.includes('dlsecondIdVar')) {
    const value = formVal[idProofTypeFront].value || (formVal[idProofTypeBack] && formVal[idProofTypeBack].value) ? formVal[idProofTypeFront].value || formVal[idProofTypeBack].value : '';
    if (!value) missingValue[idProofTypeFront] = false
  } else {
    const value = formVal[idProofTypeFront].value || formVal[idProofTypeBack].value;
    const fileNumber = formVal[idProofTypeFront].valueInfo.passport_file_number || formVal[idProofTypeBack].valueInfo.passport_file_number;
    const Doi = formVal[idProofTypeFront].valueInfo.date_of_issue || formVal[idProofTypeBack].valueInfo.date_of_issue;
    if (!value) missingValue['passportNumber'] = false;
    if (!fileNumber) missingValue['fileNumber'] = false;
    if (!Doi) missingValue['Doi'] = false;
  }
  if (idProof) {
    const full_name = customeGet(formVal, `${idProofTypeFront}.valueInfo.full_name`, null) || customeGet(formVal, `${idProofTypeBack}.valueInfo.full_name`, null)
    const dob = customeGet(formVal, `${idProofTypeFront}.valueInfo.dob`, null) || customeGet(formVal, `${idProofTypeBack}.valueInfo.dob`, null)
    // const dob = formVal[idProofTypeFront].valueInfo.dob || formVal[idProofTypeBack].valueInfo.dob;
    if (!full_name || !reduxStore[`${base}_businessOwnerName`]) missingValue['fullName'] = false;
    if ((!dob && !reduxStore[`${base}_dateOfBirth`]) || customeGet(formVal, 'Applicant_isPanAvailable.value', null) === "I will submit FORM 60") missingValue['dob'] = false;
    missingValue.fatherName = false;
  }
  return missingValue
}


// reject process variable list 
export function rejectApplicationProcVar(stage: string, rejectResonObj: object) {
  return {
    "Rejected": { value: stage ? 'true' : '', type: 'string', valueInfo: {} },
    "RejectStage": { value: stage, type: 'string', valueInfo: {} },
    "RejectStageReporting": { value: stage, type: 'String', valueInfo: {} },
    "RejectedDate": { value: stage ? new Date() : '', type: 'String', valueInfo: {} },
    "RejectReasonObject": { value: JSON.stringify(rejectResonObj), type: 'string', valueInfo: {} },
    "ApplicationStatus": { value: stage ? 'Rejected' : '', type: 'string', valueInfo: {} },
    "ApplicationRejectedBy": { value: stage ? 'Auto' : '', type: 'string', valueInfo: {} },
    "rejectApplication": { value: 'no', type: 'String', valueInfo: {} }
  }
}

export async function rejectAppWhenDocNotHave(coAppFamilyOtherId: string, reject_reason: string, stage: string, instanceVal: any, businessName: string, history: any, extraParam?: any) {
  if (coAppFamilyOtherId === 'doNotHave' || coAppFamilyOtherId === 'otherReason') {

    let rejectObj = rejectApplicationProcVar(stage, { reject_reason, "report_error_message": coAppFamilyOtherId === 'otherReason' ? reject_reason : "Valid KYC document not provided" })
    if (extraParam) rejectObj = { ...extraParam, ...rejectObj }
    const updateResp = await allProcessVarUpdateHandler(instanceVal.instanceID, rejectObj);
    if (!updateResp) { message.info('Something went wrong please try again'); return null; }
    let existingValues: any = await api.get(getAllValuesForParticularInstance(instanceVal.instanceID));
    let CustomUpdateVariables: any = {};
    Object.keys(existingValues.data).map((processVarName: any, index: any) => {
      if (customeEventLoggerUpdateVarList.indexOf(processVarName) !== -1) {
        CustomUpdateVariables[processVarName] = customeGet(existingValues.data, `${processVarName}.value`, null)
      }
      return '';
    })
    CustomEventLogger('loanApplicationStatus', CustomUpdateVariables, instanceVal.data)
    let getTask = await api.get(getCurrentTask(instanceVal.data.processInstanceId));
    const taskId = getTask.data && getTask.data[0] ? getTask.data[0].id : instanceVal?.data?.id;
    const submitForm = await formSubmitTastCompletionReq(taskId, 'type', businessName, 'eligibile_BusinessName');
    if (updateResp && submitForm) {
      message.info('Application rejected');
      if (stage === "Business Screening") history.push('/businessDetails/rejected')
      else if (stage === "Applicant Screening Inputs") history.push('/mainApplicant/rejected');
      else if (stage !== 'Customer Approval') history.push('/coApplicant/rejected');
      return 'success';
    } else { message.info('Something went wrong please try again'); return 'failed'; }



  } return true
}

export const isValidParamData = (value: any) => !['nan', 'NA', null, '', "", undefined, NaN, 'false'].includes(value) ? true : false;

//getting id proof number
export function gettingIdProofNumber(customerType: string, formValues: Object | any, business = false) {

  let customerKycs: any = {};
  business ? customerKycs.kyc_businessDocs = [] : customerKycs.kyc_indivDocs = [];
  customerKycs.kyc_phoneDocs = {}; customerKycs.kyc_phoneDocs.primary_urn = {};
  customerKycs.kyc_phoneDocs.primary_urn.business = []; customerKycs.kyc_phoneDocs.primary_urn.individual = [];

  function pushBusinessNumber(type: any, number: any) {
    customerKycs.kyc_businessDocs.push({ type, number: customeGet(business, number, null) ?? "" })
  }

  if (business) {
    const businessType = customeGet(formValues, 'businessRegistered.value', null);
    if (businessType === "LC003") BusinessReg_pvtMap.map((value: any, index: any) => customeGet(business, `${value.ImgParam}.value`, null) ? pushBusinessNumber(value.dedupeChkType, `${value.RegNoParam}.value`) : null)
    else {
      selectBusinessRegistrationProofDocs.map((value: any, index: any) => {
        let type = value.dedupeChkType;
        return customeGet(business, `${value.ImgParam}.value`, null) ? pushBusinessNumber(type, `${value.RegNoParam}.value`) : null;
      })
    }
    if ((customeGet(business, 'Applicant_GSTRegCertPresent.value', null) === 'YES') && customeGet(business, 'BusReg_GSTCert_Img.value', null)) {
      pushBusinessNumber('gstno', 'GSTCertificate_No.value')
    }
    if (customeGet(business, 'Applicant_udhyogRegAvailable.value', null) === 'YES') {
      const udyogAadharType = customeGet(business, 'Applicant_msmeCertType.value', null);
      // if (udyogAadharType === 'Udyog_AadhaarNo') pushBusinessNumber('msme', 'Applicant_UdyogAadhaarNo.value')
      if (udyogAadharType === 'Udyam_RegNo') pushBusinessNumber('udyamregistration', 'Applicant_UdhyamRegNo.value')
    }

  } else if (customerType === 'Applicant') {
    if (customeGet(formValues, 'panCardNumber.value', null)) customerKycs.kyc_indivDocs.push({ 'type': 'ID002', 'number': customeGet(formValues, 'panCardNumber.value', null) ?? "" })
    if (customeGet(formValues, 'aadharNumber.value', null)) customerKycs.kyc_indivDocs.push({ 'type': 'ID003', 'number': customeGet(formValues, 'aadharNumber.value', null) ?? "" })
    if (customeGet(formValues, 'voterIdNumber.value', null)) customerKycs.kyc_indivDocs.push({ 'type': 'ID008', 'number': customeGet(formValues, 'voterIdNumber.value', null) ?? "" })
    if (customeGet(formValues, 'dlNumber.value', null)) customerKycs.kyc_indivDocs.push({ 'type': 'ID004', 'number': customeGet(formValues, 'dlNumber.value', null) ?? "" })
    if (customeGet(formValues, 'passportNumber.value', null)) customerKycs.kyc_indivDocs.push({ 'type': 'ID001', 'number': customeGet(formValues, 'passportNumber.value', null) ?? "" })
  } else {
    if (customeGet(formValues, `${customerType}.${customerType}_panCardNumber.value`, null)) customerKycs.kyc_indivDocs.push({ 'type': 'ID002', 'number': customeGet(formValues, `${customerType}.${customerType}_panCardNumber.value`, null) ?? "" })
    if (customeGet(formValues, `${customerType}.${customerType}_aadharNumber.value`, null)) customerKycs.kyc_indivDocs.push({ 'type': 'ID003', 'number': customeGet(formValues, `${customerType}.${customerType}_aadharNumber.value`, null) ?? "" })
    if (customeGet(formValues, `${customerType}.${customerType}_voterIdNumber.value`, null)) customerKycs.kyc_indivDocs.push({ 'type': 'ID008', 'number': customeGet(formValues, `${customerType}.${customerType}_voterIdNumber.value`, null) ?? "" })
    if (customeGet(formValues, `${customerType}.${customerType}_dlNumber.value`, null)) customerKycs.kyc_indivDocs.push({ 'type': 'ID004', 'number': customeGet(formValues, `${customerType}.${customerType}_dlNumber.value`, null) ?? "" })
    if (customeGet(formValues, `${customerType}.${customerType}_passportNumber.value`, null)) customerKycs.kyc_indivDocs.push({ 'type': 'ID001', 'number': customeGet(formValues, `${customerType}.${customerType}_passportNumber.value`, null) ?? "" })
  }
  const mobilePath: any = customerType === 'Applicant' ? `${customerType}_dedupePhoneNo_Resp` : `${customerType}.${customerType}_dedupePhoneNo_Resp`;
  if (customeGet(formValues, `${mobilePath}`, null)) {
    const bodyValue: any = customeGet(formValues, `${mobilePath}.value.body`, null);
    if (customeGet(bodyValue, 'phone_number', null)) customerKycs.kyc_phoneDocs.number = bodyValue.phone_number;
    if (customeGet(bodyValue, 'existing_customer', null)) customerKycs.kyc_phoneDocs.existing_customer = bodyValue.existing_customer;
    const businessUrn = isValidParamData(customeGet(bodyValue, 'primary_urn.business', null)) ? bodyValue.primary_urn.business : 'nan';
    const individualUrn = isValidParamData(customeGet(bodyValue, 'primary_urn.individual', null)) ? bodyValue.primary_urn.individual : 'nan';
    individualUrn !== 'nan' ? customerKycs.kyc_phoneDocs.primary_urn.individual = individualUrn : customerKycs.kyc_phoneDocs.primary_urn.individual = 'nan'
    businessUrn !== 'nan' ? customerKycs.kyc_phoneDocs.primary_urn.business = businessUrn : customerKycs.kyc_phoneDocs.primary_urn.business = 'nan'
  }
  return customerKycs;
}




export function customeGet(obj: any, path: any, def: any) {

  let result: any;

  function arrayProperties(obj: any, keys: any): any {
    try {

      let keyIndx: any = 0;
      for (let index in keys) if (keys[index] === '[') {
        keyIndx = index;
        break
      }
      const keyVal = keys.slice(0, keyIndx);
      const arrPos = keys.slice(keyIndx);
      return obj[keyVal][parseInt(arrPos.match(/\d+/)[0], 10)];
    } catch (e) {
      return null;
    }

  }

  const pathVal = path.split('.');

  if (typeof obj !== 'object') return def;
  obj = isStringyFy(obj) ? JSON.parse(obj) : obj


  pathVal.forEach((value: any, index: any) => {

    if (result && isStringyFy(result[value])) result[value] = JSON.parse(result[value]);
    if (value.endsWith(']')) {
      const arrResult = arrayProperties(result, value);
      result = arrResult;
    } else if (index !== 0 && result === def) return result = def;
    else if (typeof result === 'object' && result.hasOwnProperty(`${value}`)) {
      if (typeof result[value] === 'object') result = { ...result[value] };
      else if (result.hasOwnProperty(value) || pathVal.length === index + 1) { return result = result[value]; }
    }
    else if (obj.hasOwnProperty(`${value}`)) result = typeof obj[value] === 'object' ? { ...obj[value] } : obj[value];
    else result = def;
  });
  return result === '' ? def : result;
}


export function isStringyFy(obj: any) {
  try {
    return JSON.parse(obj)
  } catch (error) {
    return false
  }
}


export const reduxPayload = (processVarName: any, value: any, type: any) => { return { [processVarName]: { type, value, valueInfo: {} } } }



export const getImageGcsUrl = async (url: string) => {
  return new Promise(async function (resolve, reject) {
    try {
      if (!url) return false;
      const response = await axios.get(url, { responseType: "blob" });
      var reader = new window.FileReader();
      reader.readAsDataURL(response.data);
      let payload, filetype;
      reader.onload = async function () {

        var imageDataUrl: any = reader.result;
        const indexVal = imageDataUrl.indexOf('64,');
        filetype = imageDataUrl.slice(0, indexVal).includes('pdf' || 'PDF') ? 'application/pdf' : 'image/jpeg';
        const trimValue = imageDataUrl.slice(indexVal + 3)

        payload = { data: trimValue, fileName: `photo`, contentType: filetype, };

        JSON.stringify(payload);
        const { data: imgData } = await api.post(uploader, payload);

        if (imgData.url) {
          resolve(imgData);
        }
        else resolve(false);
      }
    } catch (error) {
      console.log(error)
      resolve(false);
    }
  })



}

export function checkProdUrl(imageExistUrl: any) {
  const prodEndpoint = 'https://kinara.autonom8.com/';
  const newBaseUrl = 'https://mykinara.kinaracapital.com/'

  if (imageExistUrl && ((imageExistUrl.includes(newBaseUrl) && APP_BASEURL !== newBaseUrl)||(imageExistUrl.includes(prodEndpoint) && APP_BASEURL !== prodEndpoint))) return imageExistUrl.replace(prodEndpoint, APP_BASEURL);
  return imageExistUrl;
}


///getting  urn api response 

export async function UrnRespHandler(inditualKyc: any, procType: any) {
  try {
    const { business_urn, secondary_individual_urn, primary_individual_urn, existing_customer } = inditualKyc;

    let urn_reqpayload: any = {}; let urnsMap: any = [];
    if (isValidParamData(business_urn)) { urnsMap.push(business_urn) }
    if (isValidParamData(primary_individual_urn)) { urnsMap.push(primary_individual_urn) }
    if (isValidParamData(secondary_individual_urn)) { urnsMap.push(secondary_individual_urn) }
    urn_reqpayload['urn'] = urnsMap = [].concat.apply([], urnsMap);
    urnsMap.every((value: any) => value);
    if (!urnsMap.length) return 'emptyData';
    urn_reqpayload["existing_customer"] = existing_customer;
    const urnResp = await UrnNumberGetting(urn_reqpayload);
    if (urnResp) {
      const { businessDetails, rel_details } = urnResp;
      if (rel_details.length) return 'ExistingCustomer';
      if (procType === 'Applicant') {

        return gettingAppCoAppData(urnResp, inditualKyc);
      }
      if (procType === 'coApplicant') {
        return gettingAppCoAppData(urnResp, inditualKyc);
      }
      if (procType === 'business') {
        return businessDetails.filter((value: any) => value.urnNo === business_urn)

      }
      return urnResp.data;
    }
    return 'apiFailed'

  } catch (error) {
    return 'apiFailed'
  }
}


function gettingAppCoAppData(urnResp?: any, inditualKyc?: any) {
  let filterData;
  function filterAppCoAppData(applicantDetails: any, coApplicantDetails: any) {
    filterData = applicantDetails.find((value: any) => value.urnNo === primary_individual_urn);
    if (!filterData) filterData = coApplicantDetails.find((value: any) => value.urnNo === primary_individual_urn);
  }
  const { applicantDetails, businessDetails, coApplicantDetails } = urnResp;
  const { business_urn, primary_individual_urn } = inditualKyc;
  filterAppCoAppData(applicantDetails, coApplicantDetails)

  if (!filterData && businessDetails) {
    if (!business_urn) return 'apiFailed';
    const businessData = businessDetails.find((value: any) => value.businessURN === business_urn);
    if (!businessData) return 'apiFailed';
    filterAppCoAppData(businessData.applicantDetails, businessData.coApplicantDetails)
  }
  return filterData;

}



//business urndedupe check 
export async function businesUrnDedupe(inditualKyc: any, procType: string) {
  try {
    const { individual_urn, secondary_business_urn, primary_business_urn, existing_customer } = inditualKyc;


    let urn_reqpayload: any = {}; let urnsMap: any = [];
    if (isValidParamData(individual_urn)) { urnsMap.push(individual_urn) }
    if (isValidParamData(primary_business_urn)) { urnsMap.push(primary_business_urn) }
    if (isValidParamData(secondary_business_urn)) { urnsMap.push(secondary_business_urn) }
    urn_reqpayload['urn'] = urnsMap = [].concat.apply([], urnsMap);
    urnsMap.every((value: any) => value)
    if (!urnsMap.length) return 'emptyData';
    urn_reqpayload["existing_customer"] = existing_customer;
    const urnResp = await UrnNumberGetting(urn_reqpayload);
    if (urnResp) {

      const { businessDetails, } = urnResp;
      if (procType === 'business') {
        return businessDetails.filter((value: any) => value.businessURN === primary_business_urn)
      }
    } else return 'apiFailed'

  } catch (error) {
    return 'apiFailed'
  }
}


export function updateStageTimeStamp(formValue: any, currentStage: string) {
  let getOldVal = getFieldValues(formValue, 'stageTimestamp', "JSON");
  getOldVal = IsJsonString(getOldVal) ? JSON.parse(getOldVal) : getOldVal
  getOldVal[currentStage] = formatDateValue(new Date())
  return {
    type: "json",
    value: JSON.stringify(getOldVal)
  }

};


export async function livelinessCheck({ url }: { url: string }) {


  try {

    const { data } = await serviceApi.post(livenessdetection, { file: url })
    if (!data.status) throw new Error(data.message)
    data.url = url;
    return data;

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : error;
    return {
      status: false,
      message: errorMessage === "Cannot read document, upload again" ? "Liveliness check failed. Please ensure proper lighting and try once more." : errorMessage,
      data: {}
    }
  }



}