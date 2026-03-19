import { SIMPLE_COUNTS,INSURANCE_STATUS, DECODE_BASE_64,ADDRCOUNT,CURRENT_DEC_FORM,COAPP_COUNTS,COAPP_OVD_COUNTS, ALL_EXISTING,HER_VIKAS,MAIN_EMAIL_VERIFIED,CO_EMAIL_VERIFIED,PROCESSVARUPDATE, GET_TASK_FOR_INDEX_LOAN_APPROVAL,
FINAL_ACCEPTANCE_DATA,COMBO_LOANDATA } from "../actionTypes/loanApprovalType";

export const loanCount = (count) => {
    return {
        type: SIMPLE_COUNTS,
        payload: count,
    };
};

export const decodeToValue = (data) => {
    return {
        type: DECODE_BASE_64,
        payload: data,
    };
};

export const herVikas = (data) => {
    return {
        type: HER_VIKAS,
        payload: data,
    };
};

export const getAllExistingVariable = (data) => {
    return {
        type: ALL_EXISTING,
        payload: data,
    };
};

export const mainEmailVerified = (data) => {

    return {
        type: MAIN_EMAIL_VERIFIED,
        payload: data,
    };
};


export const coEmailVerified = (data) => {

    return {
        type: CO_EMAIL_VERIFIED,
        payload: data,
    };
};


export const IsJsonString = str => {
    try {
      JSON.parse(str);
    } catch (error) {
      return false;
    }
    return true;
  };



export const loanApprovalProcessVarUpdate = ({processVarName,value,type})=> {

    if(typeof value === 'object') {
       return{ type:PROCESSVARUPDATE,
        payload:{[processVarName]:{...value}}
       }
    }else {
        
        return{
            type:PROCESSVARUPDATE,
            payload:{[processVarName]:{type,value,valueInfo:{}}}
        }
    }
}


export const getTaskForIndexLoanApproval = (data) => {
    return {
        type: GET_TASK_FOR_INDEX_LOAN_APPROVAL,
        payload: data,
    };
}
export const coAppCountForAddrDec = (cnt) => {    return {type:COAPP_COUNTS,payload:cnt}} 
export const coAppCountForOvdDec = (cnt) => {    return {type:COAPP_OVD_COUNTS,payload:cnt}} 
export const currentForm = (cnt) => {    return {type:CURRENT_DEC_FORM,payload:cnt}} 
export const totalAddrDecCntAck = (cnt) => {    return {type:ADDRCOUNT,payload:cnt}} 
export const comboLoanData = (data) => {    return {type:COMBO_LOANDATA,payload:data}} 
export const insuranceStatus = (data) => {    return {type:INSURANCE_STATUS,payload:data}} 
export const finalAcceptanceData = (data) => {    return {type:FINAL_ACCEPTANCE_DATA,payload:data}} 
