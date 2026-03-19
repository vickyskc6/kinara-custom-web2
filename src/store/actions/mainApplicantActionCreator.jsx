import {
  GET_ADDRESS,
  AADHAR_BASED_ADDRESSS,
  CURRENT_RESI_BASED_ADDRESSS,
  HIGHMARK_RESP,
  SERLOCKREPORT,
  DUPLICATEVAUECHECK,
  MAINAPPLICANTAPILIST, MAINAPPLICANT_MISSINGVAL,
  MAINAPPCOMPLETE_STATUS, RESET_MAINAPP, AADHAR_CARD_MISSINGVAL,
  MAINAPPLICANT_PANVALUE, COAPP_DELETION_LIST, CURRENT_LIST, NEWCOAPP_CNT,REPORTEECOUNT,REPORTEECURRENTCOUNT
} from "../actionTypes/mainApplicantActionType";

export const getAddressBasedOnPincode = (address) => {
  return {
    type: GET_ADDRESS,
    payload: address,
  };
};

export const aadharBasedAddressProof = (aadharBasedAddress) => {
  return {
    type: AADHAR_BASED_ADDRESSS,
    payload: aadharBasedAddress,
  };
};
export const currentResiAddress = (CurrentResiAddr) => {
  return {
    type: CURRENT_RESI_BASED_ADDRESSS,
    payload: CurrentResiAddr,
  };
};

//high mark
export const highMakDataHandler = (data) => {
  return {
    type: HIGHMARK_RESP,
    payload: data,
  };
};

//serlocak
export const serlocKData = (data) => {
  return { type: SERLOCKREPORT, payload: data, };
};
//RESET STATE VALUE
export const resetMainAppstateVal = (data) => {
  return { type: RESET_MAINAPP, payload: data, };
};

//DUPLICATE VALUES CHECKT

export const duplicateValuesCheck = (duplicateVal, fieldName) => {
  return {
    type: DUPLICATEVAUECHECK,
    payload: duplicateVal,
    dynamicFieldName: fieldName,
  };
};
//MAIN APPLICANT PROCES VARIABLE UPDATE  VALUES

export const mainApplicantProcessVarList = (processVarName, value, type, moreInfo = false) => {
  if (processVarName === "applicantSherlock") { };
  if (typeof value === "object" && !type) {
    return { type: MAINAPPLICANTAPILIST, payload: processVarName?{ [processVarName]: { ...value } }:value, };
  } else {
    return {
      type: MAINAPPLICANTAPILIST,
      payload: { [processVarName]: { type, value, valueInfo: { moreInfo } } },
    };
  }
};
export const mainApplicantCompleteStatus = (status) => {
  return {
    type: MAINAPPCOMPLETE_STATUS,
    payload: status,
  };
};


//missing documentvalue
export const missingDocuValues = (missingVal) => {
  return {
    type: MAINAPPLICANT_MISSINGVAL,
    payload: missingVal
  }
}
//missing documentvalue
export const missingDocuValuesAdhar = (missingVal) => { return { type: AADHAR_CARD_MISSINGVAL, payload: missingVal } }
export const missingPanVal = (missingVal) => { return { type: MAINAPPLICANT_PANVALUE, payload: missingVal } }
export const deletionCount = (deletionCount) => { return { type: CURRENT_LIST, payload: deletionCount } }
export const totalDeletionCnt = (totalCnt) => { return { type: COAPP_DELETION_LIST, payload: totalCnt } }
export const newCoAppAddCnt = (totalCnt) => { return { type: NEWCOAPP_CNT, payload: totalCnt } }
export const reporteeCountUpdate = (data) => { return { type: REPORTEECOUNT, payload: data, }; };
export const reporteeCurrentCountUpdate = (data) => { return { type: REPORTEECURRENTCOUNT, payload: data, }; };
