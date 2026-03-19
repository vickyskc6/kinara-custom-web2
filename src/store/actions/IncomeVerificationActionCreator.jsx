import {FOMRDOWNLOAD, GST_RESPONSE, ALL_INCOME_VARIABLES, B18FAILURE,LATESTVARIABLE } from "../actionTypes/IncomeVerificationTypes";

export const getGstRespone = (data) => {
  return {
    type: GST_RESPONSE,
    payload: data,
  };
};

export const allShotUpdateVariable = ({ processVarName, value, type }) => {


  if (typeof value === "object") {
    let eachValue = {
      key: processVarName,
      value: {
        [processVarName]: { ...value },
      },
    };

    return { type: ALL_INCOME_VARIABLES, payload: { eachValue } };
  } else {
    let eachValue = {
      key: processVarName,
      value: {
        [processVarName]: { type, value, valueInfo: {} },
      },
    };

    return { type: ALL_INCOME_VARIABLES, payload: { eachValue } };
  }
};

export const b18failureActionCreator = (msg) => { return { type: B18FAILURE, payload: msg } }
export const latestProcVariables = (data) => { return { type: LATESTVARIABLE, payload: data } }
export const formDownLoad = (data) => {    return {type:FOMRDOWNLOAD,payload:data}} 

// export const loanApprovalProcessVarUpdate = ({ processVarName, value, type }) => {
//   if (typeof value === "object") {
//     let eachValue = {
//       key:processVarName,
//       value:{
//         [processVarName]: { ...value }
//       }
//     }
//     return { type: ALL_INCOME_VARIABLES, payload: eachValue };
//   } else {
//     return {
//       type: PROCESSVARUPDATE,
//       payload: { [processVarName]: { type, value, valueInfo: {} } },
//     };
//   }
// };
