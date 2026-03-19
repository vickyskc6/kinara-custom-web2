import React, { useState, useEffect } from "react";
import { withRouter } from "react-router";
import Header from "../../Helper/header/Header";
import Uploader from "../../Helper/Uploader/Uploader";
import { reduxForm, Field, FormSection, getFormValues, getFormSyncErrors } from "redux-form";
import spinner from "../../../assets/images/camera.png";
import { webLastAccessedScreen } from "../../../store/actions/loginRegister";
import { Button } from "antd";
import { connect, useDispatch } from "react-redux";
import { TextBox } from "../../Helper/form/antdRf/antdRF";
import { message } from "antd";
import Modal from "react-modal";
import { required, udyogRegistration, udyogAadharNum } from "../../Helper/form/Validation/Validate";
// import { useBusinessDetailsLabels } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import { businessDetailsSuccessFailure } from '../../../assets/languageStrings/BusinessDetails/businessDetails'
import { perdixStatusCall } from './existingCustomerStop'
import { serviceApi } from "../../../baseUrl/baseUrl";
import { CustomEventLogger } from '../../../CustomEventLogger/CustomEventLogger'
import IncomeVerificationFooter from "../../IncomeVerification/IncomeVerificationFooter";
import { customeEventLoggerUpdateVarList } from '../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection'
import {
  eligibilityCheckTaskComplete,pushDataDW

} from "../../../constant/Api";
import { imageUpdateFormateHandler } from "../../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
import {
  allProcessVarUpdateHandler, currentStageUpdate,
  formSubmitTastCompletionReq,
} from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import {
  loanApprovalProcessVarUpdate,
  // IsJsonString,
} from "../../../store/actions/loanApprovalActionCreator.js";
import "./indexNominee.css";
import "../../IncomeVerification/index.css";
import "../NotifyCard.css";
import { LoanLanguageStrings } from "../../IncomeVerification/LanguageCheck";
import KycSuccessAndFailure from '../../BusinessDetails/kycSuccessAndFailure/kycSuccessAndFailure'
import { udyamValidationHandler, valueUpdateHandler, nameSimilarityUpdateHandler } from '../../BusinessDetails/businessDetailsServices/BusinessDetailsServices';
import { customeGet } from '../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant';
import { globalCurrentStage} from '../../../store/actions/loginRegister';
const NomineeAdhaar = (props) => {

  const [disableButton, setDisableButton] = useState(true);
  // eslint-disable-next-line no-unused-vars
  const [hideButton, setHideButton] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const dispatch = useDispatch()
  let { getTaskForIndexLoanApproval: customdata, existingValues } = props.loan;
  console.log(customdata, existingValues)

  const documentType = props.location.pathname === '/nomineeAdhaar' ? 'Udyam_RegNo' : 'Udyog_AadhaarNo';
  const imageVariName = `Applicant_${documentType}_Img`;
  const fomrVal = props.nomineeFillDetails && props.nomineeFillDetails.nomineeDetails && props.nomineeFillDetails.nomineeDetails;

  useEffect(() => {
    if (props.loginReg) {
      let path = props.loginReg.webLast_accessed_screen;
      if (path !== props.location.pathname) {
        props.webLastAccessedScreen(props.location.pathname);
      }
    }

    if ((fomrVal) && (!fomrVal[imageVariName] && (!fomrVal.Applicant_UdhyamRegNo || !fomrVal.Applicant_UdhyamRegNo.value)) && documentType === 'Udyam_RegNo') {
      setDisableButton(false)
      return;
    }
    if (fomrVal) {
      if (fomrVal[imageVariName] !== undefined && ((documentType === 'Udyog_AadhaarNo' && fomrVal.Applicant_UdyogAadhaarNo && fomrVal.Applicant_UdyogAadhaarNo.value) ||
        (documentType === 'Udyam_RegNo' && fomrVal.Applicant_UdhyamRegNo && fomrVal.Applicant_UdhyamRegNo.value))) {
        // if (props.nomineeFillDetails.nomineeDetails.Applicant_UdyogAadhaarNo.value !== "") {
        //   if (props.nomineeFillDetails.nomineeDetails.Applicant_UdyogAadhaarNo.value.length 
        let imageVal = imageUpdateFormateHandler(props.nomineeFillDetails.nomineeDetails[imageVariName]);


        populateFieldPopulator("Rejected", "String", "false");
        populateFieldPopulator("ManuallyRejected", "String", "false");
        populateFieldPopulator(imageVariName, "String", imageVal);

        populateFieldPopulator("currentTask", "String", "Customer Final Acceptance");
        populateFieldPopulator("currentStage", "String", "Customer Final Acceptance");
        dispatch(globalCurrentStage(globalCurrentStage))
        populateFieldPopulator("lastUpdatedTime", "String", new Date().toISOString());

        if (props.formErrors.hasOwnProperty('nomineeDetails')) {
          let errorKeys = Object.keys(props.formErrors['nomineeDetails']);
          let variables = ['Applicant_UdhyamRegNo', 'Applicant_UdyogAadhaarNo'];
          if (documentType === 'Udyog_AadhaarNo') variables.splice(0, 1)
          else variables.splice(1, 1)
          let procVar = errorKeys.some((value, ind) => { return variables.includes(value) ? true : false; });
          if (procVar) {
            let fileteredVal = errorKeys.filter((value, index) => props.formErrors['nomineeDetails'][value] !== "Required Field !");

            if (fileteredVal.length) setDisableButton(true);
            else { updateVariable(fileteredVal) }
          } else setDisableButton(false);

        } else updateVariable('true')



        function updateVariable(fileteredVal) {
          setDisableButton(false)
          if (fileteredVal !== 'Applicant_UdyogAadhaarNo' && props.nomineeFillDetails.nomineeDetails.Applicant_UdyogAadhaarNo) populateFieldPopulator(
            "Applicant_UdyogAadhaarNo",
            "String",
            props.nomineeFillDetails.nomineeDetails.Applicant_UdyogAadhaarNo.value
          );
          if (fileteredVal !== 'Applicant_UdhyamRegNo' && props.nomineeFillDetails.nomineeDetails.Applicant_UdhyamRegNo)
            populateFieldPopulator(
              "Applicant_UdhyamRegNo",
              "String",
              props.nomineeFillDetails.nomineeDetails.Applicant_UdhyamRegNo.value
            )
          populateFieldPopulator('Applicant_udyamInfoAlreadyExist', 'String', 'NO')
          populateFieldPopulator('Applicant_udhyogRegAvailable', 'String', 'YES')
        }


      } else setDisableButton(true);

    }

    // } else if (props.nomineeFillDetails.nomineeDetails.imageVariName !== undefined) {
    //   let imageVal = imageUpdateFormateHandler(
    //     props.nomineeFillDetails.nomineeDetails.imageVariName
    //   );
    //   populateFieldPopulator("Rejected", "String", "false");
    //   populateFieldPopulator("ManuallyRejected", "String", "false");
    //   populateFieldPopulator("imageVariName", "String", imageVal);
    //   populateFieldPopulator("currentTask", "String", "Customer Final Acceptance");
    //   populateFieldPopulator("currentStage", "String", "Customer Final Acceptance");
    //   populateFieldPopulator("lastUpdatedTime", "String", new Date().toISOString());
    //   setAadhaarNumber(true);
    //   setDisableButton(false);
    // }
    //   }
    // }

    return () => setDisableButton(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.nomineeFillDetails, props.location.pathname, props.formErrors]);
  const populateFieldPopulator = (key, type, value) => {
    props.loanApprovalProcessVarUpdate({ processVarName: key, type: type, value: value });
  };


  const fomrSubmitHandler = async (data, type, business, process) => {

    if (props.loginReg !== undefined) {

      let submitFormResp = await formSubmitTastCompletionReq(
        data,
        type,
        business,
        process
      );
      if (submitFormResp) {
        currentStageUpdate(props.loginReg.setInstanceIdFromLink, "");
        // history.push("/eligibilityCheck/eligibilityCheckStatus");
        // setModalOpenHandler(false);
        // } 

        // } else if (!submitFormResp) {
        // history.push("/eligibilityCheck/eligibilityCheckStatus");
        // setModalOpenHandler(false);
        // }
      } else if (!submitFormResp) {
        //eligibility success and spoke value failed cased
        // setModalOpenHandler(false);
        // history.push(`${path}/kycOnProgress`);
      }
      return submitFormResp
    }

  }

  let Applicant_msmeCertType = {
    value: documentType,
    type: "string",
    valueInfo: {}
  }



  //aadhar update handler 
  async function aadharUpdateHandler() {
    if (fomrVal && (!fomrVal[imageVariName] || (!fomrVal.Applicant_UdhyamRegNo || !fomrVal.Applicant_UdhyamRegNo.value)) && documentType === 'Udyam_RegNo') {
      props.history.push("/nomineeAdhaarNumber");
      props.history.go()
      return;
    }

    if (fomrVal && fomrVal[imageVariName]) {
      const { Applicant_UdhyamRegNo: regNumber, Applicant_UdyogAadhaarNo: aadharNum } = fomrVal;
      const payloadData = { Applicant_UdhyamRegNo: regNumber, Applicant_UdyogAadhaarNo: aadharNum }
      let udyamValidate = await udyamValidationHandler(payloadData, "Pre-Disbursement Questions");
      if (udyamValidate === 'apiFailed' || udyamValidate === 'false') return;
      if (!udyamValidate.status) {
        const resp = updateRejectVariable(udyamValidate === 'apiFailed' ? '{"report_error_message":"Udyam Registration Invalid"}' : JSON.stringify(udyamValidate.message));
        if (resp) props.history.push("/nomineeAdhaar/perdix-udyogFails")
        // window.addEventListener("popstate", () => { props.history.go(1); });
        // window.history.pushState(null, '', window.location.href);
        // window.history.pushState(null, '', window.location.href);
        return;

      }
      else if (udyamValidate.status === true) {
        await valueUpdateHandler(dispatch, loanApprovalProcessVarUpdate, 'UDYOG', udyamValidate, true)
        let nameSimilarityApi = '';
        if (udyamValidate.data.tradeNam !== '') nameSimilarityApi = await nameSimilarityUpdateHandler({ name1: udyamValidate.data.tradeNam, name2: props.loan.existingValues.eligibile_BusinessName.value, type: "entity", }, dispatch, loanApprovalProcessVarUpdate, 'UDYOG', true);
        if (!nameSimilarityApi.status && nameSimilarityApi !== '') {
          const resp = updateRejectVariable(nameSimilarityApi)
          if (resp) props.history.push("/nomineeAdhaar/perdix-udyogFails")
          // window.addEventListener("popstate", () => { props.history.go(1); });
          // window.history.pushState(null, '', window.location.href);
          // window.history.pushState(null, '', window.location.href);

          // message.info('Your Application ')
          return;
        }
      }
      // dispatch ,loanApprovalProcessVarUpdate

    }

    async function updateRejectVariable(udyamValidate) {
      const variableName = {
        "Rejected": { value: 'true', type: 'string', valueInfo: {} },
        "RejectStage": { value: 'Pre-Disbursement Questions', type: 'string', valueInfo: {} },
        "RejectStageReporting": { value: 'Pre-Disbursement Questions', type: 'String', valueInfo: {} },
        "RejectedDate": { value: new Date(), type: 'String', valueInfo: {} },
        "RejectReasonObject": { value: JSON.stringify(udyamValidate), type: 'string', valueInfo: {} },
        "ApplicationStatus": { value: 'Rejected', type: 'string', valueInfo: {} },
        "ApplicationRejectedBy": { value: 'Auto', type: 'string', valueInfo: {} },
      }
      const allValue = await props.loan.processVariableUpdateList
      await allProcessVarUpdateHandler(props.loginReg.setInstanceIdFromLink, variableName);
      await allProcessVarUpdateHandler(props.loginReg.setInstanceIdFromLink, { ...allValue, ...variableName, Applicant_msmeCertType });

      eventLoggerData({ ...existingValues, ...variableName, Applicant_msmeCertType })

      if (props.loan.getTaskForIndexLoanApproval.id !== "" && props.loan.getTaskForIndexLoanApproval.taskDefinitionKey === "PreDisbursementQuestionnaire") {
        const resp = await fomrSubmitHandler(
          props.loan.getTaskForIndexLoanApproval.id,
          eligibilityCheckTaskComplete.taskcomplete,
          props.loan.existingValues.eligibile_BusinessName.value, "eligibile_BusinessName"
        );
        return resp
      }
    }

    const existingData = props.loan.existingValues;
    const forCloseData = customeGet(props.loan.existingValues, `ExistingCust_foreclose_Details`, null);
    if (existingData.ExistingCust_rel_Details && forCloseData) {
      // const { application_Id, ExistingCust_rel_Details } = existingData;
      // const panCardNumber = JSON.parse(ExistingCust_rel_Details.value)
      const flowType = customeGet(props.loan.existingValues, `customer_productType.value`, null);
      let stlFlow = flowType === 'stl' ? true : false;
      const perduxResp = stlFlow ? false : await perdixStatusCall(forCloseData);
      if (perduxResp === 'apiFailed') message.info('Something went please try again');
      if (perduxResp === true) {
        props.history.push('/perdixStatus');
        // window.addEventListener("popstate", () => { props.history.go(1); });
        // window.history.pushState(null, '', window.location.href);
        // window.history.pushState(null, '', window.location.href);
        return;
      }

    }

    // setIsModalOpen(true);
    let allValue = await props.loan.processVariableUpdateList;

    const deletionList = ["Rejected",
      "RejectStage",
      "RejectStageReporting",
      "RejectedDate",
      "RejectReasonObject",
      "ApplicationStatus",
      "ApplicationRejectedBy"];
    if (props.location.pathname === '/nomineeAdhaar') deletionList.push('Applicant_UdyogAadhaarNo', 'Applicant_Udyog_AadhaarNo_Img')
    else deletionList.push('Applicant_UdhyamRegNo', 'Applicant_Udyam_RegNo_Img')



    deletionList.map(value => delete allValue[value])

    populateFieldPopulator(allValue)
    const allUpdated = await allProcessVarUpdateHandler(props.loginReg.setInstanceIdFromLink, { ...allValue, Applicant_msmeCertType });
    await allProcessVarUpdateHandler(props.loginReg.setInstanceIdFromLink, deletionList, true);
    serviceApi.post(pushDataDW, { ...allValue,...props.loan.existingValues });
    eventLoggerData(existingValues)

    if (allUpdated) {
      if (props.loginReg !== undefined) {
        if (props.loginReg.instanceID !== "") {

          //form complete not integrated
          if (props.loan.getTaskForIndexLoanApproval.id !== "" && props.loan.getTaskForIndexLoanApproval.taskDefinitionKey === "PreDisbursementQuestionnaire") {
            let aadharResp = await fomrSubmitHandler(
              props.loan.getTaskForIndexLoanApproval.id,
              eligibilityCheckTaskComplete.taskcomplete,
              props.loan.existingValues.eligibile_BusinessName.value, "eligibile_BusinessName"
            );
            if (aadharResp) props.history.push("/goodBusiness");
          }

        }
      }
      if (props.loan.getTaskForIndexLoanApproval.taskDefinitionKey === 'CustomerFinalApproval') props.history.push("/goodBusiness");
    } else message.warning("Something went wrong, please try again");

  }

  //event logger
  function eventLoggerData(eventObj) {
    let eventLogData = {};


    for (let [key, value] of Object.entries(eventObj)) {

      if (customeEventLoggerUpdateVarList.includes(key)) {
        eventLogData[key] = value.value;
      }
    }
    setTimeout(() => CustomEventLogger('loanApplicationStatus', eventLogData, customdata), 100)
  }
  const gotoNextPage = async () => {
    switch (props.location.pathname) {
      case '/nomineeAdhaarNumber':
        await aadharUpdateHandler()
        break;
      case "/nomineeAdhaar":
        await aadharUpdateHandler()
        break;
      default:
        return null;
    }
  };

  const gotoPreviousPage = () => {
    switch (props.location.pathname) {
      case "/nomineeAdhaar":
        if (props.location.from) props.history.push(props.location.from);
        else props.history.goBack()

        break;
      case "/nomineeAdhaarNumber":
        // props.history.push('/nomineeAdhaar')
        props.history.goBack()
        break;
      default:
        return null;
    }
  };




  // const goToRegisterAadhaar = () => {
  //   props.history.push("/registerAadhaar");
  // };

  const currentLang = props.loan.existingValues["eligibilityPrefferedLanguage"].value
  let language = LoanLanguageStrings(currentLang);

  if (props.location.pathname === '/nomineeAdhaar/perdix-udyogFails') language.nomineeUdyogHeader = 'Application Rejected'

  let cssdescider = props.loan.existingValues['eligibilityPrefferedLanguage'].value === "Tamil" ? "Tamil" : "Tamil"
  // let cssdescider = "Tamil"
  let { udyogAdhar, udyogRegNumber, udyogAdharNumber, udyamAadhaarRegCert, doNotHave } = businessDetailsSuccessFailure[currentLang]
  return (
    <div>
      <Header title={language["nomineeUdyogHeader"]} phoneICon={true} />
      <div className="document_container isSliderTopTrue">

        {props.location.pathname === "/nomineeAdhaar/perdix-udyogFails" && <KycSuccessAndFailure apiFailed={'Rejected'} />}
        {props.location.pathname !== "/nomineeAdhaar/perdix-udyogFails" && <div
          className={`based-language-${cssdescider}`}
        >


          <>
            {/* <span className={`Nomi-one-${cssdescider}`}>{language["udyogTitle"]}</span> */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                marginTop: "2%",
              }}
            >
              <form>
                <FormSection name="nomineeDetails">
                  <Field
                    name={imageVariName}
                    component={Uploader}
                    type={"withoutParser"}
                    hideIcon={true}
                    validate={[required]}
                    labelOne={documentType === 'Udyog_AadhaarNo' ? udyogAdhar.labelOne : udyamAadhaarRegCert.labelOne}
                    labelTwo={documentType === 'Udyog_AadhaarNo' ? udyogAdhar.labelTwo : udyamAadhaarRegCert.labelTwo}
                    size={"md-box"}
                    firstPage={true}
                    docName={imageVariName}
                    regType={"udyodAadhar"}
                  />
                </FormSection>
              </form>
            </div>
          </>




          {/* <div style={{ marginTop: "40px" }}> */}

          {documentType === 'Udyog_AadhaarNo' && <form>
            <FormSection name="nomineeDetails">
              <Field
                type="text"
                component={TextBox}
                placeholder="Type here"
                labelOne={udyogAdharNumber.labelOne}
                labelTwo={udyogAdharNumber.labelTwo}
                name="Applicant_UdyogAadhaarNo"
                minLength={12}
                maxLength={12}
                validate={[required, udyogAadharNum]}
              />
            </FormSection>
          </form>}
          {/* </div> */}


          {/* <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginTop: "5%",
              width: "250px",
            }}
          >
            <span>OR</span>
          </div> */}


          {/* <div style={{ marginTop: "40px" }}> */}
          {documentType !== 'Udyog_AadhaarNo' && <form>
            <FormSection name="nomineeDetails">
              <Field
                name={"Applicant_UdhyamRegNo"}
                placeholder="Type here"
                type={"text"}
                component={TextBox}
                labelOne={udyogRegNumber.labelOne}
                labelTwo={udyogRegNumber.labelTwo}
                validate={[required, udyogRegistration]}
                minLength={16}
                maxLength={19}
              />
            </FormSection>
          </form>}
          {/* </div> */}

          {documentType !== 'Udyog_AadhaarNo' && (disableButton || (!fomrVal[imageVariName] || (!fomrVal.Applicant_UdhyamRegNo || !fomrVal.Applicant_UdhyamRegNo.value))) && (
            <div style={{ textAlign: 'center' }}>
              <Button
                type="primary"
                shape="round"
                size={"large"}
                onClick={() => { props.history.push("/nomineeAdhaarNumber"); props.history.go() }}
              >
                {doNotHave}
              </Button>
            </div>
          )}
        </div>}
      </div>
      {props.location.pathname !== "/nomineeAdhaar/perdix-udyogFails" && <div className="hell">
        <IncomeVerificationFooter
          hideButton={hideButton}
          disableButton={disableButton}
          gotoNextPage={gotoNextPage}
          gotoPreviousPage={gotoPreviousPage}
          footerValue={62}
        />
      </div>}
      <Modal isOpen={isModalOpen} contentLabel="" className="Modal">
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
            alignItems: "center",
            marginTop: "10vh",
          }}
        >
          <div className="box-one">
            <div className="box-one-text">
              <p className="innerKycValue">You will now be prompted to conduct a Video KYC.</p>
              <p className="innerKycValue">
                Get your PAN & Aadhaar cards ready for Main Applicant and Co-Applicant.
              </p>
            </div>
            {/* <div className="box-one-text">
             
            </div> */}

            <div className="box-one-circle">
              <img loading='lazy' src={spinner} alt={"spinner.."} />
            </div>
          </div>
          <div className="box-three">
            <Button
              type="primary"
              size="large"
              shape="round"
              style={{ backgroundColor: "#CC363F", width: "120px" }}
              onClick={() => {
                setIsModalOpen(false);
                props.history.push("/kycPending");
              }}
            >
              <span style={{ color: "#FFFFFF" }}>Ok</span>
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    propertyList: getFormValues("property")(state),
    changedAmount: getFormValues("changeLoanAmount")(state),
    nomineeFillDetails: getFormValues("nomineeDetails")(state),
    formErrors: getFormSyncErrors("nomineeDetails")(state),
    loan: state.loan,
    loginReg: state.loginReg,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    loanApprovalProcessVarUpdate: (data) => dispatch(loanApprovalProcessVarUpdate(data)),
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),

  };
};
let NomineeAdhaarWraper = connect(mapStateToProps, mapDispatchToProps)(NomineeAdhaar);

//redux form
const NomineeAdhaarDetails = reduxForm({
  form: "nomineeDetails",
  destroyOnUnmount: false,
})(NomineeAdhaarWraper);

export default withRouter(NomineeAdhaarDetails);
