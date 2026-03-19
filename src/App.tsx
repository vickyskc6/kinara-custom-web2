import React, { useEffect, lazy, Suspense } from "react";

import "./App.less";
import {

  adjustEventLogAction,
  loginRegisterDetails,
  mobileNumberGet,
  startInstanceId,
} from "./store/actions/loginRegister";
import { Redirect, Route, Switch } from "react-router-dom";
import PrivateRoute from "./ProtectedRoute/ProtectedRoute";
import setAuthTokeHeaders, { setAuthTokeHeadersAndExecutionID, setCustomHeader } from "./baseUrl/setHeader";
import ContackUs from "./component/ContackUs/ContackUs";
import loanApprovalWraper from "./component/LoanApproval/LoanApprovalIndex.jsx";
import ChangeLoanAmount from "./component/LoanApproval/ChangeLoanAmount.jsx";
import { message } from "antd";
import { useHistory } from "react-router-dom";
import { connect, useDispatch, useSelector } from "react-redux";
// import ContactUseEligibleScreen from "./component/ElegibilityCheck/EligibilityCompleteFailure/EligibilityStatus/contactUseEligibleScreen";
import ApplicationInProgress from "./component/ElegibilityCheck/EligibilityCompleteFailure/ApplicationInProgress";
import { kinaraQueryString, selectQuerryStringLanguage } from "./store/actions/loginRegister";
import IncomeVerificationWelcome from "./component/IncomeVerification/IncomeVerificationWelcome.jsx";
import GstVerificationIndex from "./component/IncomeVerification/GstVerificationIndex.jsx";
import GstLoginIndex from "./component/IncomeVerification/GstLoginIndex.jsx";
import GstLoginForm from "./component/IncomeVerification/GstLoginForm.jsx";
import OtpLoginForm from "./component/IncomeVerification/OtpLoginForm.jsx";
import UploadGstReturns from "./component/IncomeVerification/UploadGstReturns";
// import IndexBankDetails from "./component/IncomeVerification/BankDetails/IndexBankDetails";
import IndexMachineDetails from "./component/IncomeVerification/MachineDetails/IndexMachineDetails";
import NumberOfMachinesIndex from "./component/IncomeVerification/MachineDetails/NumberOfMachinesIndex";
import IndexPropertyDetails from "./component/IncomeVerification/PropertyDetails/IndexPropertyDetails";
import IndexEmployeeCount from "./component/IncomeVerification/EmployeeCount/IndexEmployeeCount";
// import IndexBankAccount from "./component/IncomeVerification/BankDetails/Common/IndexBankAccount";
// import BankDetailsUpload from "./component/IncomeVerification/BankDetails/Common/BankDetailsUpload";
// import BankDetailsConclude from "./component/IncomeVerification/BankDetails/Common/BankDetailsConclude";
import BusinessDetailIndex from "./component/BusinessDetails/BusinessDetailsIndex/BusinessDetailIndex";
import MachineNotHypothecated from "./component/IncomeVerification/MachineDetails/MachineNotHypothecated";
import IncomeConclusion from "./component/IncomeVerification/EmployeeCount/IncomeConclusion";
import FieldOfficer from "./component/LoanApproval/FieldOfficerContact";
import MainCoEmail from "./component/LoanApproval/MainAndCoEmail";
import IndexNominee from "./component/LoanApproval/Nominee/IndexNominee";
import NomineeDetails from "./component/LoanApproval/Nominee/NomineeDetails";
import NomineeAddress from "./component/LoanApproval/Nominee/NomineeAddress";
import NomineeAdhaar from "./component/LoanApproval/Nominee/NomineeAdhaar";
import GoodBusinessPractice from "./component/LoanApproval/GoodBusiness/GoodBusinessPractice";
import IndexSanction from "./component/LoanApproval/SanctionDetails/indexSanction";
import ApplicationComplete from "./component/LoanApproval/SanctionDetails/ApplicationComplete";
// import BankNameDetails from "./component/IncomeVerification/BankDetails/Common/BankName";
// import BankIndepthDetails from "./component/IncomeVerification/BankDetails/Common/BankIndepthDetails";
import RegisterAadhaar from "./component/LoanApproval/Nominee/RegisterAadhaar";
import KycVerificationPending from "./component/LoanApproval/Nominee/KycVerificationPending";
import EndingDocumentUploadSection from "./component/IncomeVerification/EmployeeCount/EndingPage";
// import { chatBotThemeLoadHandler, chatBotUrlUpdateList } from "./chatBot";
import lowerLoanSpinner from "./component/LoanApproval/lowerLoanSpinner";
import LoanApprovalFinalCard from "./component/LoanApproval/loanApprovalFinalCard/loanApprovalFinalCard";
import NoTaskScreen from './component/LoanApproval/NoTaskScreen.jsx';
import TryAgain from './component/LoanApproval/GoodBusiness/TryAgain.jsx';
import UserWebCam from './component/Helper/UserWebCam/userWebCam.jsx';
import { addMobileCssStyles, adjustConfig, chatscriptLoad, invokeChatBotProgramtically, adjustEventLogging } from "./chatBot";
import TenureIndex from './component/LoanApproval/TenureChange/TenureIndex.jsx'
import TenureList from './component/LoanApproval/TenureChange/TenureList.jsx'
import TenureCard from './component/LoanApproval/TenureChange/TenureCard.jsx'
import TenureEnd from './component/LoanApproval/TenureChange/TenureEnd.jsx'
import ExistingCustMsg from "./component/ContackUs/existingCustMsg";
import FormSixty from "./component/LoanApproval/formSixty/FormSixty";
import PerdixStatus from "./component/ContackUs/perdixStatus";
import { isMobileDevice } from "./component/ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import AddressProofDeclation from "./component/LoanApproval/formSixty/addressProofDeclation";
import OvdAddressProofDeclation from "./component/LoanApproval/formSixty/ovdAddressDeclaration";
import PropertyDocumentIndex from "./component/propertyDocument/propertyDocumentIndex";
import ComboLoan from "./component/LoanApproval/ComboLoan";
import { localStorageAuth, setGlobalAuth } from "./Context/CoAppContext";
import StockDetails from "./component/stockDetails/StockDetails";
import MachineStockDetails from "./component/stockDetails/MachineAndStock";
import IndexAssetPurchase from "./component/IncomeVerification/assetPurchase/IndexAssetPurchase";
import BankDetails from "./component/IncomeVerification/BankDetails/bankDetails/BankDetails";
import InsurerDetailsForm from "./component/IncomeVerification/Insure/insurerDetails";
import { serviceDown } from "./constant/Api";
const Acknowledgement = lazy(() => import("./component/Login-Reg/Acknowledgement/Acknowledgement"));
const Language = lazy(() => import("./component/Login-Reg/selectLanguage/Language"));
const MobileNumber = lazy(() => import("./component/Login-Reg/MobilNumber/MobileNumber"));
const Otp = lazy(() => import("./component/Login-Reg/Otp/Otp"));
const EligibilityCheck = lazy(() => import("./component/ElegibilityCheck/EligibilityCheckIndex"))
const MainApplicantIndex = lazy(() => import("./component/MainApplicant/MainApplicantIndex"))
const CoApplicantIndex = lazy(() => import("./component/coApplicant/coApplicantWraper/CoApplicantIndex"));

interface Props {
  isExistingUser: any;
  kinaraQueryString: any;
  selectLang: any;
  change: any;
  loanApprovalMobileNumberUpdate: any;
  globalThis: any;
}

function App(props: Props) {
  let { isExistingUser, kinaraQueryString, selectLang, loanApprovalMobileNumberUpdate } = props;

  const logInRegisterState = useSelector((state: any) => state.loginReg);
  // const eligibilityContainer = useSelector((state: any) => state.eligibilityContainer);
  const dispatch = useDispatch()
  let history = useHistory();
  // const eligibilityContainer = useSelector((state: any) => state.eligibilityContainer);
  try {

    if (localStorageAuth() && logInRegisterState.instanceID) {
      const token = localStorageAuth();
      setGlobalAuth(token);
      setAuthTokeHeaders(token);
      const { logInRegDetails: { source: getAppSource }, globalCurrentStage } = logInRegisterState;
      const source = getAppSource && history.location.pathname === "/" ? getAppSource : !getAppSource ? "Customer Web App" : getAppSource;
      setAuthTokeHeadersAndExecutionID(token, logInRegisterState.instanceID, source.toLowerCase().includes('mobile') ? "Customer Mobile App" : "Customer Web App", globalCurrentStage);
      if (logInRegisterState?.data && logInRegisterState.data.hasOwnProperty('assignee') && logInRegisterState.data.hasOwnProperty('id')) {
        const { assignee, id } = logInRegisterState?.data;
        setCustomHeader([{ key: 'assignee', value: assignee }, { key: 'taskid', value: id }])
      }


    }
  } catch (error) {
    console.log(error);

  }


  //show offline msg
  if (!navigator.onLine) {
    message.warning("Please check your internet connection");
  }

  //if user unexpectedly click close window to prevent
  // const  preventWindowClose = (e: any) => {
  //   console.log(e,)
  //   e.preventDefault();
  //   e.returnValue = "Are you sure you want to exit?";

  // }

  //set current path in redux store

  let globalObject: any = globalThis
  const isAdjustSDKInitiate = globalObject.AdjustConfig && globalObject.AdjustBridge;

  useEffect(() => {

    //chat bot close 
    if (history.location.pathname !== '/customer-care') invokeChatBotProgramtically(500);
    //adjust SDK config function
    if (isAdjustSDKInitiate) {
      (async function () {
        const config = await adjustConfig();
        dispatch(adjustEventLogAction({ configureAdjust: config.message }))
        if (config.status) await adjustEventLogging({ eventName: 'app_launch', eventType: 'App launch', dispatch })

      })();
    } else dispatch(adjustEventLogAction({ AdjustSDKInitiate: 'AdjustConfig and AdjustBridge not available in global object(window)' }))

    campaignUpdatedVal();


    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdjustSDKInitiate]);


  function campaignUpdatedVal() {
    if (history.location.pathname === "/") {
      let queryStringOb: any = {};
      let searchParam = history.location.search || window.location.search;
      if (searchParam) {
        let params = new URLSearchParams(searchParam);
        params.forEach((value: any, key: any) => (queryStringOb[key] = value));
        if ('source' in queryStringOb) dispatch(loginRegisterDetails({ 'source': queryStringOb['source'] }))

        let campaign = JSON.stringify(queryStringOb);
        let getCurrentLang =
          queryStringOb.language || queryStringOb.Language ? queryStringOb.language : "English";
        let changeCapitalize = getCurrentLang.charAt(0).toUpperCase() + getCurrentLang.slice(1);
        selectLang({
          value: changeCapitalize,
          type: "String",
          valueInfo: { currentLanguage: changeCapitalize },
        });
        kinaraQueryString(campaign);
        if (isAdjustSDKInitiate) adjustEventLogging({ eventName: 'campaign_info', eventType: 'Campaign Info', data: campaign, dispatch })
      } else if (!searchParam) {
        kinaraQueryString(JSON.stringify(queryStringOb));
        if (isAdjustSDKInitiate) adjustEventLogging({ eventName: 'campaign_info', eventType: 'Campaign Info', data: JSON.stringify(queryStringOb), dispatch })
      }
    }
  }

  useEffect(() => {

    chatscriptLoad();
    const mobileDevice = isMobileDevice();
    addMobileCssStyles(mobileDevice)
    if (!mobileDevice) navigator.geolocation.watchPosition(() => { }, () => message.info("Unable to get location. Please enable location access in your browser settings"))
    console.log('%c STOP! ', 'font-size: 30px;color: red;font-weight:800;font-size:30px');
    console.log('%c This is a browser feature intended for developers. Do not enter or paste code which you don\'t understand. It may allow attackers to steal your information or impersonate you.See https://en.wikipedia.org/wiki/Self-XSS for more details', 'font-size:20px')
  }, [])
  //is existing customer check
  useEffect(() => {
    isExistingCustomerRedirectLastAccPage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isExistingUser?.webLast_accessed_screen &&
    isExistingUser?.webLast_accessed_screen !== window.location.pathname,
  ]);

  async function isExistingCustomerRedirectLastAccPage() {
    authTokenValidation()
    if (isExistingUser?.instanceID && isExistingUser?.webLast_accessed_screen) {
      // history.push(isExistingUser.webLast_accessed_screen);
    }
    else {

      const params = new URLSearchParams(history.location.search);
      if (params.get("proccessInstanceId") !== undefined && params.get("proccessInstanceId") !== null) {
        loanApprovalMobileNumberUpdate({ value: params.get("mobileNumber"), type: "number", valueInfo: {} })
      } else {

        const availField = ["/application-processing", '/assingedToFieldAgent']
        let tokenIsThere = localStorageAuth();

        if (tokenIsThere && availField.includes(isExistingUser?.webLast_accessed_screen)) history.push(isExistingUser?.webLast_accessed_screen);
        else if (!tokenIsThere) history.push("/");
      }


    }
  }


  useEffect(() => {

    if (isExistingUser.authExpireDate) authTokenValidation()
    if (!localStorageAuth() && isExistingUser.authExpireDate) history.push('/mobileNumber')


    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isExistingUser.authExpireDate])

  function authTokenValidation() {
    let expiredDate = new Date(isExistingUser.authExpireDate);
    let dateObject = new Date()

    if (expiredDate <= dateObject) {
      history.replace('/mobileNumber');
      localStorage.removeItem('token');
      return false;
    }
  }

  message.config({
    //   top: 100,
    //   duration: 2,
    maxCount: 1,
    //   // rtl: true,
    //   prefixCls: 'my-message',
  });






  function basicRoutingDetails() {
    return (
      <>
        <PrivateRoute exact path='/addressDeclaration' component={AddressProofDeclation} />
        <PrivateRoute exact path="/webcam" component={UserWebCam} />
        <Suspense fallback={<div>loading ...</div>}>
          <Route exact path={["/enter-otp", '/coApplicants/otpVerify']} component={Otp} />
          <PrivateRoute exact path="/enter-mainAppOvd-otp" component={Otp} />
          <PrivateRoute exact path="/coApp-otp-verify" component={Otp} />
          <PrivateRoute exact path="/coApp-otp-verify-addressDec" component={Otp} />
          <PrivateRoute exact path="/digitalForm/otp-verify" component={Otp} />
        </Suspense>
        <Suspense fallback={<div>Loading ....</div>}>
          <PrivateRoute exact path='/applicationRejected' apiFailed={"Rejected"} component={ApplicationInProgress} />
        </Suspense>
        <Suspense fallback={<div>loading ...</div>}>
          <PrivateRoute exact path="/ExistingAcknowledgement" component={Acknowledgement} />
        </Suspense>
        <Suspense fallback={<div>loading ...</div>}>
          <PrivateRoute exact path="/acknowledgement" component={Acknowledgement} />
        </Suspense>
        <Suspense fallback={<div>loading ...</div>}>

          <PrivateRoute path="/eligibilityCheck" component={EligibilityCheck} change={props.change} />
        </Suspense>
        <Suspense fallback={<div>loading ...</div>}>

          <PrivateRoute path={"/mainApplicant"} component={MainApplicantIndex} />
        </Suspense>
        <Suspense fallback={<div>loading ...</div>}>
          <PrivateRoute path={"/coApplicant"} component={CoApplicantIndex} />
        </Suspense>
        <Suspense fallback={<div>loading ...</div>}>
          <PrivateRoute path={"/insurerDetails"} component={InsurerDetailsForm} />
        </Suspense>
        <PrivateRoute path="/propertyDocument" component={PropertyDocumentIndex} />
        <PrivateRoute path={"/businessDetails"} component={BusinessDetailIndex} />
        <PrivateRoute path={'/currentStagePerdix'} component={ApplicationInProgress} />
        <PrivateRoute path={'/existingCustomerEligibleFail'} component={ApplicationInProgress} />
        <PrivateRoute path={'/b18FailuresCase'} component={ApplicationInProgress} />
        <PrivateRoute path={'/businessScreeningFails'} component={ApplicationInProgress} />
        <PrivateRoute path={'/assingedToFieldAgent'} component={ApplicationInProgress} />
        <PrivateRoute path={'/existingCustomerMsg'} component={ExistingCustMsg} />
        <PrivateRoute path={"/formsixty"} component={FormSixty} />
        <PrivateRoute exact path="/perdixStatus" component={PerdixStatus} />

        <PrivateRoute path={"/finalLoanApproval"} component={LoanApprovalFinalCard} />
        <PrivateRoute exact path="/customer-care" component={ContackUs} />
        <PrivateRoute exact path="/application-processing" component={ApplicationInProgress} />
        <PrivateRoute exact path="/contactUs-kinaraExistingCustomer" component={ApplicationInProgress} />
        <PrivateRoute exact path="/noTask" component={NoTaskScreen} />
        <PrivateRoute path="/approvedLoanDetails" component={Otp} />
        <PrivateRoute path={["/approvedLoanCard", '/kinaraFundInsurance', '/loanSanctionDetails']} component={loanApprovalWraper} />
        <PrivateRoute path="/changeTenure" component={TenureIndex} />
        <PrivateRoute path="/listTenureAvailable" component={TenureList} />
        <PrivateRoute path="/tenureCard" component={TenureCard} />
        <PrivateRoute path="/tenureEnd" component={TenureEnd} />
        <PrivateRoute path="/changeLoanAmount" component={ChangeLoanAmount} />
        <PrivateRoute path="/lowLoanChange" component={lowerLoanSpinner} />
        <PrivateRoute path="/fieldOfficerContact" component={FieldOfficer} />
        <PrivateRoute path="/mainCoEmail" component={MainCoEmail} />
        <PrivateRoute path="/nomineeDetails" component={IndexNominee} />
        <PrivateRoute path="/nomineeFillDetails" component={NomineeDetails} />
        <PrivateRoute path="/nomineeAddress" component={NomineeAddress} />
        <PrivateRoute path="/nomineeAdhaar" component={NomineeAdhaar} />
        <PrivateRoute path="/mainAppOvdDeclaration" exact component={OvdAddressProofDeclation} />
        <PrivateRoute path="/coApplicantOvdDeclaration" exact component={OvdAddressProofDeclation} />
        <PrivateRoute path="/nomineeAdhaarNumber" component={NomineeAdhaar} />
        <PrivateRoute path="/registerAadhaar" component={RegisterAadhaar} />
        <PrivateRoute path="/kycPending" component={KycVerificationPending} />
        <PrivateRoute path={["/goodBusiness", '/assetValidationOnGoing']} component={GoodBusinessPractice} />
        <PrivateRoute path="/TryAgain" component={TryAgain} />
        <PrivateRoute path="/indexLoanSanction" component={IndexSanction} />
        <PrivateRoute path="/indexLoanSanctionDetails" component={IndexSanction} />
        <PrivateRoute path="/indexLoanSanctionDetailsSummary" component={IndexSanction} />
        <PrivateRoute path="/indexLoanAccept" component={IndexSanction} />
        <PrivateRoute path="/indexLoanDispurse" component={IndexSanction} />
        <PrivateRoute path="/applicationStatusComplete" component={IndexSanction} />
        <PrivateRoute path="/applicationStatusStep" component={IndexSanction} />
        <PrivateRoute path="/applicationComplete" component={ApplicationComplete} />
        <PrivateRoute exact path="/incomeVerification" component={IncomeVerificationWelcome} />
        <PrivateRoute exact path="/gstVerification" component={GstVerificationIndex} />
        <PrivateRoute exact path="/gstVerification/start" component={() => <GstLoginIndex />} />
        <PrivateRoute exact path="/gstloginform" component={GstLoginForm} />
        <PrivateRoute exact path="/gstVerification/otp" component={() => <GstLoginIndex />} />
        <PrivateRoute exact path="/otploginform" component={OtpLoginForm} />
        <PrivateRoute exact path="/gstVerification/uploadGstReturns" component={UploadGstReturns} />

        <PrivateRoute path='/bankDocumentDetails' component={BankDetails} />


        <PrivateRoute exact path="/machineDetails" component={IndexMachineDetails} />
        <PrivateRoute path="/machineDetails/notHypothecated/" component={MachineNotHypothecated} />
        <PrivateRoute
          path="/machineDetails/machineSelectionList/"
          component={NumberOfMachinesIndex}
        />
        <PrivateRoute
          exact
          path="/machineDetails/machineOthersSelected/"
          component={NumberOfMachinesIndex}
        />
        <PrivateRoute exact path="/machineDetails/machineDetailsList/" component={NumberOfMachinesIndex} />
        <PrivateRoute exact path="/machineDetails/machinePrice/" component={NumberOfMachinesIndex} />
        <PrivateRoute exact path="/machineDetails/machineProof/" component={NumberOfMachinesIndex} />
        <PrivateRoute exact path="/machineDetails/upload/" component={NumberOfMachinesIndex} />

        <PrivateRoute exact path="/propertyDetails" component={IndexMachineDetails} />
        <Route path="/stockDetails" component={StockDetails} />
        <PrivateRoute
          exact
          path="/propertyDetails/propertySelectionList/"
          component={IndexPropertyDetails}
        />
        <PrivateRoute
          exact
          path="/propertyDetails/propertySelectionList/propertyPrice/"
          component={IndexPropertyDetails}
        />
        <PrivateRoute exact path="/propertyDetails/propertyMortgaged/" component={IndexPropertyDetails} />
        <PrivateRoute exact path="/propertyDetails/ownershipProof/" component={IndexPropertyDetails} />
        <PrivateRoute exact path="/propertyDetails/upload/" component={IndexPropertyDetails} />
        <PrivateRoute exact path="/employeeCount" component={IndexEmployeeCount} />
        <PrivateRoute exact path="/complete" component={IncomeConclusion} />
        <PrivateRoute exact path="/endingPage" component={EndingDocumentUploadSection} />
        <Route path="/machineryDetails" component={MachineStockDetails} />
        <Route path='/assetPurchase' render={() => <IndexAssetPurchase {...props} />} />
      </>
    );
  }


  function dynamicRoutingHandler() {
    //if service down  then enable the below code 
    if (serviceDown) {
      history.push('/')
      return <Suspense fallback={<div>loading ...</div>}>
        <Route exact path="/" component={Language} />
      </Suspense>
    }
    return (
      <>
        <Suspense fallback={<div>loading ...</div>}>
          <Route exact path="/" component={Language} />
        </Suspense>
        <Suspense fallback={<div>loading ...</div>}>
          <Route exact path="/ComboLoan" component={ComboLoan} />
          <Route exact path="/mobileNumber" component={MobileNumber} />
        </Suspense>

        {basicRoutingDetails()}
      </>
    );
  }
  // }

  //remove bg image dynamically

  const eligibilityContainerState: any = useSelector((state: any) => state.eligibilityContainer);

  let { removeImage } = eligibilityContainerState;

  let removeImg = removeImage ? "backgroundImgNone" : "";

  return (
    <div className={`App ${removeImg}`}>
      <Switch>{dynamicRoutingHandler()}
        <Redirect to="/" />
      </Switch>

    </div>
  );
}

const mapStateToProps = (state: any) => {
  return { isExistingUser: state.loginReg };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    kinaraQueryString: (value: any) => dispatch(kinaraQueryString(value)),
    selectLang: (language: object) => dispatch(selectQuerryStringLanguage(language)),
    startInstanceID: (id: any) => dispatch(startInstanceId(id)),
    loanApprovalMobileNumberUpdate: (mobileNumber: any) => dispatch(mobileNumberGet(mobileNumber))
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(App)
