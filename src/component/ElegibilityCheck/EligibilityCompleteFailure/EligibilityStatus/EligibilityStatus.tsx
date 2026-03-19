import React, { useEffect } from "react";
import EligibilityCompleteAndFailure from "../../../Helper/EligibilityCompleteAndFailure/EligibilityCompleteFailure";
import { containerStatus, currentStatus, eligibilityProcessVarUpdate } from "../../../../store/actions/EligibilityCheck";
import { connect, useDispatch } from "react-redux";
import "./ELigibiltyStatus.css";
import { getFormValues } from "redux-form";
import happyMan from "../../../../assets/images/happyMan.svg";
import sadMan from "../../../../assets/images/sadMan.svg";
import { useLocation } from "react-router-dom";
import { adjustEventLogging, facebookPixels } from '../../../../chatBot';

import useWebLastAccessScreen from "../../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { eligibleSuccessFailureLinks } from '../../../../assets/languageStrings/eligibleSuccessFailureStrings/eligibleSuccessFailureStrings'
import { useContackUsTranslation } from "../../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { CustomEventLogger } from "../../../../CustomEventLogger/CustomEventLogger";
import { LoanText } from '../../../../assets/languageStrings/LoanApproval/loanApproval';
import { customeGet } from "../../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import { debounceMethod } from "../../../Helper/helperMethod";
import { IsJsonString } from "../../../../store/actions/loanApprovalActionCreator";
import { allProcessVarUpdateHandler, customeEventLoggerUpdateVarList } from "../../PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
interface Props {
  history?: any;
  containerButtonControls: any;
  eligibityStatus: any;
  loginState: any;
  formValue: any;
  updateCurrentStatus: any;
}

const EligibilityStatus = ({
  history,
  containerButtonControls,
  eligibityStatus,
  loginState,
  formValue,
  updateCurrentStatus,
}: Props) => {
  const fbFired = customeGet(eligibityStatus, 'processVariableUpdateList.fbEventFired.value', null)
  const rejectReason = customeGet(eligibityStatus, 'processVariableUpdateList.RejectReasonObject.value', null)
  const rejectObj = IsJsonString(rejectReason) ? JSON.parse(rejectReason) : rejectReason;
  const getError = rejectObj ? customeGet(rejectObj, 'report_error_message', null) : '';
  const isNewCustomerFlow = customeGet(formValue, 'eligibilityCheck.customerFlowType.value', 'null').toLowerCase() === 'existing' ? false : true;



  //get instanceId and id
  let { querryStringLang, selectLanguage, instanceID, customeEventData, data } = loginState;


  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);
  const dispatch = useDispatch()


  // eligibiliy multiLanguage strings
  let {
    failureLabel: { /* unabletoHelpYouLabel ,*/ pleaseReachOut }, failureErrorMsg: {
      invalidLocation,
      cannotFund,
      businessRequirement
    },
    successLabel: { labelOne, labelTwo, /* successLabelTwo */ }
  } = useContackUsTranslation();

  let languages = ['English', 'Kannada', 'Tamil', 'Marathi', 'Hindi', 'Gujarati', 'Telugu']

  let querryStringLanguage = querryStringLang && querryStringLang.value;;

  let isValidLanguage = languages.includes(querryStringLanguage) ? querryStringLanguage : "English"
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  let redirectLink = eligibleSuccessFailureLinks[isValidLanguage];
  const language: any = LoanText;
  const getFrmStore = customeGet(selectLanguage, 'value.valueInfo.currentLanguage', 'English')
  const loanApprovalLang = language[getFrmStore];
  //eligibility status true or false
  let state = eligibityStatus.eligibilityStatus;

  let { currentStage, existingCustomerValue, processVariableUpdateList } = eligibityStatus;
  const isExistingCustomer = existingCustomerValue && existingCustomerValue.businessEntity ? true : false;

  useEffect(() => {
    CustomEventLogger('facebook_lead', { eligiblityStatus: state === true ? "EligiblitySuccess" : "EligiblityFailure" }, loginState.data)
    if (!fbFired) { facebookPixels(state); }
      dispatch(eligibilityProcessVarUpdate('fbEventFired', true, 'Boolean'));
      (async function () {
        await allProcessVarUpdateHandler(instanceID, processVariableUpdateList);
        let CustomUpdateVariables: any = {}
        // eslint-disable-next-line array-callback-return
        Object.keys(processVariableUpdateList).map((processVarName: any, index: any) => {
          if (customeEventLoggerUpdateVarList.includes(processVarName)) {
            CustomUpdateVariables[processVarName] = processVariableUpdateList[processVarName]['value']
          }
        })
        // ApplicationStatus:"In-Progress"
        let customLogData = {
          ...customeEventData, ...CustomUpdateVariables,
          'ApplicationStatus': state === true ? "In-Progress" : 'Rejected',
          'eligibility_Status': state === true ? 'TRUE' : 'FALSE'
        }
        CustomEventLogger('loanApplicationStatus', customLogData, data)
      })()

    containerButtonControls(true, state ? 100 : 2000, isExistingCustomer ? true : 'hideThisBtn');
    if (isNewCustomerFlow) [
      { eventName: 'eligibility_complete_screen', eventType: 'Screen view' },
      { eventName: 'fb_mobile_complete_registration', eventType: 'Screen view' },
      { eventName: state === true ? 'eligibility_success' : 'Eligibility_Fail', eventType: 'Screen view' },
      { eventName: 'sign_up', eventType: 'Screen view' }
    ].forEach(({ eventName, eventType }) => { console.log(eventName); adjustEventLogging({dispatch, eventName, eventType }) })


    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);



  if (currentStage !== 'eligibilityComplete') {
    thankYouPageRedirect();
    updateCurrentStatus('eligibilityComplete')

  }



  //  thank you page redirection
  function thankYouPageRedirect() {
  }
  let message = getError === 'Non Serviceable Pincode' ? invalidLocation : getError && getError?.toLowerCase()?.includes('purpose') ? cannotFund : businessRequirement;

  let successMessage;
  let img = state ? happyMan : sadMan;
  
  successMessage = state ? { one: labelOne, two: labelTwo }:  { one: message/* unabletoHelpYouLabel */, two: pleaseReachOut };
  const findLabFlow = isExistingCustomer && processVariableUpdateList.customer_productType && processVariableUpdateList.customer_productType.value === 'lap' ? true : false;
  const firstVisit = !localStorage.getItem('firstVisit') || (loginState.discondinueCustomerData && !localStorage.getItem('firstVisit')) ? true : false;
  if (firstVisit) {
    debounceMethod({
      callBack:
        () => {

          localStorage.setItem('firstVisit', 'true')
        }, delay: 350
    })
  }
  // const successLabelString = firstVisit || !state ? successMessage.one : successLabelTwo;
  const successLabelString = firstVisit || !state ? successMessage.one : successMessage.two;
  return (
    <div className="eligibityStatus  sm-mobileView">
      <EligibilityCompleteAndFailure
        status={img}
        msgOne={findLabFlow ? loanApprovalLang.kycCongratulate : successLabelString}
        msgTwo={isExistingCustomer && findLabFlow ? loanApprovalLang.clickNext : firstVisit&&successMessage.two}
      />
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    eligibityStatus: state.eligibilityContainer,
    loginState: state.loginReg,
    formValue: getFormValues("eligibilityCheck")(state),
  };
};
const mapDispatchToProps = (dispatch: any) => {
  return {
    containerButtonControls: (
      backBtn: boolean,
      status: any,
      nextBtn: boolean
    ) => dispatch(containerStatus(backBtn, status, nextBtn)),
    updateCurrentStatus: (status: any) => dispatch(currentStatus(status))
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(EligibilityStatus);
