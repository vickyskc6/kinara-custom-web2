import React, { useState, useEffect } from "react";
import { withRouter } from "react-router";
import Header from "../../Helper/header/Header";
import { connect } from "react-redux";
import Footer from "../footer.jsx";
import "../../IncomeVerification/index.css";
import { webLastAccessedScreen } from "../../../store/actions/loginRegister";
import { api } from "../../../baseUrl/baseUrl";
import "./GoodBusiness.css";
import Modal from "react-modal";
import KycSuccessAndFailure from '../../BusinessDetails/kycSuccessAndFailure/kycSuccessAndFailure'
import { getFormValues } from "redux-form";

import spinner from "../../../assets/images/loading.gif";
import { getAllValuesForParticularInstance } from "../../../constant/Api";
import { UpOutlined, DownOutlined } from "@ant-design/icons";
import { getAllExistingVariable, IsJsonString } from "../../../store/actions/loanApprovalActionCreator.js";
import { taskStatusStep } from '../../../store/actions/EligibilityCheck'
import { useDispatch } from 'react-redux';
import {documentUploadCustomeEventLogger} from '../../../CustomEventLogger/CustomEventLogger';
import { processVariableUpdate } from '../../BusinessDetails/businessDetailsServices/BusinessDetailsServices';
import { customEventLoggerUpdate } from '../../../store/actions/loginRegister'
import { message } from "antd";
import { isMobileDevice } from '../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection'
import { addMobileCssStyles } from '../../../chatBot'

import { LoanLanguageStrings,LanguageCheck } from "../../IncomeVerification/LanguageCheck";
import { customeGet } from '../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant'
const GoodBusinessPractice = (props) => {
  const [upLabourIcon, setupLabourIcon] = useState("visible");
  const [downLabourIcon, setDownLabourIcon] = useState("hidden");
  const [upEnvIcon, setupEnvIcon] = useState("visible");
  const [downEnvIcon, setDownEnvIcon] = useState("hidden");
  const [upWorkIcon, setupWorkIcon] = useState("visible");
  const [downWorkIcon, setDownWorkIcon] = useState("hidden");
  const [hideButton] = useState(false);
  const [disableButton] = useState(false);
  const [open, setOpen] = useState(false);
  // const [finalAccept,setFinalAccept] = useState(false)

  const mobileDevice = isMobileDevice();
  addMobileCssStyles(mobileDevice)

  useEffect(() => {
    if (props.loginReg) {
      let path = props.loginReg.webLast_accessed_screen;
      if (path !== props.location.pathname) {
        props.webLastAccessedScreen(props.location.pathname);
      }
    }


    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.loan.existingValues]);

  const dispatch = useDispatch()

  const getFinalAccept = async () => {
    try {
      let data = props.loginReg;
      let fetched = await api.get(`${getAllValuesForParticularInstance(data.setInstanceIdFromLink)}`);
      props.getAllExistingVariable(fetched.data);
      let parsedValues = fetched.data.taskCompletionStatus?JSON.parse(fetched.data.taskCompletionStatus['value']):[];
      Object.keys(parsedValues).map((value) => {
  
        if (value.includes("eligibilityCheck")) dispatch(taskStatusStep('stepOne', { value: 1, data: parsedValues['eligibilityCheck'] }))
        if (value.includes("KycVerification")) dispatch(taskStatusStep('stepTwo', { value: 1, data: parsedValues['KycVerification'] }))
        if (value.includes("inconVerification")) dispatch(taskStatusStep('stepThree', { value: 1, data: parsedValues['inconVerification'] }))
        return '';
      })
  
      return fetched;
      
    } catch (error) {
      return false
    }
    // return setTimeout(async() => {

    // },2000)
  };
  const showLabourContent = (type) => {
    if (type === "labour") {
      setupLabourIcon("hidden");
      setDownLabourIcon("visible");
      setupEnvIcon("visible");
      setDownEnvIcon("hidden");
      setupWorkIcon("visible");
      setDownWorkIcon("hidden");
    } else if (type === "environment") {
      setupEnvIcon("hidden");
      setDownEnvIcon("visible");
      setupLabourIcon("visible");
      setDownLabourIcon("hidden");
      setupWorkIcon("visible");
      setDownWorkIcon("hidden");
    } else if (type === "work") {
      setupWorkIcon("hidden");
      setDownWorkIcon("visible");
      setupEnvIcon("visible");
      setDownEnvIcon("hidden");
      setupLabourIcon("visible");
      setDownLabourIcon("hidden");
    }
  };
  const downLabourContent = (type) => {
    if (type === "labour") {
      setupLabourIcon("visible");
      setDownLabourIcon("hidden");
    } else if (type === "environment") {
      setupEnvIcon("visible");
      setDownEnvIcon("hidden");
    } else if (type === "work") {
      setupWorkIcon("visible");
      setDownWorkIcon("hidden");
    }
  };

  const checkFinalAcceptance = async () => {
    setOpen(true);
    let result = await getFinalAccept();
    if (result && result.status === 200) {

      setOpen(false);
      if (
        result.data &&
        result.data.FinalAcceptanceStatus !== undefined &&
        result.data.FinalAcceptanceStatus.value === "success"
      ) {
        if (result.data.FinalAcceptanceResponse !== undefined) {
          let data = JSON.parse(result.data.FinalAcceptanceResponse.value);
          if (
            data.status === true &&
            data.data !== undefined &&
            data.data.final_acceptance_inputs_status === "success"
          ) {
            let { getTaskForIndexLoanApproval: customdata, existingValues } = props.loan;
            let {
              customerType,
              StartprocessGeolocation,
              mobileNumber,
              application_Id,
              applicationSource,
              auditlogs,
            } = existingValues;
            let customeEventData = {
              ApplicationStatus: "In-Progress",
              customerType: customerType["value"],
              StartprocessGeolocation: StartprocessGeolocation["value"],
              mobileNumber: mobileNumber.value,
              application_Id: application_Id.value,
              applicationSource: applicationSource.value,
              lastUpdatedTime: new Date().toISOString(),
            };
            props.customEventLoggerUpdatedistpatch(customeEventData);
            let auditLogData = JSON.parse(auditlogs.value);
            let auditLogDataResp = await documentUploadCustomeEventLogger(
              `CustomerFinalApproval`,
              customdata,
              auditLogData
            );
            let updatedData = JSON.stringify({
              [auditLogDataResp.eventName]: auditLogDataResp,
              ...auditLogData,
            });
            let updateVarRep = await processVariableUpdate(
              props.loginReg.instanceID,
              "auditlogs",
              updatedData,
              "d",
              "Json"
            );
            // props.auditLogsDatadistpatch(updatedData);
            if(!updateVarRep)return '';

            props.history.push("/indexLoanSanction");

          } else {
            if (data.message) {
              props.history.push({
                pathname: "/TryAgain",
                params: { type: data.message, rejected: true },
              })

            }
          }
        }  else message.info('please try again after some time')
      } else {
        if (result.data.FinalAcceptanceErrorMessage !== undefined) {
          // let data = result.data.FinalAcceptanceErrorMessage
          props.history.push({
            pathname: "/TryAgain",
            params: { type: "Failed to display Loan Disbursement Details", rejected: false },
          })
          // console.log(data,"insied")
        }

      }
    } else {
      setOpen(false);
      return false
    }
  }

  const gotoNextPage = async () => {
    switch (props.location.pathname) {
      case "/goodBusiness":
        checkFinalAcceptance()
        break;
      case "/TryAgain":
        checkFinalAcceptance()
        break;
      case '/assetValidationOnGoing':
       const getUpdatedVal =  await getFinalAccept();  
       if(getUpdatedVal && getUpdatedVal.data){
         console.log(getUpdatedVal,'getUpdatedVal')
         let checkStatus = getUpdatedVal&& getUpdatedVal.data && getUpdatedVal.data.FinalAcceptanceResponse&& getUpdatedVal.data.FinalAcceptanceResponse.value?getUpdatedVal.data.FinalAcceptanceResponse.value :'';
         checkStatus = IsJsonString(checkStatus) ? JSON.parse(checkStatus):checkStatus;
         if(checkStatus&&checkStatus.status&& checkStatus.hasOwnProperty('data') && Object.keys(checkStatus.data).length){
          props.history.push('/goodBusiness')
         }else message.info(toastMessage)
        //  const checkStatus = FinalAcceptanceResponse
       }else message.info(toastMessage)
      break;
      default:
        return null;
    }
  };
  const gotoPreviousPage = () => {
    switch (props.location.pathname) {
      case "/goodBusiness":
        if (props.nomineeFillDetails !== undefined && props.nomineeFillDetails.nomineeDetails !== undefined) {
          props.history.push("/nomineeAddress")
        } else {
          props.history.push('/nomineeDetails');

        }
        break;
      default:
        return null;
    }
  };
  const selectedLanguage = customeGet(props,'loginReg.selectLanguage.valueInfo.currentLanguage',"English");
  let language = LoanLanguageStrings(selectedLanguage);
  let incomeLanguage = LanguageCheck(props.loginReg,'IncomeVerificationWelcome');
  const {endingPage:{checkStatus}}= incomeLanguage;
 const [messageOne,messageTwo,toastMessage] = ['',language.assetValidationBcaOnGoing,language.applicationUnderProcess]
 const assetValidation = props.location.pathname === '/assetValidationOnGoing';
 const headerTitle = assetValidation ? language.progressUpdate :  language["goodBusinessHeader"] ;
 const footerBtn = assetValidation ? checkStatus:'';
 return (
    <div>

      <>
        <Header title={headerTitle} phoneICon={true} />
        <div className="document_container isSliderTopTrue">
          {assetValidation ? <KycSuccessAndFailure apiFailed={'calCenter'} message={{messageOne,messageTwo}} />:<div className={`good_business ${mobileDevice?'mobileVwGoodBusi':""}`}>
            <div style={{ padding: "20px", width: "286px" }}>
              <span className="good_business_text">
                {language['goodBusinessTitle']}
              </span>
              <div className="inner_business">
                <div className="inn">
                  <span className="Acc_text_1">{language["fairLabour"]}</span>
                  {upLabourIcon === "visible" && (
                    <UpOutlined
                      style={{ padding: "5px", color: "#CC363F", visibility: upLabourIcon }}
                      onClick={(type) => {
                        showLabourContent((type = "labour"));
                      }}
                    />
                  )}
                  {downLabourIcon === "visible" && (
                    <DownOutlined
                      style={{ padding: "5px", color: "#CC363F", visibility: downLabourIcon }}
                      onClick={(type) => {
                        downLabourContent((type = "labour"));
                      }}
                    />
                  )}
                </div>
                <div className="inner">
                  <span className="businessType_double_circle">
                    <span></span>
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                {downLabourIcon === "visible" && (
                  <span className="collapse_text">
                   {language["fairLabourText"]}
                  </span>
                )}
              </div>
              <div className="inner_business">
                <div className="inn">
                  <span className="Acc_text_1">{language["environment"]}</span>
                  {upEnvIcon === "visible" && (
                    <UpOutlined
                      style={{ padding: "5px", color: "#CC363F", visibility: upEnvIcon }}
                      onClick={(type) => {
                        showLabourContent((type = "environment"));
                      }}
                    />
                  )}
                  {downEnvIcon === "visible" && (
                    <DownOutlined
                      style={{ padding: "5px", color: "#CC363F", visibility: downEnvIcon }}
                      onClick={(type) => {
                        downLabourContent((type = "environment"));
                      }}
                    />
                  )}
                </div>
                <div className="inner">
                  <span className="businessType_double_circle">
                    <span></span>
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                {downEnvIcon === "visible" && (
                  <span className="collapse_text">
                   {language["environmentText"]}
                  </span>
                )}
              </div>
              <div className="inner_business">
                <div className="inn">
                  <span className="Acc_text_1">{language["workplace"]}</span>
                  {upWorkIcon === "visible" && (
                    <UpOutlined
                      style={{ padding: "5px", color: "#CC363F", visibility: upWorkIcon }}
                      onClick={(type) => {
                        showLabourContent((type = "work"));
                      }}
                    />
                  )}
                  {downWorkIcon === "visible" && (
                    <DownOutlined
                      style={{ padding: "5px", color: "#CC363F", visibility: downWorkIcon }}
                      onClick={(type) => {
                        downLabourContent((type = "work"));
                      }}
                    />
                  )}
                </div>
                <div className="inner">
                  <span className="businessType_double_circle">
                    <span></span>
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                {downWorkIcon === "visible" && (
                  <span className="collapse_text">
                   {language["workplaceText"]}
                  </span>
                )}
              </div>
            </div>
          </div>}
        </div>
        <div className="hell">
          <Footer
          name={footerBtn}
            hideButton={hideButton}
            disableButton={disableButton}
            gotoNextPage={gotoNextPage}
            gotoPreviousPage={gotoPreviousPage}
            footerValue={10}
          />
        </div>
        <Modal isOpen={open} contentLabel="" className="Modal">
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "column",
              marginTop: "30vh",
            }}
          >
            <img loading='lazy' src={spinner} alt={"Loading ..."} />
          </div>
        </Modal>
      </>

    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    loan: state.loan,
    loginReg: state.loginReg,
    nomineeFillDetails: getFormValues("nomineeDetails")(state)
  };
};
const mapDispatchToProps = (dispatch) => {
  return {
    getAllExistingVariable: (data) => dispatch(getAllExistingVariable(data)),
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
    customEventLoggerUpdatedistpatch: (data) => dispatch(customEventLoggerUpdate(data)),

  };
};

let GoodBusinessPracticeWraper = connect(mapStateToProps, mapDispatchToProps)(GoodBusinessPractice);

export default withRouter(GoodBusinessPracticeWraper);
