import {
    LOCATION,
    SELECT_LANGUAGE,
    START_APPLICATION, START_INSTANCE,
    INSTANCE_ID,
    MOBILENUMBER,
    KINARA_QUERY_STRING, GLOBAL_CURRENT_STAGE,
    ACKNOWLEDGEMENT,
    WEBLAST_ACCESSED_SCREEEN, ISEXITINGMOBILENUMBER,
    QUERRY_LANGUAGE, CUSTOMEVENT_LOGGERDATA, DISCONTINUE_CUSTOMER,
    SET_INSTANCE_ID, EXPIREDATE, AUDITLOGSDATA, LOGINREG_DETAILS, RESET_STATEVAL, RESEND_OTP_LIMIT, KINARA_VERIFY,
    LOCATION_DATA, ADJUST_EVENT_LOGS,RESET_STATE
} from '../actionTypes/loginRegister';

const initialState = {
    startApplication: false,
    selectLanguage: '',
    businessId: '',
    mobileNumber: '',
    acknowledgement: false,
    data: '',
    location: '',
    instanceID: '',
    campaign: '',
    webLast_accessed_screen: "",
    isExistingMobileNumber: '',
    querryStringLang: '',
    customeEventData: '', globalCurrentStage: '',
    setInstanceIdFromLink: "", discondinueCustomerData: '', authExpireDate: '',
    pathNames: [], coAppPathNames: {}, auditLogData: {}, logInRegDetails: {}, resendOtpLimit: 0, kinaraDedupeVerify: false,
    locationData: '',
    adjustEventLogs: {}
}

const loginRegisterReducer = (state = initialState, action) => {

    const { type, payload } = action;
    switch (type) {
        case RESET_STATE:
            return {
                startApplication: false,
                selectLanguage: '',
                businessId: '',
                mobileNumber: '',
                acknowledgement: false,
                data: '',
                location: '',
                instanceID: '',
                campaign: '',
                webLast_accessed_screen: "",
                isExistingMobileNumber: '',
                querryStringLang: '',
                customeEventData: '', globalCurrentStage: '',
                setInstanceIdFromLink: "", discondinueCustomerData: '', authExpireDate: '',
                pathNames: [], coAppPathNames: {}, auditLogData: {}, logInRegDetails: {}, resendOtpLimit: 0, kinaraDedupeVerify: false,
                locationData: '',
                adjustEventLogs: {}
            }
        case ADJUST_EVENT_LOGS:

            return {
                ...state,
                adjustEventLogs: {
                    ...state.adjustEventLogs,
                    ...payload
                }
            }
        case SET_INSTANCE_ID:

            return {
                ...state,
                setInstanceIdFromLink: payload
            }
        case START_APPLICATION:
            return {
                ...state,
                startApplication: payload
            }
        case LOCATION_DATA:
            return { ...state, locationData: payload }
        case GLOBAL_CURRENT_STAGE:
            return { ...state, globalCurrentStage: payload }
        case SELECT_LANGUAGE:
            return { ...state, selectLanguage: payload }
        case RESEND_OTP_LIMIT:
            return { ...state, resendOtpLimit: 0 }
        case ACKNOWLEDGEMENT:
            return {
                ...state,
                acknowledgement: payload
            }
        case MOBILENUMBER:
            return {
                ...state,
                mobileNumber: payload
            }
        case START_INSTANCE:
            return {
                ...state,
                data: payload
            }
        case LOCATION:
            return {
                ...state,
                location: payload
            }
        case KINARA_VERIFY:
            return {
                ...state,
                kinaraDedupeVerify: action.status
            }
        case INSTANCE_ID:
            return {
                ...state,
                instanceID: payload
            }
        case KINARA_QUERY_STRING:
            return {
                ...state,
                campaign: {
                    type: "String",
                    value: payload,
                    valueInfo: {}
                }
            }
        case WEBLAST_ACCESSED_SCREEEN:
            let newPath = [];
            let coAppPath = [];
            if (!payload.includes("/coApplicant") || payload.includes('/coApplicantProceed') || action.coAppCount === 'CoApp_Family') {

                newPath.push(payload);

                let removeIndex = state.pathNames.indexOf(action.coAppCount);
                if (removeIndex !== -1 && action.coAppCount) state.pathNames.splice(removeIndex, 1)
                // state.coAppPathNames = {}
            }
            if (action.coAppCount && action.coAppCount !== 'CoApp_Family' && !payload.includes('/coApplicantProceed')) {
                coAppPath.push(payload)
                if (state.coAppPathNames[action.coAppCount]) {
                    coAppPath = [...new Set([...state.coAppPathNames[action.coAppCount], ...coAppPath])];
                }
            }
            let updatedArr = new Set([...state.pathNames, ...newPath])
            updatedArr = Array.from(updatedArr)
            return {
                ...state,
                webLast_accessed_screen: payload,
                pathNames: updatedArr,
                coAppPathNames: {
                    ...state.coAppPathNames,
                    [action.coAppCount]: coAppPath
                }
            }
        case ISEXITINGMOBILENUMBER:
            return {
                ...state,
                isExistingMobileNumber: payload
            }
        case QUERRY_LANGUAGE:
            return {
                ...state,
                querryStringLang: payload
            }
        case LOGINREG_DETAILS:
            return {
                ...state,
                logInRegDetails: { ...payload }
            }
        case CUSTOMEVENT_LOGGERDATA:
            return {
                ...state,
                customeEventData: {
                    ...state.customeEventData,
                    ...action.payload,
                    lastUpdatedTime: new Date().toISOString()
                }
            }
        case DISCONTINUE_CUSTOMER:
            return {
                ...state,
                discondinueCustomerData: action.payload
            }
        case EXPIREDATE:
            return {
                ...state,
                authExpireDate: action.payload
            }
        case RESET_STATEVAL:
            return { ...state, [payload]: '', }
        case AUDITLOGSDATA:
            let data = JSON.parse(payload)

            return {
                ...state,
                auditLogData: {
                    ...state.auditLogData,
                    ...data
                }
            }
        default:
            return state;
    }
}

export default loginRegisterReducer;