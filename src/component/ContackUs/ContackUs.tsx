import React, { useEffect, useState } from "react";
import Header from "../Helper/header/Header";
import "./contactUs.css";
import Button from "../Helper/Button/Button";
import callCenterMan from "../../assets/images/Call Center_Man.png";
// import callCenterWomen from '../../assets/images/Call Center_Woman.png'
import {
  useEligibilityCheck,
  useContackUsTranslation,
} from "../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { useEligibilityCheckSectionString } from "../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { useRemoveBackgroundImga } from "../../customeHooks/buttonControls/buttonControls";
import { useSelector } from "react-redux";
import { allProcessVarUpdateHandler } from "../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import { message } from "antd";
// import { invokeChatBotProgramtically } from "../../chatBot";
import { api, serviceApi } from "../../baseUrl/baseUrl";
import { assingToFieldAgentPincodeBaced, getAllValuesForParticularInstance, /* uploader */ } from '../../constant/Api'
import ModalWindow from "../../Modal/Moda";
import Spinner from "../Helper/spinner/Spinner";
import { chatBotThemeLoadHandler, chatBotUrlUpdateList, invokeChatBotProgramtically, logOutChatbot } from "../../chatBot";
import { CustomEventLogger } from "../../CustomEventLogger/CustomEventLogger";
import { previousValueUpdateHandler, reAssignFileBranchHead, RE_ASSIGN_RESPONE } from "../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
import { customeGet } from "../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import { isObjectHasProperty } from "../IncomeVerification/Helper/helper";


interface Props {
  history: any;
}

const ContackUs = ({ history }: Props) => {
  let { conntackUsTitle } = useEligibilityCheck();
  let { helpLabel, tollFreeLabel, monToFriLabel, emailUsAnyTimeLabel, callUsLabel } = useContackUsTranslation();

  const loginReg = useSelector((state: any) => state.loginReg)
  const eligibilityCheckSection = useSelector((state: any) => state.eligibilityContainer)
  const mainApplicant = useSelector((state: any) => state.mainApplicant)
  const coApplicantProcVar = useSelector((state: any) => state.coApplicant)
  const business = useSelector((state: any) => state.businessDetails);
  const incomVerifycation = useSelector((state: any) => state.incomeVerification);
  let { processVariableUpdateList: eligibilityProcList, eligibilityStatus, applicationId, existingCustomerValue } = eligibilityCheckSection;
  const { mainApplicantProcessVarList } = mainApplicant;
  const { coAppProcessVarList } = coApplicantProcVar;
  const { businessDetailsProcessVarList } = business;
  const { instanceID, discondinueCustomerData, mobileNumber, webLast_accessed_screen, data: loginRegData } = loginReg;
  let pincode: string = eligibilityProcList && eligibilityProcList.pincode ? eligibilityProcList.pincode.value : discondinueCustomerData && discondinueCustomerData.pincode ? discondinueCustomerData.pincode.value : '';
  const customerEligible = discondinueCustomerData && discondinueCustomerData.customerEligible;
  const { allIncomeVariables } = incomVerifycation;



  useRemoveBackgroundImga(true);
  const params = new URLSearchParams(history.location.search);
  const [callUsEnable, setcallUs] = useState(true)
  let isReopen = params.get('assingToFieldAgent');
  const hideContactUs = loginReg.webLast_accessed_screen && loginReg.webLast_accessed_screen.includes('/eligibilityCheck')
  useEffect(() => {
    if (isReopen) setcallUs(false)
  }, [isReopen]);


  const { languageValues, getInTouch } = useEligibilityCheckSectionString();
  let isTamilLang = languageValues === "Tamil" ? true : false;

  let setProcvariableList: any = {};
  const [openModal, setopenModal] = useState(false)
  //assign to the field agent
  const assignToFieldAgent = async () => {
    setopenModal(true)
    let currentStageVal;
    let existingValues = await api.get(getAllValuesForParticularInstance(instanceID));
    if ((existingValues.status === 200 || existingValues.status === 204) && (existingValues.data.currentStage)) currentStageVal = existingValues.data.currentStage
    else { setopenModal(false); return; }
    // Application ID , Business Name, Transfer from, Transfer to, Transfer Stage, Transfer Task, Date of transfer;

    const reAssignResp: Partial<RE_ASSIGN_RESPONE> = await reAssignFileBranchHead({ pincode, instanceId: String(instanceID) });
    if (!reAssignResp.status) return message.info('Unable to reassign the file please try again..')
    const reAssignUserId = reAssignResp.data?.assignedTo;

    const { eligibile_BusinessName, mobileNumber, application_Id, currentStage, currentTask } = existingValues.data;
    const customeEventData = {
      application_Id: application_Id.value,
      businessName: eligibile_BusinessName.value,
      transferStage: currentStage.value,
      transferTask: currentTask.value,
      transferredFrom: mobileNumber.value,
      transferredTo: reAssignUserId,
      dateOfTransfer: new Date().toISOString()
    }



    await CustomEventLogger('interoperability', customeEventData, loginRegData)
    if (isObjectHasProperty(eligibilityProcList)) {
      setProcvariableList = {
        ...eligibilityProcList, ...setProcvariableList
      };
    }
    if (isObjectHasProperty(mainApplicantProcessVarList)) {
      setProcvariableList = { ...mainApplicantProcessVarList, ...setProcvariableList };
    }
    let coApp: any = isObjectHasProperty(coAppProcessVarList)
    if (coApp.length) {
      coApp.map((value: any, index: any) => {
        if (value) setProcvariableList = { ...coAppProcessVarList[value], ...setProcvariableList };
        return '';
      })
    }
    if (isObjectHasProperty(businessDetailsProcessVarList)) {
      setProcvariableList = { ...businessDetailsProcessVarList, ...setProcvariableList };
    }
    if (isObjectHasProperty(allIncomeVariables)) {
      setProcvariableList = { ...allIncomeVariables, ...setProcvariableList };
    }
    if (isObjectHasProperty(setProcvariableList)) {
      delete setProcvariableList.currentStage;
      delete setProcvariableList.startedBy;
      let previousProcessVar = { ...setProcvariableList, ...existingValues.data };
      let url = await previousValueUpdateHandler(previousProcessVar);


      let prevVal = {
        "loanInitiation_profileUrl": {
          "type": "String",
          "value": url,
          "valueInfo": {}
        },
        'isAssisted': {
          "type": 'Boolean',
          'value': true,
          'valueInfo': {}
        },
        fileTransferStage: { ...currentStageVal },
        ...reAssignResp?.data?.modifications
      }
      let processVarUpdateBusinessDetails: any = await allProcessVarUpdateHandler(instanceID, { ...setProcvariableList, ...prevVal, ...existingValues.data, startedBy: { value: reAssignUserId, valueInfo: {}, type: "string" } });
      let deleteVariable = await allProcessVarUpdateHandler(instanceID, ['reAssign_prevEmployeeCode', 'reassignApplication'], true)
      if (processVarUpdateBusinessDetails && deleteVariable) {
        history.push('/assingedToFieldAgent');
        window.addEventListener("popstate", () => { history.go(1); });
        window.history.pushState(null, '', window.location.href);
        window.history.pushState(null, '', window.location.href);
      } else message.info('Please try again after some time')
    }
  }


  //prevous values update hadler 


  if (1 > 15) fieldOfficerHandler('dfg');
  async function fieldOfficerHandler(reAssignUserId: any) {
    try {

      if (reAssignUserId) {
        let response = await serviceApi.post(assingToFieldAgentPincodeBaced, { reAssignUserId })
        if (response.status === 200 || response.status === 200) {
          if (response.data.status === false) message.info(response.data.message);
          return response.data.status ? reAssignUserId : false;
        }
      } else return message.info('please enter valid pincode ')

    } catch (error) {
      setopenModal(false)
      message.info('Something went wrong please try again later')
      return 'apiFailed';
    }
  }

  // const chatBotInvokeHandler = () => {
  //   invokeChatBotProgramtically()
  // }

  //chatbot invoke
  // useEffect(() => {
  //   let chatBotDataResp: { mobileNumber: string, url: string } = { mobileNumber: "", url: "" }
  //   if (mobileNumber && mobileNumber["value"] && instanceID) {
  //     let eligibleStatus = (customerEligible && customerEligible !== undefined && customerEligible.value !== '') ? customerEligible.value : eligibilityStatus;
  //     let chatBotData: any = {
  //       Source: "Customer Web App",
  //       application_Id: applicationId,
  //       assigned_to: mobileNumber["value"],
  //       created_time: new Date().toISOString(),
  //       eligibilityStatus: eligibleStatus,
  //       task: 'Loan Initialization',
  //     }
  //     if (history.location.pathname.includes('eligibilityCheck') || webLast_accessed_screen.includes('eligibilityCheck')) { chatBotData.currentStage = 'Eligibility Check' }
  //     else if (history.location.pathname.includes('mainApplicant') || webLast_accessed_screen.includes('mainApplicant')) { chatBotData.currentStage = 'Applicant Screening Inputs' }
  //     else chatBotData.currentStage = 'Document Upload'
  //     let pageUrl = chatBotUrlUpdateList(webLast_accessed_screen, eligibilityStatus);
  //     if (pageUrl === 'KYC Partners') {

  //       pageUrl = ['partnership', 'partnership', 'LC002'].includes(customeGet(mainApplicantProcessVarList, 'businessRegistered.value', '').toLowerCase()) ? pageUrl : ''

  //     }
  //     chatBotDataResp = {
  //       mobileNumber: mobileNumber["value"], url: webLast_accessed_screen,
  //     }
  //     chatBotThemeLoadHandler(mobileNumber["value"], webLast_accessed_screen, chatBotData);
  //     // setcurrentPath(history.location.pathname)
  //   }
  //   return () => { invokeChatBotProgramtically(300); logOutChatbot(chatBotDataResp) }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [])


  let lastpageUrl = ["/applicationComplete", "/nomineeDetails", '/finalLoanApproval'];
  return (
    <>
      <Header title={conntackUsTitle} openModalFunc={() => {
        if (lastpageUrl.includes(webLast_accessed_screen)) {
          history.push(webLast_accessed_screen);
        }
        else {
          if (webLast_accessed_screen === '/endingPage') history.push('/endingPage');
          else window.history.go(-1);
        }
      }}
      />
      <div className="contactUs_wraper sm-mobileView">
        <p className="cotactUsTopLabel mobileView">{helpLabel}</p>
        <div>
          <img loading="lazy" src={callCenterMan} alt="contact us" />
        </div>
        <>
          <div className="contactUslabelName_wraper">
            <p className="cotactUsTopLabel">{helpLabel}</p>
            <p className="cotactUs_Number">
              <a href="tel:1-800-103-2683">{"1-800-103-2683"}</a>
            </p>
            <div className="contactUs_small_text">
              <p>{tollFreeLabel}</p>
              <p>{monToFriLabel}</p>
            </div>
            <p className="contactUs_emailLabel" id={isTamilLang ? "tamilLangContactUs" : ""}>
              {emailUsAnyTimeLabel}
            </p>
            <a className="contactUs_emailLabel email" href="mailTo:help@kinaracapital.com">
              help@kinaracapital.com
            </a>
            <div className="callBtn_mobileView" style={{ marginTop: '2%' }} >
              <Button name={callUsLabel} smallText={isTamilLang ? true : false} callUs={true} />
            </div>
            {(!hideContactUs || existingCustomerValue.businessEntity) ? <>
              {callUsEnable && (eligibilityStatus || Object.keys(discondinueCustomerData).length) ? <div className="callBtn_mobileView" style={{ fontSize: '20px', height: '0', marginBottom: '2%' }}>or</div> : null}
              {instanceID && callUsEnable && pincode ? (eligibilityStatus || Object.keys(discondinueCustomerData).length) && <div className={'discondinue'}>
                <Button name={getInTouch} smallText={isTamilLang ? true : false} appStart={assignToFieldAgent} xlongBtn={true} />
                {/* <Button name={'Contact Me'} smallText={isTamilLang ? true : false} appStart={chatBotInvokeHandler} /> */}
              </div> : null}
            </> : null}
            <a
              href={"https://kinaracapital.com/customer-grievance-redressal-policy/"}
              rel="noopener noreferrer"
              target={"_blank"}
            >Customer Grievance Redressal Policy</a>
            <a
              href={"https://kinaracapital.com/ "}
              rel="noopener noreferrer"
              target={"_blank"}
            >More Information about the Company</a>
          </div>
        </>
      </div>
      {openModal && <ModalWindow closeModal={() => console.log("modal open")} spinner={<Spinner />}>
        {""}
      </ModalWindow>}
    </>
  );
};

export default ContackUs;



//spoke related call
// const spokevalueHandler = async (
//   hub_id: string,
//   hubname: string,
//   spoke_id: any,
//   spoke_name: any,
// ) => {
//   try {
//     let spokeVariables: any = {};
//     [
//       "employeeSpoke",
//       "agent_spoke_Name",
//       "agent_hub_Id",
//       "agent_spoke_Id",
//       "employeeHub",
//       "agent_hub_Name",
//       "agent_spoke_Id",
//     ].map((variables: any) => {
//       if (variables === "employeeSpoke" || variables === "agent_spoke_Name")
//         spokeVariables[variables] = { type: 'String', value: spoke_name, valueInfo: {} }
//       else if (variables === "agent_hub_Id")
//         spokeVariables[variables] = { type: 'String', value: hub_id, valueInfo: {} }
//       else if (variables === "employeeHub" || variables === "agent_hub_Name")
//         spokeVariables[variables] = { type: 'String', value: hubname, valueInfo: {} }
//       else if (variables === "agent_spoke_Id")
//         spokeVariables[variables] = { type: 'String', value: spoke_id, valueInfo: {} }
//       return ''
//     });
//     let spokeInfoDetails = JSON.stringify({
//       hubInfo: { hubId: hub_id, hubName: hubname },
//       spokeInfo: { spokeCode: spoke_id, spokeName: spoke_name },
//     });
//     spokeVariables['agentBranchInfo'] = { value: spokeInfoDetails, type: 'String', valueInfo: {} };
//     return spokeVariables
//   } catch (error) {
//     return false
//   }

// }