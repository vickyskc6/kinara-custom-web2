import {
  GST_RESPONSE,
  ALL_INCOME_VARIABLES, B18FAILURE,LATESTVARIABLE,FOMRDOWNLOAD
} from "../actionTypes/IncomeVerificationTypes";

let InitialState = {
  allIncomeVariables: {},
  latestVariable:{},
  digitalFormDownload:true,
  digitalFormUrl:''
};
const IncomeReducer = (state = InitialState, action) => {

  switch (action.type) {
    case FOMRDOWNLOAD:
      return {
        ...state,
        digitalFormDownload:action.payload.status,
        digitalFormUrl:action.payload.url
      }
    case LATESTVARIABLE:
      
      return {
        ...state,
        latestVariable:action.payload
      }
    case GST_RESPONSE:

      return { ...state, gstResponse: action.payload };

    case ALL_INCOME_VARIABLES:

      if ((action.payload.eachValue) && !(action.payload.eachValue.key in state.allIncomeVariables)) {

        return {
          ...state,
          allIncomeVariables: {
            ...state.allIncomeVariables,
            ...action.payload.eachValue.value
          }

        }
      } else {

        if (action.payload.eachValue) {
          delete state.allIncomeVariables[action.payload.eachValue.key];
          return {
            ...state,
            allIncomeVariables: {
              ...state.allIncomeVariables,
              ...action.payload.eachValue.value
            }

          }
        }

      }
      // return state  
      break;
    case B18FAILURE:
      state['b18failure'] = action.payload
      return state
    default:

      return state;
  }
};

export default IncomeReducer;
