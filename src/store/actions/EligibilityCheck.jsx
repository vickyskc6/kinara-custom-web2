import {
  CONTAINER_STATUS,
  BUSINESS_DATA,
  ELIGIBILITY_STATUS,
  TASK_COMPLETION_STEP,
  EXISTING_CUSTOMERVAL,
  CURRENT_STATUS,
  PLAIN_BACKGROUND_IMAGE,
  SPECIAL_BUSINESS_TYPE,
  APPLICATION_ID, HIGHMARK_BASIC,
  PROCESSVARUPDATE, FORECLOSERDETAILS, EXISTING_CUST_ELIGIBLE_FAIL, RESET_ELIGIBILITY_STATE, EXIST_ELIGIBLE_RESP,
  PROPERTY_COUNT,PROPERTY_DETAILS,MDM_MAPPING
} from "../actionTypes/EligibilityCheck";

export const containerStatus = (backBtn, statusRng, nextBtn) => {
  return {
    type: CONTAINER_STATUS,
    backBtn,
    statusRng,
    nextBtn,
  };
};

//business Data

export const typesOfBusinessData = (data) => {
  return {
    type: BUSINESS_DATA,
    payload: data,
  };
};

//eligibility check status

export const eligibilityCheckStatus = (status) => {
  return {
    type: ELIGIBILITY_STATUS,
    payload: status,
  };
};

//task status Step

export const taskStatusStep = (stepNumber, value) => {
  return {
    type: TASK_COMPLETION_STEP,
    stepNumber,
    value,
  };
};

//let current status
export const currentStatus = (status) => {
  return {
    type: CURRENT_STATUS,
    payload: status,
  };
};

//AADD PALIN BACKROUNG COLOR

export const removeBackgroundImage = (status) => {
  return {
    type: PLAIN_BACKGROUND_IMAGE,
    payload: status,
  };
};

//isSpecial case

export const specialBusinessCase = (specialCase) => {
  return {
    type: SPECIAL_BUSINESS_TYPE,
    payload: specialCase,
  };
};

//APPLICATION ID

export const applicationIDStore = (id) => {
  return {
    type: APPLICATION_ID,
    payload: id,
  };
};

//EXISTING CUSTOMER VALUES

export const existingCustomerValues = (existingCustVal) => {
  return {
    type: EXISTING_CUSTOMERVAL,
    payload: existingCustVal,
  };
};

export const eligibilityProcessVarUpdate = (processVarName, value, type, moreInfo = false) => {
  if (typeof value === 'object' && type === 'String') {
    return {
      type: PROCESSVARUPDATE,
      payload: { [processVarName]: { type, value, valueInfo: {} } }
    }
  } else if (typeof value === 'object') {
    return {
      type: PROCESSVARUPDATE,
      payload: processVarName ? { [processVarName]: { ...value } } : { ...value }
    }
  } else {

    return {
      type: PROCESSVARUPDATE,
      payload: { [processVarName]: { type, value, valueInfo: {} } }
    }
  }
}

//existing customer fore closer and other information

export const foreCloserDetailsOtherInfo = (data) => {
  return {
    type: FORECLOSERDETAILS,
    payload: data
  }
}

//RESET STATE VALUES
export const resetEligibilityStateValue = (data) => {
  return {
    type: RESET_ELIGIBILITY_STATE,
    payload: data
  }
}

//existing customer eligible failure
export const existingCustomerEligibleFailue = (msg) => { return { type: EXISTING_CUST_ELIGIBLE_FAIL, payload: msg } };
export const existingCustomerEligibleData = (data) => { return { type: EXIST_ELIGIBLE_RESP, payload: data } };
export const highmarkBasicResp = (data) => { return { type: HIGHMARK_BASIC, payload: data } };
export const propertyCount = (data) => { return { type: PROPERTY_COUNT, payload: data } };
export const propertyDetails = (data) => { return { type: PROPERTY_DETAILS, payload: data } };
export const mdmMapping = (data) => { return { type: MDM_MAPPING, payload: data } };