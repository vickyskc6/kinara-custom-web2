import React, { useState, useEffect } from "react";
import Header from "../../Helper/header/Header";
import { Button } from "antd";
import CircleSpinner from "../../../assets/images/Call Center_Man.png";
import "../../IncomeVerification/EmployeeCount/employee.css";
import { connect, useDispatch } from "react-redux";
import Modal from "react-modal";
import { message } from "antd";

import spinner from "../../../assets/images/loading.gif";

import { webLastAccessedScreen } from "../../../store/actions/loginRegister";
import { api } from "../../../baseUrl/baseUrl";
import { getAllValuesForParticularInstance, getCurrentTask } from "../../../constant/Api";
import { IsJsonString, getAllExistingVariable } from "../../../store/actions/loanApprovalActionCreator";
import { IncomeText } from '../../../assets/languageStrings/IncomeVerification/incomeText';
import { customeGet } from '../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant'
const TenureEnd = (props) => {
  const [Open, setOpen] = useState(false);
  // const [hidebutton,setHideButton] = useState(false)
  useEffect(() => {
    let path = props.loginReg.webLast_accessed_screen;
    if (path !== props.location.pathname) {
      props.webLastAccessedScreen(props.location.pathname);
    }
  }, [props]);
  const dispatch = useDispatch()

  const verifyD19Loan = async () => {
    setOpen(true)
    let data = await props.loginReg;
    if (data.setInstanceIdFromLink !== "" || data.instanceID !== "") {
      let fetched = await api.get(`${getAllValuesForParticularInstance(data.setInstanceIdFromLink)}`);
      let getTask = await api.get(getCurrentTask(data.setInstanceIdFromLink));
      if (getTask.data[0] && getTask.data[0].taskDefinitionKey !== undefined && getTask.data[0].taskDefinitionKey === "CustomerApproval") {
        if (
          fetched.data &&
          fetched.data["calculateLoanAmountDSResponse"] !== undefined &&
          fetched.data["calculateLoanAmountDSResponse"].value &&
          IsJsonString(fetched.data["calculateLoanAmountDSResponse"].value)
        ) {
          dispatch(getAllExistingVariable(fetched.data))
          setOpen(false)
          let calculateLoanAmount = JSON.parse(fetched.data["calculateLoanAmountDSResponse"].value);
          let loanData = calculateLoanAmount.body;
          if (loanData.status.toLowerCase().trim() === "fail") {
            message.warning("Please Wait your Application is under process");

          } else if (loanData.status.toLowerCase().trim() === "success") {

            // const loanArr = fetched.data.loanAmountArray && fetched.data.loanAmountArray.value
            // const loanAmountArray = loanArr && IsJsonString(loanArr) ? JSON.parse(loanArr) : loanArr;
            // loanAmountArray.push(cardValues.loan_amount);
            // let uniq = [...new Set(loanAmountArray)];

            props.history.push("/approvedLoanCard");
          }
        } else {
          setOpen(false)
          message.warning("Please Wait your Application is under process");

        }
      } else message.warning("Your application has been completed")



    }
    setOpen(false)
  };
  const language = customeGet(props.loginReg, 'selectLanguage.valueInfo.currentLanguage', 'English');
  const { IncomeVerificationWelcome: { endingPage: { checkStatus, title, message: msg } } } = IncomeText[language];

  return (
    <div>
      <Header title={title} phoneICon={true} />
      <div className="parent">
        <div className="innerdiv">
          <div className="sencondInnerDiv">
            <img loading='lazy' src={CircleSpinner} alt={"...loding"} />
          </div>
        </div>

        <div className="innerdiv">
          <div className="thirdInnerDiv">
            {language !== 'English' ? <span style={{ maxWidth: '450px', display: 'block', margin: 'auto' }} className="spa_text">{msg}</span> :

              <>
                <span className="spa_text">Your application is being reviewed</span>
                <br />
                <span className="spa_text">We will send you an SMS with an update in</span>
                <span className="spa_text">the next 24-hours</span>
                <br />
                <span className="spa_text">Log back in after you get the SMS to</span>
                <span className="spa_text">continue your application</span>
              </>
            }
          </div>

          <div style={{ display: "flex", flexGrow: 1, justifyContent: "center", marginTop: "4%" }}>
            <Button
              type="primary"
              shape="round"
              style={{ background: "#CC363F", width: "180px", height: "40px" }}
              onClick={verifyD19Loan}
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
      </div>
      <Modal isOpen={Open} contentLabel="" className="Modal">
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
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    loan: state.loan,
    loginReg: state.loginReg,
  };
};
const mapDispatchToProps = (dispatch) => {
  return {
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
  };
};

let TenureEndWrapper = connect(mapStateToProps, mapDispatchToProps)(TenureEnd);

export default TenureEndWrapper;
