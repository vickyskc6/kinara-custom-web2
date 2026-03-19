import {
  COAPPLICANT_ADHAR_ADDRESS,
  AADHARCARD_ADDRESS,
  CURRENT_RESI_ADRESS_PINBASED_VALUE,
  CO_APPLICANT_COUNT,
  CO_APP_HIGHMARK,
  CO_APP_SERLOCK, UPDATE_REP_CURR_COUNT, UPDATE_REP_TOT_COUNT,
  CO_APP_COMPLETE, CO_APP_PROCESSVARLIST, COAPP_PAN_MISSING_VALUE, COAPP_AddR_MISSING_VALUE,
  COAPPLICANT_RESETVALUES, COAPP_ADHAR_MISSINGVAL, PANIDPROOF_MSSINGVAL
} from "../actionTypes/coApplicant";

let initialState = {
  aadharPinBasedDetails: {},
  aadharCardAddress: {},
  currentResiAddressPinBased: {},
  coAppCount: "",
  coAppHighMarkData: {

  },
  coAppserlock: {},
  coApplicantComplete: false, coAppProcessVarList: '', missingPanValues: '', missingAddrValues: '',
  coAppAdharMissVal: '', panIdproofMissingVal: "",
  reporteeCountState: {
    CoApp_Family: { reporteeCurrentCount: 1, reporteeCount: 1 },
    CoApp1: { reporteeCurrentCount: 1, reporteeCount: 1 },
    CoApp2: { reporteeCurrentCount: 1, reporteeCount: 1 },
    CoApp3: { reporteeCurrentCount: 1, reporteeCount: 1 },
    CoApp4: { reporteeCurrentCount: 1, reporteeCount: 1 },
    CoApp5: { reporteeCurrentCount: 1, reporteeCount: 1 },
  }
};

function coApplicantReducer(state = initialState, action) {
  switch (action.type) {
    case UPDATE_REP_CURR_COUNT:
      return {
        ...state,
        reporteeCountState: {
          ...state.reporteeCountState,
          [action.userType]: {
            ...state.reporteeCountState[action.userType],
            reporteeCurrentCount: action.payload
          }

        }
      }
    case UPDATE_REP_TOT_COUNT:
      return {
        ...state,
        reporteeCountState: {
          ...state.reporteeCountState,
          [action.userType]: {
            reporteeCurrentCount: action.payload,
            reporteeCount: action.payload
          }
        }
      }
    case CO_APPLICANT_COUNT:
      return {
        ...state,
        coAppCount: action.payload,
      };
    case COAPPLICANT_ADHAR_ADDRESS:
      let { payload, aadharPinAddrKey } = action;
      return {
        ...state,

        aadharPinBasedDetails: {
          [aadharPinAddrKey]: payload,
        },
      };
    case COAPP_PAN_MISSING_VALUE:
      return { ...state, missingPanValues: action.payload }
    case COAPP_AddR_MISSING_VALUE:
      return { ...state, missingAddrValues: { ...state.missingAddrValues, [action.baseName]: action.payload } }
    case PANIDPROOF_MSSINGVAL:
      return { ...state, panIdproofMissingVal: { ...state.panIdproofMissingVal, [action.baseName]: action.payload } }
    case COAPP_ADHAR_MISSINGVAL:
      return { ...state, coAppAdharMissVal: { ...state.coAppAdharMissVal, [action.baseName]: action.payload } }
    case COAPPLICANT_RESETVALUES:
      {
        let { payload } = action;
        if (payload === 'allValues') return {
          aadharPinBasedDetails: {},
          aadharCardAddress: {},
          currentResiAddressPinBased: {},
          coAppCount: "",
          coAppHighMarkData: {},
          coAppserlock: {},
          coApplicantComplete: false, coAppProcessVarList: '', missingPanValues: '', missingAddrValues: '',
          coAppAdharMissVal: '', panIdproofMissingVal: "",
          reporteeCountState: {
            CoApp_Family: { reporteeCurrentCount: 1, reporteeCount: 1 },
            CoApp1: { reporteeCurrentCount: 1, reporteeCount: 1 },
            CoApp2: { reporteeCurrentCount: 1, reporteeCount: 1 },
            CoApp3: { reporteeCurrentCount: 1, reporteeCount: 1 },
            CoApp4: { reporteeCurrentCount: 1, reporteeCount: 1 },
            CoApp5: { reporteeCurrentCount: 1, reporteeCount: 1 },
          }
        }
        else if (typeof payload === 'object') {
          if (state.coAppProcessVarList.CoApp_Family) delete state.coAppProcessVarList.CoApp_Family[payload.value]
          return { ...state }
        }
        return { ...state, [payload]: '' }
      }
    case CO_APP_SERLOCK:
      return {
        ...state,
        coAppserlock: {
          ...state.coAppserlock,
          [action.coAppCnt]: action.payload,
        }
      }
    case AADHARCARD_ADDRESS:
      let address = action.payload;
      let dynamicProcName = action.procVarName;
      return {
        ...state,

        aadharCardAddress: {
          [dynamicProcName]: address,
        },
      };
    case CURRENT_RESI_ADRESS_PINBASED_VALUE:
      let resiAddress = action.payload;
      let procVarType = action.procVarType;
      return {
        ...state,
        currentResiAddressPinBased: {
          [procVarType]: resiAddress,
        },
      };
    case CO_APP_COMPLETE:
      return {
        ...state,
        coApplicantComplete: action.payload
      }
    case CO_APP_HIGHMARK:
      return {
        ...state,
        coAppHighMarkData: {
          ...state.coAppHighMarkData,
          [action.count]: action.payload,
        }
      }
    case CO_APP_PROCESSVARLIST:
      return {
        ...state,
        coAppProcessVarList: {
          ...state.coAppProcessVarList,
          [action.userType]: { ...state.coAppProcessVarList[action.userType], ...action.payload },
          // [action.userType]:
        }
      }
    default:
      return state;
  }
}

export default coApplicantReducer;
