import {
    BANKACCOUNT_COUNTS_INCREASE,
    BANKACCOUNT_COUNTS_DECREASE,
    BANKACCOUNT_COUNTS_INITIAL,
    SET_REACHED_COUNTS,
    SET_BUSINESS_REACHED_COUNTS,
    SET_COAPPLICANT_REACHED_COUNTS,
    MAINAPPLICANT_COUNTS,
    COAPPLICANT_COUNTS,
    BUSINESS_COUNTS,
    MAIN_COUNT,
    CO_COUNT,
    BUSI_COUNT,
    BANK_NAME, BANK_DETAILS
} from "../actionTypes/BankDetails";

export const mainApplicantBankDetailsCount = (count) => {
    return {
        type: MAINAPPLICANT_COUNTS,
        payload: count,
    };
};

export const coApplicantBankDetailsCount = (count) => {
    return {
        type: COAPPLICANT_COUNTS,
        payload: count,
    };
};

export const businessBankDetailsCount = (count) => {
    return {
        type: BUSINESS_COUNTS,
        payload: count,
    };
};


export const BankNameAction = (bank) => {
    return {
        type: BANK_NAME,
        payload: bank
    }
}



export const updateBankDetailsCount = (count) => {
    return {
        type: BANKACCOUNT_COUNTS_INCREASE,
        payload: count,
    };
};

export const DecreaseBankDetailsCount = (count) => {
    return {
        type: BANKACCOUNT_COUNTS_DECREASE,
        payload: count,
    };
};

export const setInitialBankDetailsCount = (count) => {
    return {
        type: BANKACCOUNT_COUNTS_INITIAL,
        payload: count,
    };
};

export const setReachedStatus = (data) => {
    return {
        type: SET_REACHED_COUNTS,
        payload: data,
    };
};

export const setCoApplicantReachedStatus = (data) => {
    return {
        type: SET_COAPPLICANT_REACHED_COUNTS,
        payload: data,
    };
};
export const setBusinessReachedStatus = (data) => {
    return {
        type: SET_BUSINESS_REACHED_COUNTS,
        payload: data,
    };
};


export const setMainCount = data => {
    return {
        type: MAIN_COUNT,
        payload: data
    }
}

export const setCoCount = data => {
    return {
        type: CO_COUNT,
        payload: data
    }
}

export const setBusiCount = data => {
    return {
        type: BUSI_COUNT,
        payload: data
    }
}
export const businessDetails = data => ({ type: BANK_DETAILS, payload: data });