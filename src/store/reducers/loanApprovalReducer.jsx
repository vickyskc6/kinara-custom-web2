import {
  SIMPLE_COUNTS,
  DECODE_BASE_64,
  ALL_EXISTING,
  HER_VIKAS,
  CO_EMAIL_VERIFIED,
  MAIN_EMAIL_VERIFIED, FINAL_ACCEPTANCE_DATA,
  PROCESSVARUPDATE, COMBO_LOANDATA, INSURANCE_STATUS,
  GET_TASK_FOR_INDEX_LOAN_APPROVAL, COAPP_COUNTS, COAPP_OVD_COUNTS, CURRENT_DEC_FORM, ADDRCOUNT
} from "../actionTypes/loanApprovalType";

let initialState = {
  decodedValue: {},
  existingValues: {},
  herVikasValues: {},
  mainEmailVerified: "",
  coEmailVerified: "",
  revisedEmi: "",
  revisedTenure: "",
  processVariableUpdateList: "",
  getTaskForIndexLoanApproval: {},
  coAppCount: '', declaration: '', currentDecForm: '', totalAddrDecCnt: '', comboLoan: '',
  insurance: '', lapInsurance: '', finalAcceptanceData: {}
};

const LoanTypeReducer = (state = initialState, action) => {
  // console.log(action,"reducer")

  switch (action.type) {

    case GET_TASK_FOR_INDEX_LOAN_APPROVAL:
      return {
        ...state,
        getTaskForIndexLoanApproval: action.payload[0]
      }
    case INSURANCE_STATUS:
      const { payload } = action;
      return {
        ...state,
        insurance: payload.insurance,
        lapInsurance: payload.lapInsurance,
      }
    case SIMPLE_COUNTS:
      return { ...state, };
    case COAPP_COUNTS:
      const currentCnt = action.payload;
      return { ...state, coAppCount: currentCnt };
    case COAPP_OVD_COUNTS: {
      return { ...state, declaration: action.payload };
    }
    case ADDRCOUNT: {
      return { ...state, totalAddrDecCnt: action.payload };
    }
    case DECODE_BASE_64:
      return {
        ...state,
        decodedValue: action.payload.body,
      };
    case ALL_EXISTING:
      return {
        ...state,
        existingValues: action.payload,
      };
    case CURRENT_DEC_FORM:
      return {
        ...state,
        currentDecForm: action.payload,
      };
    case COMBO_LOANDATA:
      return {
        ...state, comboLoan: action.payload
      }

    case HER_VIKAS:
      return {
        ...state,
        herVikasValues: action.payload,
      };
    case MAIN_EMAIL_VERIFIED:

      return {
        ...state,
        mainEmailVerified: action.payload.data ? action.payload.data.isvalid : action.payload,
      };
    case CO_EMAIL_VERIFIED:
      return {
        ...state,
        coEmailVerified: action.payload.data ? action.payload.data.isvalid : action.payload,
      };
    case PROCESSVARUPDATE:
      // delete state.processVariableUpdateList.businessType;
      if (action.payload && action.payload?.businessType) delete action.payload.businessType;
      return {
        ...state,
        processVariableUpdateList: {
          ...state.processVariableUpdateList,
          ...action.payload
        }
      }
    case FINAL_ACCEPTANCE_DATA:
      return {
        ...state,
        finalAcceptanceData: action.payload
      }
    default:
      return state;
  }
};

export default LoanTypeReducer;
