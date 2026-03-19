import {
  CONTAINER_STATUS,
  BUSINESS_DATA,
  ELIGIBILITY_STATUS,
  TASK_COMPLETION_STEP,
  CURRENT_STATUS,
  PLAIN_BACKGROUND_IMAGE,
  SPECIAL_BUSINESS_TYPE,
  APPLICATION_ID, EXISTING_CUSTOMERVAL, PROCESSVARUPDATE, FORECLOSERDETAILS, EXISTING_CUST_ELIGIBLE_FAIL,
  RESET_ELIGIBILITY_STATE, EXIST_ELIGIBLE_RESP, HIGHMARK_BASIC, PROPERTY_COUNT, PROPERTY_DETAILS, MDM_MAPPING
} from "../actionTypes/EligibilityCheck";

let initialState = {
  backBtn: false,
  statusRng: 30,
  nextBtn: false,
  businessData: "",
  eligibilityStatus: false,
  taskCompletionStep: {
    stepOne: "",
    stepTwo: "",
    stepThree: "",
    stepFour: "",
  },
  removeImage: false,
  currentStage: "",
  specialCase: false,
  applicationId: "",
  existingCustomerValue: '', processVariableUpdateList: '', foreCloserDetails: '',
  existingCustEligibleFail: '', existCustEligibleVal: '', highmarkBasicResp: '', propertyCount: '', propertydocumentProcVar: '',
  mdmMapping: {}
};

const EligibilityCheck = (state = initialState, action) => {
  const { backBtn, statusRng, nextBtn, type, payload } = action;
  switch (type) {
    case CONTAINER_STATUS:
      return {
        ...state,
        backBtn,
        statusRng,
        nextBtn,
      };
    case BUSINESS_DATA:
      return {
        ...state,
        businessData: payload,
      };
    case APPLICATION_ID:
      return {
        ...state,
        applicationId: payload
      }
    case SPECIAL_BUSINESS_TYPE:
      return {
        ...state,
        specialCase: payload,
      };
    case ELIGIBILITY_STATUS:
      return {
        ...state,
        eligibilityStatus: payload,
      };
    case CURRENT_STATUS:
      return {
        ...state,
        currentStage: payload,
      };
    case PLAIN_BACKGROUND_IMAGE:
      return {
        ...state,
        removeImage: payload,
      };
    case EXIST_ELIGIBLE_RESP:
      return {
        ...state,
        existCustEligibleVal: payload,
      };
    case TASK_COMPLETION_STEP:
      return {
        ...state,
        taskCompletionStep: {
          ...state.taskCompletionStep,
          [action.stepNumber]: action.value,

        },
      };
    case EXISTING_CUSTOMERVAL:
      return { ...state, existingCustomerValue: payload }
    case PROPERTY_COUNT:
      return { ...state, propertyCount: payload }
    case HIGHMARK_BASIC:
      return { ...state, highmarkBasicResp: payload }
    case PROCESSVARUPDATE:
      let removeEmptyKey = {};
      if (Object.keys(payload).length) for (let key in payload) {
        if (key) removeEmptyKey[key] = payload[key]
      }
      return {
        ...state,
        processVariableUpdateList: {
          ...state.processVariableUpdateList,
          ...removeEmptyKey
        }
      }
    case FORECLOSERDETAILS:
      const data = !payload.length ? [] : [...state.foreCloserDetails, ...payload]
      return {
        ...state,
        foreCloserDetails: data
      }
    case EXISTING_CUST_ELIGIBLE_FAIL:
      return {
        ...state,
        existingCustEligibleFail: payload
      }
    case RESET_ELIGIBILITY_STATE:
      if (payload === 'allValues') return {
        backBtn: false,
        statusRng: 30,
        nextBtn: false,
        businessData: "",
        eligibilityStatus: false,
        taskCompletionStep: {
          stepOne: "",
          stepTwo: "",
          stepThree: "",
          stepFour: "",
        },
        removeImage: false,
        currentStage: "",
        specialCase: false,
        applicationId: "",
        existingCustomerValue: '', processVariableUpdateList: '', foreCloserDetails: '',
        existingCustEligibleFail: '', existCustEligibleVal: '', highmarkBasicResp: '', propertyCount: '', propertydocumentProcVar: '',
        mdmMapping: {}
      };
      if (Array.isArray(payload)) {
        let cloningObj = { ...state.processVariableUpdateList }
        for (let key in cloningObj)
          if (!payload.includes(key)) { delete cloningObj[key]; }
        return { ...state, processVariableUpdateList: { ...cloningObj } }
      } else {
        delete state.processVariableUpdateList[payload]

        return state
      }
    case PROPERTY_DETAILS:
      return {
        ...state,
        propertydocumentProcVar: { ...state.propertydocumentProcVar, ...payload }
      }
    case MDM_MAPPING:
      return {
        ...state, mdmMapping: {
          ...state.mdmMapping,
          ...payload
        }
      }
    default:
      return state;
  }
};
export default EligibilityCheck;
