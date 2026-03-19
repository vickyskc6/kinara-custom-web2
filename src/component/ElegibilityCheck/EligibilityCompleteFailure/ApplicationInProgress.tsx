import React, { useEffect, useState } from "react";
import applicationInProgress from '../../../assets/images/applicationInProgress.svg';
import perdixsucess from '../../../assets/images/perdixsucess.svg';
import Spinner from '../../../assets/images/circleSpinner.gif';
import './EligibilityStatus/ELigibiltyStatus.css';
import SadMan from '../../../assets/images/sadMan.svg';
import fieldAgentAssign from '../../../assets/images/fieldAgentAssign.png';
import EligibilityCompleteAndFailure from "../../Helper/EligibilityCompleteAndFailure/EligibilityCompleteFailure";
import Header from "../../Helper/header/Header";
import { useHistory, useLocation } from 'react-router-dom'
import { useBusinessDetailsLabels, useContackUsTranslation, useEligibilityCheck } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { useSelector } from "react-redux";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import Button from "../../Helper/Button/Button";
import { allProcessVarUpdateHandler } from "../PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";

interface Props { }

const ApplicationInProgress = (props: Props) => {


  let { /* successLabel: { labelOne, labelTwo }, */ applcationInProgress: { applicationProgLabel }, failureLabel: { unabletoHelpYouLabel, pleaseReachOut } } = useContackUsTranslation()


  let { welcomeTitle, processing, eligibilityFail } = useEligibilityCheck()
  const loginRegState = useSelector((state: any) => state.loginReg);
  const mainApplicant = useSelector((state: any) => state.mainApplicant);
  const coApplicant = useSelector((state: any) => state.coApplicant);
  const { mainApplicantProcessVarList } = mainApplicant;
  const { coAppProcessVarList } = coApplicant;
  const businessDetail = useSelector((state: any) => state.businessDetails.errorMsg);

  const eligibilityContainerState = useSelector((state: any) => state.eligibilityContainer);
  const incomeVerifState = useSelector((state: any) => state.incomeVerification);

  let location = useLocation();
  let history = useHistory()
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);



  const [TitleAndMsg, setTitleAndMsg] = useState<any>({
    title: '',
    msg: "",
    msgTwo: ""
  })

  const [statusImage, setStatusImage] = useState('');
  const [phoneIcon, setphoneIcon] = useState(true)
  const [buttonCloseIcon, setbuttonCloseIcon] = useState(true);
  const { businessDetalsHeading: { kycFail } } = useBusinessDetailsLabels()

  useEffect(() => {
    if (location.pathname === '/contactUs-kinaraExistingCustomer') {
      setTitleAndMsg({
        ...TitleAndMsg,
        title: welcomeTitle,
        msgOne: 'Congratulations! You are Eligible to apply for a collateral-free business loan. Our team will contact you shortly to continue your application process.',
        msgTwo: 'If you want to speak with us right away, you can call us tollfree at 1800-103-2683 (Mon-Fri from 9:30 a.m.-5:30 p.m.)'
      })
      let variableList: any = {}
      if (mainApplicantProcessVarList) variableList = { ...mainApplicantProcessVarList }
      if (coAppProcessVarList) variableList = { ...variableList, ...coAppProcessVarList }
      if (variableList.currentStage) delete variableList.currentStage;
      allProcessVarUpdateHandler(loginRegState.instanceID, variableList)
    }
    if (location.pathname === '/businessScreeningFails') {
      setTitleAndMsg({
        ...TitleAndMsg,
        title: kycFail,
        msgOne: businessDetail.screeningApiFailed,
        msgTwo: ''
      })
      setStatusImage(SadMan)
    }
    if (location.pathname === '/b18FailuresCase') {
      setTitleAndMsg({
        ...TitleAndMsg,
        title: processing,
        msgTwo: '',
        msgOne: incomeVerifState.b18failure
      })
      setStatusImage(SadMan)
    }


    if (location.pathname === "/application-processing" || location.pathname === '/applicationRejected') {
      let stateOb = {
        ...TitleAndMsg,
        title: processing,
        msgTwo: "",
        msgOne: applicationProgLabel
        
      }
      if (location.pathname === '/applicationRejected') {
        stateOb.title = 'Application Rejected';
        stateOb.msgOne = unabletoHelpYouLabel
        stateOb.msgTwo = pleaseReachOut;
        setStatusImage(SadMan)
      }else setStatusImage(applicationInProgress)
      setTitleAndMsg(stateOb)
    };
    if (location.pathname === '/assingedToFieldAgent') {
      setbuttonCloseIcon(false);
      setphoneIcon(false)

      setTitleAndMsg({
        ...TitleAndMsg,
        title: 'Application Update',
        msgTwo: "",
        msgOne: 'Your application has been assigned to our Kinara Officer They will be touch in shortly'
      })
      setStatusImage(fieldAgentAssign)
    }
    if (location.pathname === '/existingCustomerEligibleFail') {
      let { existingCustEligibleFail } = eligibilityContainerState
      setTitleAndMsg({
        ...TitleAndMsg,
        title: eligibilityFail,
        msgTwo: existingCustEligibleFail ? '' : unabletoHelpYouLabel,
        msgOne: existingCustEligibleFail || pleaseReachOut
      })
      setStatusImage(SadMan)
    }


    if (location.pathname === '/currentStagePerdix') {
      let discondinueData = loginRegState.discondinueCustomerData;
      let perdixValues: any = [];
      Object.keys(discondinueData).map((values) => {
        if (values.includes('perdix_status')) {
          perdixValues.push(values)
        }
        return '';
      })
      let getFinalVal = perdixValues.map((variables: any) => variables.replace('perdix_status_', '')).sort((a: any, b: any) => a - b);
      let latestPerdixStatus = JSON.parse(discondinueData[`perdix_status_${getFinalVal[getFinalVal.length - 1]}`]['value']);
      let pageTitleRemoveLower = latestPerdixStatus['current_stage'] ? upperCaseFunctionality(latestPerdixStatus['current_stage'], '-') : '';
      let pageTitleSetUpperCase = pageTitleRemoveLower ? upperCaseFunctionality(pageTitleRemoveLower, ' ') : ''
      setTitleAndMsg({
        ...TitleAndMsg,
        title: pageTitleSetUpperCase ? pageTitleSetUpperCase : processing, msgTwo: '',
        msgOne: latestPerdixStatus["customer_message"] ? latestPerdixStatus["customer_message"] : applicationProgLabel
      })
      let perdixSuccessCaseImg = ['e-sign ready', 'loan disbursement', "e-stampcompleted", 'e-signCompleted', "e-mandateCompleted", 'disburmentcompleted']
      let spinnerImageCase = ['e-stamp update', 'e-nach registration', "e-signintiated", 'Loan Disbursement Update', "e-signintiated"];
      let perdixSadImageCase = ["e-stampfailed", "e-signfailed", "e-mandatefailed", 'benificiaryfailed']

      if (perdixSuccessCaseImg.includes(latestPerdixStatus['current_stage'])) setStatusImage(perdixsucess)
      else if (spinnerImageCase.includes(latestPerdixStatus['current_stage'])) setStatusImage(Spinner)
      else if (latestPerdixStatus['current_stage'] === 'e-sign update') { }
      else if (perdixSadImageCase.includes(latestPerdixStatus['current_stage'])) setStatusImage(SadMan)
      else setStatusImage(applicationInProgress)

    }

    //uppercase title setting
    function upperCaseFunctionality(pagetitle: any, splitSymbol: any) {
      return pagetitle.split(`${splitSymbol}`).map((v: any) => v.charAt(0).toUpperCase() + v.slice(1)).join(`${splitSymbol}`)
    }


    // let timer = setTimeout(() => {
    //     window.parent.location.replace("https://businessloans.kinaracapital.com/thank-you/") 
    //   }, 5000);
    // return ()=> clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const contaceUsHandler = () => {
    history.push("/customer-care?assingToFieldAgent=true")
  }
  
  return (
    <div>
      <div style={{ marginBottom: "50px" }}>
        <Header title={TitleAndMsg.title ? TitleAndMsg.title : 'Welcome'} closeBtn={buttonCloseIcon} phoneICon={phoneIcon} />
      </div>
      <div className="eligibityStatus md-height sm-mobileView">
        <EligibilityCompleteAndFailure
          centerAlign={TitleAndMsg.msg ? true : false}
          status={location.pathname === '/currentStagePerdix' || statusImage ? statusImage : applicationInProgress}
          msgOne={TitleAndMsg.msgOne ? TitleAndMsg.msgOne : ''}
          msgTwo={TitleAndMsg.msgTwo ? TitleAndMsg.msgTwo : ''}
        />
      </div>{location.pathname === '/assingedToFieldAgent' &&
        <div className='singleBtn' >

          < Button name={'Call Us'} appStart={contaceUsHandler} forawardArr={false} />
        </div>
      }
    </div>
  );
};

export default ApplicationInProgress;
