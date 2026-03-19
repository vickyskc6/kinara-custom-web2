import {
    GET_ADDRESS, AADHAR_BASED_ADDRESSS,
    CURRENT_RESI_BASED_ADDRESSS, HIGHMARK_RESP,
    SERLOCKREPORT, DUPLICATEVAUECHECK,
    MAINAPPLICANTAPILIST, MAINAPPCOMPLETE_STATUS, MAINAPPLICANT_MISSINGVAL, REPORTEECOUNT,
    RESET_MAINAPP, AADHAR_CARD_MISSINGVAL, MAINAPPLICANT_PANVALUE, COAPP_DELETION_LIST, CURRENT_LIST, NEWCOAPP_CNT, REPORTEECURRENTCOUNT
} from '../actionTypes/mainApplicantActionType';

let initialState = {
    address: null,
    aadharBasedAddress: null,
    currentResiAddress: '',
    highMakData: '', serlockReport: "", mainApplicantProcessVarList: '',
    mainApplicantCompleteStatus: '', mainApplicantMissingVal: '', aadharMissVal: '',
    pancardMissVal: '', coAppDelList: '', coAppCurrentList: '', newCoAppAddCnt: '',
    reporteeCount: 1,
    reporteeCurrentCount: 1,

}

const mainApplicantReducer = (state = initialState, action) => {
    // panCardNumber


    let { payload } = action;
    switch (action.type) {

        case REPORTEECOUNT:
            return {
                ...state,
                reporteeCount: action.payload,
                reporteeCurrentCount: action.payload

            }
        case REPORTEECURRENTCOUNT:
            return {
                ...state,
                reporteeCurrentCount: action.payload
            }
        case DUPLICATEVAUECHECK:
            return {
                ...state,
                duplicateVal: {
                    ...state.duplicateVal,
                    [action['dynamicFieldName']]: action.payload
                }
            }
        case GET_ADDRESS:
            return {
                ...state,
                address: action.payload
            }

        case SERLOCKREPORT:
            return {
                ...state,
                serlockReport: action.payload
            }
        case AADHAR_BASED_ADDRESSS:
            return {
                ...state,
                address: {
                    ...state.address,
                },
                aadharBasedAddress: action.payload
            }
        case CURRENT_RESI_BASED_ADDRESSS:
            return {
                ...state,
                address: {
                    ...state.address,
                },
                aadharBasedAddress: { ...state.aadharBasedAddress },
                currentResiAddress: action.payload
            }
        case HIGHMARK_RESP:
            return {
                ...state,
                address: {
                    ...state.address,
                },
                aadharBasedAddress: { ...state.aadharBasedAddress },
                currentResiAddress: { ...state.currentResiAddress },
                highMakData: action.payload
            }
        case MAINAPPLICANTAPILIST:
            return {
                ...state,
                mainApplicantProcessVarList: {
                    ...state.mainApplicantProcessVarList,
                    ...action.payload
                }
            }
        case MAINAPPLICANT_MISSINGVAL:
            return { ...state, mainApplicantMissingVal: payload }
        case MAINAPPLICANT_PANVALUE:
            return { ...state, pancardMissVal: payload }
        case AADHAR_CARD_MISSINGVAL:
            return {
                ...state,
                aadharMissVal: payload
            }
        case MAINAPPCOMPLETE_STATUS:
            return { ...state, mainApplicantCompleteStatus: action.payload }
        case COAPP_DELETION_LIST:
            return { ...state, coAppDelList: payload }
        case CURRENT_LIST:
            return { ...state, coAppCurrentList: payload }
        case NEWCOAPP_CNT:
            return { ...state, newCoAppAddCnt: payload }
        case RESET_MAINAPP:
            if (payload === 'allValues') return {
                address: null,
                aadharBasedAddress: null,
                currentResiAddress: '',
                highMakData: '', serlockReport: "", mainApplicantProcessVarList: '',
                mainApplicantCompleteStatus: '', mainApplicantMissingVal: '', aadharMissVal: '',
                pancardMissVal: '', coAppDelList: '', coAppCurrentList: '', newCoAppAddCnt: '',
                reporteeCount: 1,
                reporteeCurrentCount: 1,
            
            }
            else if (typeof payload === 'object') {
                if (payload.value.includes('Number')) delete state.duplicateVal[payload.value]
                delete state.mainApplicantProcessVarList[payload.value]
                return { ...state }
            }
            else return { ...state, [payload]: '' }
        default:
            return state;
    }
}

export default mainApplicantReducer;