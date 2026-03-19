import {
    BUSINESS_ADDRESS_DETAILS, APPLICANTBUSINESSREGDOCSINFO, SCREENING_CUST_STATUS, ELIGIBILITY_PROCESSVARLIST, ERROR_MSG,
    GST_NUMBERVALMISS, RESET_BUSINESS, GETALLVARIABLE, COMPLETELIST
} from '../actionTypes/BusinessDetails'

const initialState = {
    businessAddressDetails: {},
    ApplicantBusinessRegDocsInfo: [],
    screenigCustResp: "", businessDetailsProcessVarList: '',
    errorMsg: {}, gstValuesMissing: '', allProcVarialbes: '',
    highmarkSherlockStatus: { highmark: [], sherlock: [] }
}


const BusinessDetailsReducer = (state = initialState, action) => {
    switch (action.type) {
        case BUSINESS_ADDRESS_DETAILS:
            return {
                ...state,
                businessAddressDetails: {
                    state: action.state,
                    district: action.district
                }
            }
        case APPLICANTBUSINESSREGDOCSINFO:
            return {
                ...state,
                // ApplicantBusinessRegDocsInfo:''
                ApplicantBusinessRegDocsInfo: [...state.ApplicantBusinessRegDocsInfo, action.payload]
            }
        case SCREENING_CUST_STATUS:
            return {
                ...state,
                screenigCustResp: action.payload
            }
        case GST_NUMBERVALMISS:
            return {
                ...state,
                gstValuesMissing: action.payload
            }
        case ELIGIBILITY_PROCESSVARLIST:
            if (action.moreInfo && Array.isArray(action.moreInfo) && action.moreInfo.length) {
                action.moreInfo.map(value => delete state.businessDetailsProcessVarList[value])
            }
            const getVar = Object.keys(action.payload); 
            if (action.payload&&action.payload[getVar]&&(action.payload[getVar].type ===null || action.payload[getVar].value === null || action.payload[getVar][getVar] )) return { ...state }
            return {
                ...state,
                businessDetailsProcessVarList: {
                    ...state.businessDetailsProcessVarList,
                    ...action.payload
                }
            }
        case ERROR_MSG:
            return {
                ...state,
                errorMsg: {
                    ...state.errorMsg,
                    [action.payload.key]: action.payload.value
                }
            }
        case RESET_BUSINESS:
            if (action.payload === 'allValues') {
                return {

                    businessAddressDetails: {},
                    ApplicantBusinessRegDocsInfo: [],
                    screenigCustResp: "", businessDetailsProcessVarList: '',
                    errorMsg: {}, gstValuesMissing: ''
                }
            }
            return { ...state }
        case GETALLVARIABLE:
            return {
                ...state,
                allProcVarialbes: action.payload
            }
        case COMPLETELIST:
            return {
                ...state,
                highmarkSherlockStatus: action.payload

            }
        default:
            return state;
    }
}

export default BusinessDetailsReducer;