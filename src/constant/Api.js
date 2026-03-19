import { APP_BASEURL, isStaging } from "../baseUrl/baseUrl";
const serviceApp = 'service-app/apis/v1/';
const adjustSDKToken = 'f629mn6h311c';
const adjustEventId = {
  app_launch: 'izdfjq',
  language_selection_screen: '6zifbs',
  language_selection_english: 'p8grie',
  language_selection_tamil: 'dy5cm1',
  language_selection_hindi: 'gmgewv',
  language_selection_telugu: '3mfi49',
  language_selection_kannada: 'deblnx',
  language_selection_marathi: 'aggisi',
  language_selection_gujarati: 'olnl5i',
  acknowledgement_screen: '1niet8',
  accept_policies: 'py299w',
  mobile_no_screen: 'ubsajq',
  get_otp: 'tyfzcv',
  otp_screen: 'ob4axe',
  confirm_otp: 'w7f5k0',
  business_info_screen: 'm8hrca',
  af_login: '4wtv6t',
  next_business_info: 'l2tr91',
  businesstype_screen: 'e7j1ur',
  next_businesstype: 'xougmq',
  subsectortype_screen: 'ki8p5v',
  next_subsectortype: 'ba0fvw',
  specificsectortype_screen: 'tskk2a',
  next_specificsectortype: '4ulk27',
  businessvintage_screen: 'n6o4te',
  next_businessvintage: '1x6h2r',
  turnover_screen: 'navzwe',
  next_turnover: 'shokrv',
  loanamount_screen: 's9p2aw',
  next_loanamount: 'e0hpur',
  emi_screen: 'jwprp6',
  next_emi: 'iarx0y',
  loanpurpose_screen: 'g6nf9x',
  next_loanpurpose: '95he34',
  pancardinfo_screen: 'c3dhcu',
  next_pancardinfo: '46qc5h',
  eligibility_complete_screen: 'tmtakc',
  fb_mobile_complete_registration: 'm7nsyj',
  sign_up: 'kx5gdn',
  dedupe_existingcustomer: '269zu2',
  campaign_info: "6lyuqz",
  eligibility_success: 'vj2mtn',
  Eligibility_Fail: "iwmdyo",
  businessreason_screen: 'djf4w6',
  next_businessreason: 'b5s1xc'


}
const adjustEventName = Object.keys(JSON.parse(JSON.stringify(adjustEventId))).reduce((acc, val) => { acc[val] = val; return acc }, {});
console.log({ adjustEventName })

const getOtp = `${APP_BASEURL}${serviceApp}sendOtp`;
const digitalLoan = `${APP_BASEURL}${serviceApp}smsTomobile-lafLink`;

// const verifyOtp = `${APP_BASEURL}engine-rest/login/otp/verify/`;
const verifyOtp = `${APP_BASEURL}${serviceApp}verifyMobileAppOtp`;
export const authentication = `${APP_BASEURL}engine-rest/authentication`;

// const getBusinessId = `${APP_BASEURL}engine-rest/process-definition?latest=true&key=Kinara_LOS_optimization_Live`;
const getBusinessId = `${APP_BASEURL}engine-rest/process-definition?latest=true&key=Kinara_LOS_optimization`;


const startInstance = `${APP_BASEURL}engine-rest/process-definition`;

const startTaskUrl = `${APP_BASEURL}engine-rest/task`;

const businessTypes = `${APP_BASEURL}${serviceApp}distinct`;

const bankNames = `${APP_BASEURL}${serviceApp}banks`;


const eligibilityCheck = `${APP_BASEURL}${serviceApp}checkEligibility`;

const storeDataPutRequest = `${APP_BASEURL}engine-rest/process-instance/`;

const getSpoke = `${APP_BASEURL}${serviceApp}get-spoke`;

//if spoke value morethan one

const checkActivityCount = `${APP_BASEURL}${serviceApp}checkActivityCount`;

//

const uploader = `${APP_BASEURL}engine-rest/upload`;

const parsePanCard = `${APP_BASEURL}${serviceApp}parsePan`;

const parseAdharcard = `${APP_BASEURL}${serviceApp}parseAadhar`;

const parseVoterId = `${APP_BASEURL}${serviceApp}parseVoter`;

const parsePassport = `${APP_BASEURL}${serviceApp}parsePassport`;

const parseDLValues = `${APP_BASEURL}${serviceApp}parseDL`;

const businessRegistration = `${APP_BASEURL}${serviceApp}strapiType/buiness-registereds`;

const educationStatus = `${APP_BASEURL}${serviceApp}strapiType/education-statuses`;

const getStateCity = `${APP_BASEURL}${serviceApp}pincode`;

const MainAPplicantverifyPandCard = `${APP_BASEURL}${serviceApp}verify-pan`;

const mainApplicantHighMark = `${APP_BASEURL}${serviceApp}highmark`;

//a8 dedupe check
const a8DedupeCheck = `${APP_BASEURL}${serviceApp}checkDuplicateInstance`;
const kinaraDedupeCheck = `${APP_BASEURL}${serviceApp}kinaraDedupeCheck`;

//incomeVerification
const gstBasedLogin = `${APP_BASEURL}${serviceApp}gst-login-based`;
const otpBasedLogin = `${APP_BASEURL}${serviceApp}gst-verify-otp`;
const gstPdfBasedLogin = `${APP_BASEURL}${serviceApp}parseGst`;
const employeeLogin = `${APP_BASEURL}${serviceApp}employeeLogin`
export const serviceDown = false;
export const serviceDownMsg = 'The system will be down due to maintenance activity from Friday, October 11,2024 | 12:00 AM IST to Monday, October  14,2024 | 8:00 AM IST'


const bureauCustomer = `${APP_BASEURL}${serviceApp}bureau-customer-screening`;
const bureauBusiness = `${APP_BASEURL}${serviceApp}bureau-business-screening`;
//exing customer dedupe check values
const exinstingDedupe = `${APP_BASEURL}${serviceApp}dedupeCheck`,
  exitingCustomerEligibilityCheck = `${APP_BASEURL}${serviceApp}check-eligibility-existing-customer`,
  detailedDedupeCheck = `${APP_BASEURL}${serviceApp}detailed-dedupcheck-details`,
  forCloserApi = `${APP_BASEURL}${serviceApp}get-loan-force-details`,
  //cibil score checking
  cibilScoreChecking = `${APP_BASEURL}${serviceApp}commercial-credit-score`,
  pushDataDW = `${APP_BASEURL}${serviceApp}pushDatatoDW`;

// updataMultiple procesVariables

//
// const  mutipleProcessVarUpdate = `${APP_BASEURL}engine-rest/process-instance/`;

// const getIpAndAddress = "https://geolocation-db.com/json/7733a990-ebd4-11ea-b9a6-2955706ddbf3"

const multiProcessVarApi = (instanceId) => {
  return `${APP_BASEURL}engine-rest/process-instance/${instanceId}/variables`;
};

export const eligibityCheckUrlType = {
  eligibleBusinessName: "eligibleBusinessName",
  eligibleEmailType: "eligibleEmailType",
  eligibleEmailAddress: "eligibleEmailAddress",
  eligiblePicode: "eligiblePicode",
  eligibleCurrentTask: "eligibleCurrentTask",
  ApplicationSource: "ApplicationSource",
  eligiblecurrentState: "eligiblecurrentState",
  eligibilityBusinessType: "elibilityBusinessType",
  eligibilitySubsector: "elibilitySubsector",
  eligibilityMainSector: "elibilityMainSector",
  eligibilityVintage: "elibilityVintage",
  eligibileLoanAmount: "elibileLoanAmount",
  eligibilityLoanPurpose: "eligibilityLoanPurpose",
  eligibilityCheckCustomerEligible: "customerEligible",
  eligiblityCheckLoanTerm: "eligiblityCheckLoanTerm",
  eligibilityCheckAnnualTurnOver: "annualTurnOver",
  eligibilityApplicationId: "application_Id",
  eligibilityEmpVerifyFormatedData: "eligibilityEmpVerifyFormatedData",
  eligibilityCheckEMp_Veryfy_resp: "emp_verify_resp",
  eligibilityCheckAssignTaskToFeildAgend: "startedBy",
  eligibilityCheckEmpHubReq: "employeeHub",
  eligibilityCheckEmpSpoke: "employeeSpoke",
  eligilibityAgentHubId: "eligilibityHubId",
  eligibilityAgentHubName: "eligibilityHubName",
  eligibilityAgentSpokeName: "eligibilitySpokeName",
  agentBranchInfo: "agentBranchInfo",
  loanType: "loanType",
  A8_Dedupe_Verified: "A8_Dedupe_Verified",
  customerType: "customerType",
  customerFlowType: "customerFlowType",
  customerMobileNoType: "customerMobileNoType",
  campaign: "campaign",
  eligibility_Status: "eligibility_Status",
  agent_spoke_Id: "agent_spoke_Id",
  Applicant_OtherBusRegProof: "Applicant_OtherBusRegProof",
};

// function eligibilityCheckContructUrl(id, type) {
//   switch (type) {
//     case eligibityCheckUrlType.eligibleBusinessName:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/eligibile_BusinessName`;
//     case eligibityCheckUrlType.eligibleEmailAddress:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/emailAddress`;
//     case eligibityCheckUrlType.eligibleEmailType:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/emailType`;
//     case eligibityCheckUrlType.eligiblePicode:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/pincode`;
//     case eligibityCheckUrlType.ApplicationSource:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/applicationSource`;
//     case eligibityCheckUrlType.eligibleCurrentTask:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/currentTask`;
//     case eligibityCheckUrlType.eligiblecurrentState:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/currentStage`;
//     case eligibityCheckUrlType.eligibilityBusinessType:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/businessType`;
//     case eligibityCheckUrlType.eligibilitySubsector:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/subsector`;
//     case eligibityCheckUrlType.eligibilityMainSector:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/sector`;
//     case eligibityCheckUrlType.eligibilityVintage:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/vintage`;
//     case eligibityCheckUrlType.eligibileLoanAmount:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/loanAmount`;
//     case eligibityCheckUrlType.eligibilityLoanPurpose:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/loanPurpose`;
//     case eligibityCheckUrlType.eligibilityCheckCustomerEligible:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/customerEligible`;
//     case eligibityCheckUrlType.eligiblityCheckLoanTerm:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/loanTerm`;
//     case eligibityCheckUrlType.eligibilityCheckAnnualTurnOver:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/annualTurnOver`;
//     case eligibityCheckUrlType.eligibilityApplicationId:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/application_Id`;
//     case eligibityCheckUrlType.eligibilityCheckEMp_Veryfy_resp:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/emp_verify_resp`;
//     case eligibityCheckUrlType.eligibilityCheckAssignTaskToFeildAgend:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/startedBy`;
//     case eligibityCheckUrlType.eligibilityCheckEmpSpoke:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/employeeSpoke`;
//     case eligibityCheckUrlType.eligibilityCheckEmpHubReq:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/employeeHub`;
//     case eligibityCheckUrlType.eligilibityAgentHubId:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/agent_hub_Id`;
//     case eligibityCheckUrlType.agent_spoke_Id:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/agent_spoke_Id`;
//     case eligibityCheckUrlType.eligibilityAgentHubName:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/agent_hub_Name`;
//     case eligibityCheckUrlType.eligibilityAgentSpokeName:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/agent_spoke_Name`;
//     case eligibityCheckUrlType.agentBranchInfo:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/agentBranchInfo`;
//     case eligibityCheckUrlType.loanType:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/loanType`;
//     case eligibityCheckUrlType.customerType:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/customerType`;
//     case eligibityCheckUrlType.A8_Dedupe_Verified:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/A8_Dedupe_Verified`;
//     case eligibityCheckUrlType.customerFlowType:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/customerFlowType`;
//     case eligibityCheckUrlType.Applicant_OtherBusRegProof:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/Applicant_OtherBusRegProof`;
//     case eligibityCheckUrlType.customerMobileNoType:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/customerMobileNoType`;
//     case eligibityCheckUrlType.campaign:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/campaign`;
//     // case eligibityCheckUrlType.eligibilityEmpVerifyFormatedData:
//     //   return `${APP_BASEURL}${serviceApp}employeeLogin`;
//     case eligibityCheckUrlType.eligibility_Status:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/eligibility_Status`;
//     default:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/agent_spoke_Name`;
//   }
// }

//eligible task completeeligibilityCheckEmpSpoke

let eligibilityCheckTaskComplete = {
  taskcomplete: "eligibilityTaskCompleted",
};

export const eligibilityCheckTaskCompleteUrl = (id, type) => {
  switch (type) {
    case eligibilityCheckTaskComplete.taskcomplete:
      return `${APP_BASEURL}engine-rest/task/${id}/submit-form`;
    default:
      return `${APP_BASEURL}engine-rest/task/${id}/submit-form`;
  }
};

export const getAllValuesForParticularInstance = (id) => {
  return `${APP_BASEURL}engine-rest/process-instance/${id}/variables?deserializeValues=false`;
};
export const getCompleteFileVar = (id) => `${APP_BASEURL}engine-rest/history/variable-instance?processInstanceId=${id}&deserializeValues=false`;
export const messageEvent = `${APP_BASEURL}engine-rest/message`

//main app put request

// export const urlTypes = {
//   currentStage: "currentStage",
//   businessRegistrationPut: "businessRegistrationPut",
//   coApplicantCount: "coApplicantCount",
//   educationStatus: "educationStatus",
//   maritalStatus: "maritalStatus",
//   Applicant_aadhaarAvailable: "Applicant_aadhaarAvailable",
//   panCardVar: "panCardVar",
//   panCardNumber: "panCardNumber",
//   applicantFathersName: "applicantFathersName",
//   mainApplicantPanCardVar_docParseResp: "panCardVar_docParseResp",
//   mainApplicantDateOfBirth: "mainApplicantDateOfBith",
//   mainApplicantGender: "mainApplicantGender",
//   mainApplicant_AddrDocsProof: "mainApplicantApplicant_AddrDocsProof",
//   mainApplicantAuditLogs: "mainApplicantAuditLogs",
//   mainApplicantBusinessOwnerName: "businessOwnerName",
//   mainApplicantAddressType: "addressType",
//   showApplicantCart: "showApplicantCart",
//   bankStatement: "BankStatementIdVar",
//   applicantPanVerification: "applicantPanVerifyCation",
//   applicantCrifGenerated: "applicantCrifGenerated",
//   applicantHighMarkPut: "applicantHighMarkPut",
//   applicantSherlockReport: "applicantSherlockReport",
//   applicantSherlockGenerated: "applicantSherlockGenerated",
//   deSerializedValues: "deSerializedValues",
// };

// const constructURL = (id, type) => {
//   switch (type) {
//     case urlTypes.currentStage:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/currentStage`;
//     case urlTypes.businessRegistrationPut:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/businessRegistered`;
//     case urlTypes.coApplicantCount:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/Co_Applicant_Count`;
//     case urlTypes.educationStatus:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/educationStatus`;
//     case urlTypes.maritalStatus:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/ApplicantMarriedStatus`;
//     case urlTypes.Applicant_aadhaarAvailable:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/Applicant_aadhaarAvailable`;
//     case urlTypes.panCardVar:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/panCardVar`;
//     case urlTypes.panCardNumber:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/panCardNumber`;
//     case urlTypes.applicantFathersName:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/Applicant_fatherName`;
//     // case urlTypes.mainApplicantPanCardVar_docParseResp:
//     //     return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/panCardVar_docParseResp`;
//     case urlTypes.mainApplicantDateOfBirth:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/dateOfBirth`;
//     case urlTypes.mainApplicantGender:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/gender`;
//     case urlTypes.mainApplicant_AddrDocsProof:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/Applicant_AddrDocsProof`;
//     case urlTypes.mainApplicantAuditLogs:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/auditLogs`;
//     case urlTypes.mainApplicantBusinessOwnerName:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/businessOwnerName`;
//     case urlTypes.mainApplicantAddressType:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/addressType`;
//     case urlTypes.showApplicantCart:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/showCoApplicantCard`;
//     case urlTypes.bankStatement:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/Bank_Statement_3_monthssecondIdVar`;
//     case urlTypes.applicantPanVerification:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/applicant_PANVerified_Resp`;
//     case urlTypes.applicantCrifGenerated:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/Applicant_crifGenerated`;
//     case urlTypes.applicantHighMarkPut:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/applicantHighmark`;
//     case urlTypes.applicantSherlockReport:
//       return `${APP_BASEURL}${serviceApp}sherlock-report`;
//     case urlTypes.applicantSherlockGenerated:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/Applicant_sherlockGenerated`;
//     case urlTypes.deSerializedValues:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables?deserializeValues=false`;
//     default:
//       return `${APP_BASEURL}engine-rest/process-instance/${id}/variables/currentStage`;
//   }
// };

//address process var update

const addressProcessVarUpdate = (instanceId, addressType) => {
  if (instanceId && addressType) {
    return `${APP_BASEURL}engine-rest/process-instance/${instanceId}/variables/${addressType}`;
  }
};

// const googleApiKey = 'AIzaSyBaaFA__WjAQWMD8mG2np9-hEvUW4HU7Ew';

// processVar and other api call
const coApplicantProcessVarUpdateApi = (instanceId, procesVarName) => {
  if (instanceId && procesVarName) {
    return `${APP_BASEURL}engine-rest/process-instance/${instanceId}/variables/${procesVarName}`;
  }
};

//sherlock  html 
const sherlockHtml = `${APP_BASEURL}${serviceApp}sherlock-html-report`

//gst api requests

const gstParserApiRequest = `${APP_BASEURL}${serviceApp}gst-cert`;

//name similarity api
const nameSimilarityAPi = `${APP_BASEURL}${serviceApp}name-similarity`;

//gst verify
const gstVerifyApi = `${APP_BASEURL}${serviceApp}verify-gst`;

//screening customer

const screeningCustomer = `${APP_BASEURL}${serviceApp}screen-customer`;

//pan and aadhar verify

const passportVerify = `${APP_BASEURL}${serviceApp}verify-passport`;

const dlVeriry = `${APP_BASEURL}${serviceApp}verify-driving-licence`;

const voterIdApi = `${APP_BASEURL}${serviceApp}verify-voter`;

//Email-authentication

const emailAuthentication = `${APP_BASEURL}${serviceApp}email-authentication`;

//FieldRiskOfficerAssignee
const FieldRiskOfficerAssignee = `${APP_BASEURL}${serviceApp}distinct`;

//liveliness send link to co app for image
const liveliness = `${APP_BASEURL}engine-rest/scanner-shortlink/send`;

//assign to field agend based on pincode values
const assingToFieldAgentPincodeBaced = `${APP_BASEURL}${serviceApp}reAssign`;
const reAssignToBranchHead = `${APP_BASEURL}${serviceApp}reAssignToBranchHead`;


const applicationIdGenerate = `${APP_BASEURL}${serviceApp}generateApplication_Id`;

const formSixtyTemplate = `${APP_BASEURL}${serviceApp}consent-Form60`;
const addressDocTemplate = `${APP_BASEURL}${serviceApp}consent-addrDelcaration`;
const validateUdyam = `${APP_BASEURL}${serviceApp}validateUdyamInfo`;
const perdixStransaction = `${APP_BASEURL}${serviceApp}perdixTransactions`;
const finBitNew = `${APP_BASEURL}${serviceApp}finBitNew`;
const cartApi = `${APP_BASEURL}${serviceApp}cartAPI`;
const newPhoneNumberDedupe = `${APP_BASEURL}${serviceApp}dedupe-kyc-phoneNumber`;
const indivitualApi = `${APP_BASEURL}${serviceApp}dedupe-kyc-individual`;
const businessDedupe = `${APP_BASEURL}${serviceApp}dedupe-kyc-business`;
const urnDetails = `${APP_BASEURL}${serviceApp}urns-dedupedetails`;
const ovdDeclarationUrl = `${APP_BASEURL}${serviceApp}consent-ovdAddrDelcaration`;
const eligibileSucMsg = `${APP_BASEURL}${serviceApp}sendSMS`;
const sherlockApi = `${APP_BASEURL}${serviceApp}sherlock-report`;
const screenReview = `${APP_BASEURL}${serviceApp}business-screen-review`;

export const submitFormShortUrl = (id) => `${APP_BASEURL}engine-rest/task/${id}/submit-form`;
const highmarkBasic = `${APP_BASEURL}${serviceApp}highmarkBasic`;

const onlineLeadsEligibility = `${APP_BASEURL}${serviceApp}onlineLeadsEligibility`;
const transferFiletoContactCenter = `${APP_BASEURL}${serviceApp}transferFiletoContactCenter`;
const propertyEligiblity = `${APP_BASEURL}${serviceApp}property-eligibility`;
const playStoreUser = `${APP_BASEURL}${serviceApp}verifyTestUserOtp`;
const getCurrentStatus = `${APP_BASEURL}engine-rest/history/process-instance`;
const smsTomobile_msmeLink = `${APP_BASEURL}${serviceApp}smsTomobile-msmeLink`;
const finalAcceptanceApi = `${APP_BASEURL}${serviceApp}final-acceptance`
const ifscApi = `${APP_BASEURL}${serviceApp}ifsc`
const digitalLoanApplicationForm = `${APP_BASEURL}${serviceApp}consent-loanApplicationForm`
const businessStructure = `${APP_BASEURL}${serviceApp}/strapiType/business-structures`;
const leadFirsthit = `${APP_BASEURL}${serviceApp}lead-v3-firsthit`;
const leadEligibility = `${APP_BASEURL}${serviceApp}lead-eligibility`;
const preScreeningEligibility = `${APP_BASEURL}${serviceApp}lead-prescreening`;
const livenessdetection = `${APP_BASEURL}${serviceApp}liveness-detection`;
// const getStrapiData = `${APP_BASEURL}${serviceApp}strapiType/language-strings`;
// const motdDocument = `${APP_BASEURL}/consent-property-motd-report`
//getCurrentTask

const getCurrentTask = (processInstanceId) => {
  return `${APP_BASEURL}engine-rest/history/task?processInstanceId=${processInstanceId}&unfinished=true`;
}


export function verloopChatBotConfig() {
  return {
    url: isStaging ? 'https://kinarastaging.verloop.io/livechat' : 'https://kinaracapital.verloop.io/livechat',
    id: isStaging ? 'F3pkGznvwyTssfYrf' : '3Qx4Yx9syK46ZWimu'

  }
}



const mdmEndpoints = {
  getBusinessType: 'getBusinessType',
  getSubSector: 'getSubSector',
  getSector: 'getSector',
  independent: 'kinara-mdm-indepedentMaster'

}



export {
  getCurrentTask, finalAcceptanceApi, serviceApp,
  FieldRiskOfficerAssignee, ifscApi, mdmEndpoints,
  emailAuthentication,
  getOtp,
  verifyOtp,
  getBusinessId,
  startInstance,
  startTaskUrl,
  businessTypes,
  bankNames,

  eligibilityCheck,
  storeDataPutRequest,
  getSpoke,
  parsePanCard,
  uploader,
  parseAdharcard,
  businessRegistration,
  educationStatus,
  getStateCity,
  parseVoterId,
  parsePassport,
  parseDLValues,
  checkActivityCount,
  eligibilityCheckTaskComplete,
  // getIpAndAddress,
  addressProcessVarUpdate,
  // constructURL,
  // eligibilityCheckContructUrl,
  MainAPplicantverifyPandCard,
  mainApplicantHighMark,
  a8DedupeCheck,
  kinaraDedupeCheck,
  coApplicantProcessVarUpdateApi,
  gstParserApiRequest,
  nameSimilarityAPi,
  gstVerifyApi,
  screeningCustomer,
  gstBasedLogin,
  otpBasedLogin,
  gstPdfBasedLogin,
  passportVerify,
  dlVeriry,
  voterIdApi,
  exinstingDedupe,
  exitingCustomerEligibilityCheck,
  forCloserApi,
  detailedDedupeCheck,
  multiProcessVarApi, digitalLoan, adjustSDKToken, adjustEventId, adjustEventName, businessStructure,
  cibilScoreChecking, digitalLoanApplicationForm, reAssignToBranchHead, preScreeningEligibility,
  sherlockHtml, liveliness, assingToFieldAgentPincodeBaced, applicationIdGenerate,
  formSixtyTemplate, validateUdyam, perdixStransaction, finBitNew, cartApi, addressDocTemplate,
  newPhoneNumberDedupe, indivitualApi, urnDetails, businessDedupe, ovdDeclarationUrl, eligibileSucMsg, sherlockApi, screenReview, highmarkBasic,
  onlineLeadsEligibility, transferFiletoContactCenter, propertyEligiblity, playStoreUser, getCurrentStatus, pushDataDW, smsTomobile_msmeLink, leadFirsthit, leadEligibility,
  bureauCustomer, bureauBusiness, livenessdetection,employeeLogin
};
