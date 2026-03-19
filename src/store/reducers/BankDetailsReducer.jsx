import {
  BANKACCOUNT_COUNTS_INCREASE,
  BANKACCOUNT_COUNTS_DECREASE,
  BANKACCOUNT_COUNTS_INITIAL,
  SET_REACHED_COUNTS,
  SET_BUSINESS_REACHED_COUNTS,
  SET_COAPPLICANT_REACHED_COUNTS,
  SET_RESPONSE_FOR_GST_LOGIN,
  MAINAPPLICANT_COUNTS,
  COAPPLICANT_COUNTS,
  BUSINESS_COUNTS,
  MAIN_COUNT,
  CO_COUNT,
  BUSI_COUNT,
  BANK_NAME, BANK_DETAILS
} from "../actionTypes/BankDetails";
import { isLocalBankDetailsAvail } from '../../Context/CoAppContext';

const counts = isLocalBankDetailsAvail();


let bankDetailsInitialState = {
  count: 0,
  mainCount: counts ? counts.mainCount : 0,
  coCount: counts ? counts.coCount : 0,
  businessCount: counts ? counts.businessCount : 0,
  statusMainApplicantReached: false,
  statusCoApplicantReached: false,
  statusBusinessReached: false,
  mainApplicantBankCount: counts ? counts.mainApplicantBankCount : 0,
  coApplicantBankCount: counts ? counts.coApplicantBankCount : 0,
  businessBankCount: counts ? counts.businessBankCount : 0,
  bankName: [],
  bankDetails: {
    index: 0,
    currentCnt: 1,
    totalCnt: 1,
    bankTypeList: []
  }
};

const BankDetailsTypeReducer = (state = bankDetailsInitialState, action) => {
  switch (action.type) {
    case MAIN_COUNT:
      return { ...state, mainCount: action.payload }

    case CO_COUNT:
      return { ...state, coCount: action.payload }
    case BUSI_COUNT:
      return { ...state, businessCount: action.payload }
    case BANK_NAME:
      return { ...state, bankName: action.payload }
    case MAINAPPLICANT_COUNTS:
      return { ...state, mainApplicantBankCount: action.payloa }
    case COAPPLICANT_COUNTS:
      return { ...state, coApplicantBankCount: action.payloa }
    case BUSINESS_COUNTS:
      return { ...state, businessBankCount: action.payloa }

    case BANKACCOUNT_COUNTS_INITIAL:
      return { ...state, count: action.payload }
    case BANKACCOUNT_COUNTS_INCREASE:
      return { ...state, count: action.payload }

    case BANKACCOUNT_COUNTS_DECREASE:
      if (action.payload === 0) {
        return { ...state, count: action.payload }
      } else {
        return { ...state, count: action.payload - 1 }
      }


    case SET_REACHED_COUNTS:
      return { ...state, statusMainApplicantReached: action.payload }

    case SET_BUSINESS_REACHED_COUNTS:
      return { ...state, statusBusinessReached: action.payload }

    case SET_COAPPLICANT_REACHED_COUNTS:
      return { ...state, statusCoApplicantReached: action.payload }

    case SET_RESPONSE_FOR_GST_LOGIN:
      return
    case BANK_DETAILS:
      return {
        ...state,
        bankDetails: {
          ...state.bankDetails,
          ...action.payload
        }
      }
    default:
      return state;
  }
};

export default BankDetailsTypeReducer;
