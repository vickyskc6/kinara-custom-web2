import {
  LOCATION,
  SELECT_LANGUAGE,
  START_APPLICATION,
  START_INSTANCE,
  INSTANCE_ID,
  MOBILENUMBER,
  ACKNOWLEDGEMENT,
  KINARA_QUERY_STRING,
  WEBLAST_ACCESSED_SCREEEN,
  ISEXITINGMOBILENUMBER,
  QUERRY_LANGUAGE, CUSTOMEVENT_LOGGERDATA,
  SET_INSTANCE_ID, DISCONTINUE_CUSTOMER, EXPIREDATE, GLOBAL_CURRENT_STAGE,
  AUDITLOGSDATA, LOGINREG_DETAILS, RESET_STATEVAL, RESEND_OTP_LIMIT, KINARA_VERIFY, LOCATION_DATA, ADJUST_EVENT_LOGS,RESET_STATE
} from "../actionTypes/loginRegister";

//start application home page
export const startApplication = () => {
  return {
    type: START_APPLICATION,
    payload: true,
  };
};

//select language
export const selectLanguage = (language) => { return { type: SELECT_LANGUAGE, payload: language, }; };
//select language
export const resendOtpLimit = (count) => { return { type: RESEND_OTP_LIMIT, payload: count, }; };

//acknowledgement

export const acknowledgementAccept = () => {
  return {
    type: ACKNOWLEDGEMENT,
    payload: true,
  };
};

//mobile number

export const mobileNumberGet = (number) => {
  return {
    type: MOBILENUMBER,
    payload: number,
  };
};

//get id
export const starTaskData = (id) => {
  return {
    type: START_INSTANCE,
    payload: id,
  };
};

//location
export const startApplicationLocation = (location) => {
  return {
    type: LOCATION,
    payload: location,
  };
};

//INSTANCE id
export const startInstanceId = (id) => {
  return { type: INSTANCE_ID, payload: id };
};

export const setInstanceIdFromDecisionLink = (id) => {
  return { type: SET_INSTANCE_ID, payload: id };
};


//campaign values
export const kinaraQueryString = (value) => {
  return {
    type: KINARA_QUERY_STRING,
    payload: value,
  };
};

//user previous access screen
export const webLastAccessedScreen = (path, coApp = '') => {

  return {
    type: WEBLAST_ACCESSED_SCREEEN,
    payload: path,
    coAppCount: coApp
  };
};

// querry string language values

export const selectQuerryStringLanguage = (lang) => {
  return {
    type: QUERRY_LANGUAGE,
    payload: lang
  }
}

//check is existing customer based on mobile number
export const isExistingUserMobileNumberActionCreator = (number) => {
  return { type: ISEXITINGMOBILENUMBER, payload: number };
};


//  CUSTOM EVENT LOGGER DATA 
export const customEventLoggerUpdate = (data) => {
  return {
    type: CUSTOMEVENT_LOGGERDATA,
    payload: data
  }
}

//DISCONDINUE CUSTOMER VALUES
export const discondinueCustomerValue = (discondinueData) => {
  return {
    type: DISCONTINUE_CUSTOMER,
    payload: discondinueData
  }
}

//EXPIRE DATE
export const authTokenExpire = (authExpireDate) => {
  return {
    type: EXPIREDATE,
    payload: authExpireDate
  }
}
//EXPIRE DATE
export const auditLogsData = (data) => {
  return {
    type: AUDITLOGSDATA,
    payload: data
  }
}
//EXPIRE DATE
export const loginRegisterDetails = (data) => {
  return {
    type: LOGINREG_DETAILS,
    payload: data
  }
}
export const resetLogRegStateAction = (stateName) => {
  return {
    type: RESET_STATEVAL,
    payload: stateName
  }
}


export const kinaraPhoneDedupe = (status) => { return { type: KINARA_VERIFY, status } }
export const locationData = (data) => { return { type: LOCATION_DATA, payload: data } }
export const globalCurrentStage = (data) => { return { type: GLOBAL_CURRENT_STAGE, payload: data } }
export const adjustEventLogAction = (data) => { return { type: ADJUST_EVENT_LOGS, payload: data } }
export const resetLoginState = () => { return { type:RESET_STATE , payload: {} } }