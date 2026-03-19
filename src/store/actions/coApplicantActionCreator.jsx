import {
  COAPPLICANT_ADHAR_ADDRESS, AADHARCARD_ADDRESS, CURRENT_RESI_ADRESS_PINBASED_VALUE, CO_APPLICANT_COUNT, CO_APP_HIGHMARK, CO_APP_SERLOCK, CO_APP_COMPLETE
  , CO_APP_PROCESSVARLIST, COAPP_PAN_MISSING_VALUE, COAPPLICANT_RESETVALUES, COAPP_AddR_MISSING_VALUE, COAPP_ADHAR_MISSINGVAL,
  PANIDPROOF_MSSINGVAL, UPDATE_REP_CURR_COUNT,UPDATE_REP_TOT_COUNT
} from "../actionTypes/coApplicant";

//store some address value based on aadhar pin

export const aadharPinBasedAddress = (aadharPinAddress, aadharPinAddrKey) => {
  return { type: COAPPLICANT_ADHAR_ADDRESS, payload: aadharPinAddress, aadharPinAddrKey };
};
//aadharcard full address

export const aadhardFullAddress = (address, procVarName) => {
  return { type: AADHARCARD_ADDRESS, payload: address, procVarName };
};

//CURRETN RESI ADDRESS PIN BASED VALUES
export const currentResiAddressPinBased = (resiAddress, procVarType) => {
  return { type: CURRENT_RESI_ADRESS_PINBASED_VALUE, payload: resiAddress, procVarType };
};

//CO_APPLICANT COUNT UPDATE
export const coApplicantCountUpdate = (count) => {
  return { type: CO_APPLICANT_COUNT, payload: Number(count) };
};

//highmark values store in redux 

export const coApplicantHighmark = (data, coAppCount) => {
  return { type: CO_APP_HIGHMARK, payload: data, count: coAppCount }

}

//reset form values
export const resetCoAppStateVal = (data) => {
  return { type: COAPPLICANT_RESETVALUES, payload: data }

}

//SERLOCK REPORT 
export const serlockReport = (serlockDat, coAppCnt) => {
  return {
    type: CO_APP_SERLOCK,
    payload: serlockDat,
    coAppCnt
  }
}

//fathe name owner name dob values update

export const coAppFatherNameHandler = (currentVal) => { return { type: COAPP_PAN_MISSING_VALUE, payload: currentVal, } }
export const coAppAadharMissval = (currentVal, baseName) => { return { type: COAPP_ADHAR_MISSINGVAL, payload: currentVal, baseName } }
export const coAppPanIdProofMissingVal = (currentVal, baseName) => { return { type: PANIDPROOF_MSSINGVAL, payload: currentVal, baseName } }
//fathe name owner name dob values update

export const coAppAddressProofMissVal = (currentVal, baseName) => {
  return {
    type: COAPP_AddR_MISSING_VALUE,
    payload: currentVal,
    baseName
  }
}

//CO APPLICANT COMPLETE 

export const coApplicantComplete = (status) => {
  return {
    type: CO_APP_COMPLETE,
    payload: status
  }
}

export const coApplicantExistingCustomer = (processVarName, value, type, userType, moreInfo = false) => {
  if (!processVarName && !type) {
    return { type: CO_APP_PROCESSVARLIST, payload: { ...value }, userType }
  } else if (typeof value === 'object' && type === 'false' && processVarName) {
    return {
      type: CO_APP_PROCESSVARLIST,
      payload: { [processVarName]: { ...value } },
      userType,
    }
  } else {

    return {
      type: CO_APP_PROCESSVARLIST,
      payload: { [processVarName]: { type, value, valueInfo: {} } }, userType
    }
  }
}


export function reporteeCurrCountUpdate({ count, userType }) {
  return {
    type: UPDATE_REP_CURR_COUNT,
    payload: count,
    userType
  }
}
export function reporteeTotalCountUpdate({ count, userType }) {
  return {
    type: UPDATE_REP_TOT_COUNT,
    payload: count,
    userType
  }
}

