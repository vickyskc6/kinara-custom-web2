import {
  BUSINESS_ADDRESS_DETAILS,
  APPLICANTBUSINESSREGDOCSINFO,
  SCREENING_CUST_STATUS, ELIGIBILITY_PROCESSVARLIST,
  ERROR_MSG, GST_NUMBERVALMISS, RESET_BUSINESS,GETALLVARIABLE,COMPLETELIST
} from "../actionTypes/BusinessDetails";

export const businessAddress = (state, district) => {
  return {
    type: BUSINESS_ADDRESS_DETAILS,
    state,
    district,
  };
};

export const ApplicantBusinessRegDocsInfo = (docInfo) => {
  return {
    type: APPLICANTBUSINESSREGDOCSINFO,
    payload: docInfo
  }
}

//screeng custome status
export const screenigCustomerStatus = (screeingState) => {
  return {
    type: SCREENING_CUST_STATUS,
    payload: screeingState
  }
}
//screeng custome status
export const gstNumberMiss = (screeingState) => {
  return {
    type: GST_NUMBERVALMISS,
    payload: screeingState
  }
}



export const businessApiUpdateValues = (processVarName, value, type, moreInfo = []) => {
  if(!processVarName && !type){ return{type:ELIGIBILITY_PROCESSVARLIST,payload:{...value},moreInfo};}
  if (typeof value === 'object' && type === 'false') {
    return {
      type: ELIGIBILITY_PROCESSVARLIST,
      payload: { [processVarName]: { ...value } },
      moreInfo,
    }
  } else {

    return {
      type: ELIGIBILITY_PROCESSVARLIST,
      payload: { [processVarName]: { type, value, valueInfo: {} } },
      moreInfo,
    }
  }
}
export const errorMsgHandler = (errorMsg, errorReason) => {
  return {
    type: ERROR_MSG,
    payload: { key: errorMsg, value: errorReason }
  }
}
export const resetBusinessDetails = deleteType => { return { type: RESET_BUSINESS, payload: deleteType } }
export const updateAllVariables = allVariables => { return { type: GETALLVARIABLE, payload: allVariables } }
export const sherlockHighMrkCmptList = (completeList)=>{return {type:COMPLETELIST,payload:completeList}};