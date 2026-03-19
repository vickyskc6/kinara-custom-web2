import Axios from "axios";

// export const isStaging = process.env.REACT_APP_BASEURL|| window?.location?.href.includes("https://kinara-staging.autonom8.com/") ? true : false;
export const isStaging = process.env.REACT_APP_BASEURL|| window?.location?.href.includes("https://kinara-staging.autonom8.com/gcs/kinara-cutom-web/") ? true : false;

// export const REACT_APP_BASEURL = 'https://preprod-mykinara.kinarauat.com/'
export const REACT_APP_BASEURL = 'https://uat-mykinara.kinaracapital.com/'
export const REACT_APP_DEV_SERVER_URL = "https://dev-server.autonom8.com/kinara-full/#/"
export const REACT_APP_CHATBOT_STAGING = 'https://livechat-staging.autonom8.com/chat/bundle.js'
export const REACT_APP_CHATBOT_PROD = 'https://livechat.autonom8.com/chat/bundle.js'
export const REACT_APP_CAPTCHA = '6Ld3uDQbAAAAANyKDBGq9aHVOKjPlKGtjfQBP0ia'
export const REACT_APP_CAPTCHA_V2 = '6LeWDDUbAAAAABbkJeuw08pSWwWujKZyAYGx6Mzm';

let baseURL = isStaging ? REACT_APP_BASEURL : 'https://mykinara.kinaracapital.com/';
export const api = Axios.create({
  baseURL: baseURL,
  headers: { "Content-Type": "application/json" },
  params: {}
});
export const serviceApi = Axios.create({
  baseURL: baseURL,
  headers: { "Content-Type": "application/json" },
  params: {}
});
export const loanDecisionLink = isStaging? 'https://uatlandingpage.kinaracapital.com/' : 'https://businessloans.kinaracapital.com/';


export const APP_BASEURL = baseURL; 