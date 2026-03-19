import React, { useEffect, useState } from "react";
import Header from "../../Helper/header/Header";
import './employee.css'
import CircleSpinner from "../../../assets/images/Call Center_Man.png";
import { webLastAccessedScreen } from "../../../store/actions/loginRegister";
import { message } from "antd";
import { connect, useDispatch } from "react-redux";
import { withRouter } from "react-router";
import { getAllValuesForParticularInstance, getCurrentTask, pushDataDW } from "../../../constant/Api";
import { IsJsonString, comboLoanData, decodeToValue, finalAcceptanceData, getAllExistingVariable } from "../../../store/actions/loanApprovalActionCreator.js";
import { Button } from "antd";
import Buttons from '../../Helper/Button/Button';
import BackButton from '../../Helper/BackButton/BackButton'
import { api, serviceApi } from "../../../baseUrl/baseUrl";
import { taskStatusStep, eligibilityProcessVarUpdate } from "../../../store/actions/EligibilityCheck";
import TaskCompletionSteps from "../../Helper/TaskCompletionSteps/TaskCompletionSteps";
import { b18failureActionCreator } from '../../../store/actions/IncomeVerificationActionCreator';
import { processVariableUpdate, handleFinalAcceptanceInput, getFinalAccpentaceAcDetails } from '../../BusinessDetails/businessDetailsServices/BusinessDetailsServices';
import { IncomeText } from '../../../assets/languageStrings/IncomeVerification/incomeText';
import { LoanText } from '../../../assets/languageStrings/LoanApproval/loanApproval';
import "./employee.css";
import { allProcessVarUpdateHandler } from '../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection';
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import KycSuccessAndFailure from "../../BusinessDetails/kycSuccessAndFailure/kycSuccessAndFailure";
import { starTaskData } from '../../../store/actions/loginRegister';

const EndingDocumentUploadSection = (props) => {
  const dispatch = useDispatch();



  const [taskComplete, setTaskComplete] = useState(false);
  const [loanApproval, setLoanApproval] = useState(false);
  const [comboLoan, setComboLoan] = useState(false);
  const [isApplicationRejected, setIsApplicationRejected] = useState('');
  const [buttonState, setButtonState] = useState(({
    color: '#CC363F',
    disabled: false,
  }))
  console.log(comboLoan);


  const setPath = () => {
    let path = props.loginReg.webLast_accessed_screen;
    if (path !== props.location.pathname) {
      props.webLastAccessedScreen(props.location.pathname);
    }
  };
  useEffect(() => {
    processVariableUpdate(props.loginReg.instanceID, "approveLoan_Response", 'Completed', props.loginReg.data);

    props.history.listen((newLocation, action) => {
      if (action === "POP") {
        props.history.go(1);

      }
    });
    if (props.eligilibility.propertydocumentProcVar) {
      setTimeout(() => {

        allProcessVarUpdateHandler(props.loginReg.instanceID, props.eligilibility.propertydocumentProcVar, false);
        props?.loan?.existingValues&&serviceApi.post(pushDataDW, {...props.eligilibility.processVariableUpdateList, ...props.loan.existingValues });
      }, 2000);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => {
    setPath();
  });
  const verifyLoan = async () => {
    try {
      setButtonState((prev) => {
        return {
          ...prev,
          disabled: true,
          color: '#da7a80'
        }
      })

      let fetched = await api.get(`${getAllValuesForParticularInstance(props.loginReg.instanceID)}`);
      let getTask = await api.get(getCurrentTask(props.loginReg.instanceID));
      dispatch(eligibilityProcessVarUpdate('businessType', fetched.data.businessType.value, 'String'))
      if (getTask.data && getTask.data[0]) {
        dispatch(starTaskData(getTask.data[0]));
      }

      const isDefKeyAvail = getTask.data[0] && getTask.data[0].taskDefinitionKey !== undefined ? getTask.data[0].taskDefinitionKey : false;
      if (isDefKeyAvail && isDefKeyAvail === "ChooseLoanProductType") {
        props.history.push('/eligibilityCheck/lapFailfor09Stage');
        return;
      }
      const finalAcceptanceAccDetails = await getFinalAccpentaceAcDetails({ formValues: fetched.data })
      const finalAcceptanceResp = await handleFinalAcceptanceInput({ formValues: { ...fetched.data, ...finalAcceptanceAccDetails } });
      if (!finalAcceptanceResp) return;
      const status = customeGet(finalAcceptanceResp, 'finalAcceptanceApiStatus.value', 'In-Progress')
      const errMsg = customeGet(finalAcceptanceResp, 'finalAcceptanceApiMessage.value', 'Something went wrong Please reach out any queries')
      const productType = customeGet(fetched.data, 'customer_productType.value', null);
      let reasonForReject = customeGet(fetched, 'data.RejectReasonObject.value.body.message', null) || customeGet(fetched, 'data.RejectReasonObject.value.report_error_message', null) || (customeGet(fetched, 'data.ApplicationStatus.value', 'In-Progress') !== 'In-Progress' ? customeGet(fetched, 'data.RejectReasonObject.value', null) : '');
      if (reasonForReject || status === 'Rejected') { return setIsApplicationRejected(reasonForReject || errMsg) }
      if (isDefKeyAvail && isDefKeyAvail === "CustomerApproval") {
        dispatch(getAllExistingVariable({ ...fetched.data, ...finalAcceptanceResp }))
         dispatch(finalAcceptanceData(finalAcceptanceResp))
        if (fetched.data["calculateLoanAmount"] !== undefined && fetched.data["calculateLoanAmount"].value && IsJsonString(fetched.data["calculateLoanAmount"].value)) {
          let calculateLoanAmount = JSON.parse(fetched.data["calculateLoanAmount"].value);
          let loanData = calculateLoanAmount.body;
          let calculatedLoanDsLoanAmt = JSON.parse(fetched.data.calculateLoanAmountDSResponse.value);
          calculatedLoanDsLoanAmt = calculatedLoanDsLoanAmt.body ? calculatedLoanDsLoanAmt : calculatedLoanDsLoanAmt;
          if (loanData.status.toLowerCase().trim() === "fail") {
            // message.warning();
            await dispatch(await b18failureActionCreator(loanData.message));
           
            props.history.push('/b18FailuresCase')

          } else {
            let documentUploadCOmplete = new Date().toLocaleString()
            dispatch(taskStatusStep("stepThree", { value: 1, data: documentUploadCOmplete, }));
            if (calculatedLoanDsLoanAmt && calculatedLoanDsLoanAmt.body.is_combo_available && calculatedLoanDsLoanAmt.body.is_combo_available === "True" && calculatedLoanDsLoanAmt.body.is_lap_available === "True") { dispatch(comboLoanData(calculatedLoanDsLoanAmt)); setComboLoan(true) }
            else if (loanData && loanData.is_combo_available === "True" && loanData.is_lap_available === "True") { dispatch(comboLoanData(calculateLoanAmount)); setComboLoan(true) }
            if (loanData.is_combo_available === "False" || loanData.is_lap_available === "False" || loanData.is_called_for === 'apl') {
              const validCalculateLoanAmount = loanData.is_combo_available === "False" ? 'lap_details' : productType === 'apl' ? 'apl_details' : 'combo_details';

              const { [`${validCalculateLoanAmount}`]: validLoanData, ...rest } = calculateLoanAmount.body;
              const newLapFlowData = {
                body: {
                  ...rest,
                  ...validLoanData
                }
              }
              loanData = newLapFlowData.body;
              calculateLoanAmount = newLapFlowData;
              console.log(calculateLoanAmount)
              dispatch(decodeToValue(calculateLoanAmount));

            }
            setTaskComplete(true)
            setLoanApproval(true)

          }
        } else {
          message.warning(applicationUnderProcess);
          setTaskComplete(true);
          dispatch(taskStatusStep("stepThree", { value: 0, data: '' }));
        }
      } else message.warning(applicationUnderProcess);
    } catch (error) {
      console.log(error)
    } finally {
      setButtonState({
        color: '#CC363F',
        disabled: false,
      })
    }
  };



  const language = customeGet(props, 'loginReg.selectLanguage.valueInfo.currentLanguage', null) || customeGet(props, 'loanData.existingValues.eligibilityPrefferedLanguage.value', 'English')
  // const language = props.loginReg && props.loginReg.selectLanguage && props.loginReg.selectLanguage.valueInfo &&
  //   props.loginReg.selectLanguage.valueInfo.currentLanguage ? props.loginReg.selectLanguage.valueInfo.currentLanguage : 'English';
  const { IncomeVerificationWelcome: { endingPage: { checkStatus, title, message: msg } } } = IncomeText[language];
  const { progressUpdate, Next, applicationUnderProcess } = LoanText[language]
  let pageTitle = taskComplete ? progressUpdate : title;
  return (
    <div>
      <Header title={isApplicationRejected ? 'Application Rejected' : pageTitle} phoneICon={true} />

      {isApplicationRejected ? <div className='document_container'> < KycSuccessAndFailure apiFailed={"Rejected"} message={isApplicationRejected} /> </div> :
        taskComplete ?
          <><div className='document_container' style={{ marginLeft: '15%' }}>
            <TaskCompletionSteps />
          </div>
            <div className={`button_control_wraper StatusNextHide `} style={{ justifyContent: 'space-around' }}>

              <div className={`back_button_wraper  `}>
                {" "}
                <BackButton back={() => setTaskComplete(false)} />
              </div>
              <div className={`nextArrowBtn `}>
                <Buttons
                  name={Next}
                  color={false}
                  forawardArr={true}
                  appStart={() => {
                    if (loanApproval) props.history.push("/approvedLoanCard")
                    else verifyLoan()
                  }
                  }
                />
              </div>
            </div>
          </>
          : (
            <div className="parent" >

              <div className="innerdiv">
                <div className="sencondInnerDiv">
                  <img loading='lazy' src={CircleSpinner} alt={"...loding"} />
                </div>
              </div>

              <div className="innerdiv">
                {taskComplete ? '' : <div className="thirdInnerDiv" style={{ textAlign: 'center' }}>
                  {
                    language !== 'English' ? <span style={{ maxWidth: '450px', display: 'block', margin: 'auto' }} className="spa_text">{msg}</span> :
                      <> <span className="spa_text" >Your application is being reviewed</span>
                        <br />
                        <span className="spa_text">We will send you an SMS with an update in</span>
                        <span className="spa_text">the next 24-hours</span>
                        <br />
                        <span className="spa_text">Login back in after you get the SMS to</span>
                        <span className="spa_text">continue your application</span></>}
                </div>}
                <div style={{ display: "flex", flexGrow: 1, justifyContent: "center", marginTop: "4%" }}>
                  <Button
                    type="primary"
                    shape="round"
                    style={{
                      background: buttonState.color, width: "180px", height: "40px",
                      ...(buttonState.disabled && {
                        display: 'flex',
                        justifyContent: 'space-around',
                        alignItems: 'center'
                      })

                    }}
                    onClick={verifyLoan}
                    disabled={buttonState.disabled}
                    loading={buttonState.disabled}
                  >
                    <div
                      style={{
                        display: "flex",

                        justifyContent: "center",
                      }}
                    >
                      <span style={{ color: "#FFFFFF", fontSize: "16px", letterSpacing: 0.5 }}>
                        {checkStatus}
                      </span>
                    </div>
                  </Button>
                </div>
              </div>

            </div>)}

    </div>
  );
};

const mapStateToProps = (state) => {
  return { eligilibility: state.eligibilityContainer, loginReg: state.loginReg, loanData: state.loan };
};

const mapDispatchToProps = (dispatch) => {
  return {
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
  };
};

let EndWraper = connect(mapStateToProps, mapDispatchToProps)(EndingDocumentUploadSection);

export default withRouter(EndWraper);
