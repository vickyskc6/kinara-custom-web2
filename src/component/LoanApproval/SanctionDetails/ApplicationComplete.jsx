import React, { useEffect } from "react";
import Header from "../../Helper/header/Header";
import { connect } from "react-redux";
import { withRouter } from "react-router";
import { webLastAccessedScreen } from "../../../store/actions/loginRegister";
import { Button } from "antd";
import final from "../../../assets/images/Final_Happy_Woman 1.png";
import "../../IncomeVerification/EmployeeCount/employee.css";
import "./complete.css";
import { LoanLanguageStrings } from "../../IncomeVerification/LanguageCheck";
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
const ApplicationComplete = (props) => {
  useEffect(() => {
    window.addEventListener(
      "popstate",
      (event) => {
        if (event.state) {
          //do your code here
          props.webLastAccessedScreen(props.location.pathname);

          // alert("adae")
        }
      },
      false
    );
    window.history.pushState(
      { name: "browserBack" },
      "on browser back click",
      window.location.href
    );
    window.history.pushState(
      { name: "browserBack" },
      "on browser back click",
      window.location.href
    );
  });
  useEffect(() => {
    if (props.loginReg) {
      let path = props.loginReg.webLast_accessed_screen;
      if (path !== props.location.pathname) {
        props.webLastAccessedScreen(props.location.pathname);
      }
    }
  });
  let language = LoanLanguageStrings(customeGet(props,'loginReg.selectLanguage.valueInfo.currentLanguage','English'));


  return (
    <div>
      <Header title={language['appHeader']} phoneICon={true} />
      <div className="parent finalParent">
        <div className="innerdiv">
          <div className="sencondInnerDiv">
            <img loading='lazy' src={final} alt={"...loding"} />
          </div>
        </div>
        <div className="innerdiv findInner">
          <div className="thirdInnerDiv">
            <span className="spa finalMsg">{language["congragulate"]}</span>
            <span className="spa finalMsg">{language["yourLoan"]}</span>
            <span className="spa finalMsg">{language["disbursedTo"]}</span>
            <span className="spa finalMsg">{language["oneDay"]}</span>
          </div>
          <div className="appComplete">
            <Button
              type="primary"
              shape="round"
              // className={this.props.disableButton === true ? "full" : "small"}
              style={{ background: "#CC363F", width: "180px", height: "40px" }}
              onClick={() => {
                props.history.push("/finalLoanApproval");
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <span
                  style={{
                    color: "#FFFFFF",
                    textAlign: "center",
                    lineHeight: "22px",
                    fontSize: "18px",
                  }}
                >
                  {language["ok"]}
                </span>
              </div>
            </Button>
          </div>
        </div>
      </div>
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

let ApplicationFinishWraper = connect(mapStateToProps, mapDispatchToProps)(ApplicationComplete);

export default withRouter(ApplicationFinishWraper);
