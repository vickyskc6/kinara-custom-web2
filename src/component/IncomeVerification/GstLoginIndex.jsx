import React, { useState, useEffect } from "react";
import Header from "../Helper/header/Header";
import { connect } from "react-redux";
import { withRouter } from "react-router";
import { Button } from "antd";
import { IncomeText } from "../../assets/languageStrings/IncomeVerification/incomeText";
import { getFormValues } from "redux-form";
import SliderStatus from "../Helper/statusBar/Slider";
import IncomeVerificationFooter from "./IncomeVerificationFooter.jsx";
import { webLastAccessedScreen } from "../../store/actions/loginRegister";
import "./GstLoginIndex.css";

const GstLoginIndex = (props) => {
  const [type, setType] = useState("");
  const [GstNumber, setGstNumber] = useState("");
  const [GstUserName, setGstUserName] = useState("");
  const [GstPassword, setGstPassword] = useState("");

  useEffect(() => {
    console.log(
      GstNumber,
      GstUserName,
      GstPassword
    )
    getWhatTypeOfLogin();
    updateStateValues();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.location, props.formValue, props.gstNumber]);

  const getWhatTypeOfLogin = () => {
    if (props.location) {
      switch (props.location.pathname) {
        case "/gstVerification/start":
          setType("gstBasedLogin");
          break;
        case "/gstVerification/otp":
          setType("otpBasedLogin");
          break;
        case "/gstVerification/dontWantAccess":
          setType("dontWantAccess");
          break;
        default:
          return null;
      }
    }
  };

  const updateStateValues = () => {
    if (props.formValue) {
      if (props.formValue.GstUserDetails) {
        if (
          props.formValue.GstUserDetails.username &&
          props.formValue.GstUserDetails.password
        ) {
          setGstUserName(props.formValue.GstUserDetails.username.value);
          setGstPassword(props.formValue.GstUserDetails.password.value);
        }
      }
    }

    if (props.gstNumber) {
      if (props.gstNumber.GstDetails) {
        if (props.gstNumber.GstDetails.Gst_Number) {
          setGstNumber(props.gstNumber.GstDetails.Gst_Number.value);
        }
      }
    }
  };

  const gotoNextPage = () => {
    switch (props.location.pathname) {
      case "/gstVerification/start":
        props.history.push({
          pathname: "/gstVerification/otp",
          params: { type: "otpBasedLogin" },
        });
        break;
      case "/gstVerification/otp":
        props.history.push("/gstVerification/uploadGstReturns");
        break;
      default:
        return null;
    }
  };

  const gotoPreviousPage = () => {
    switch (props.location.pathname) {
      case "/gstVerification/start":
        props.history.push("/gstVerification");
        break;
      case "/gstVerification/otp":
        props.history.push({
          pathname: "/gstVerification/start",
          params: { type: "gstBasedLogin" },
        });
        break;
      default:
        return null;
    }
  };

  const gstlogin = () => {
    if (type === "gstBasedLogin") {
      props.history.push("/gstloginform");
    } else if (type === "otpBasedLogin") {
      props.history.push("/otploginform");
    } else {

      
      props.history.push({
        pathname: "bankDocumentDetails/Applicant",
        getPrevPage: "/gstVerification/uploadGstReturns",
      });
      return;
    }
  };

  let languageSelection = {};
  let otherStr = {};

  if (props.loginReg !== undefined) {
    if (props.loginReg.selectLanguage.valueInfo) {
      if (props.loginReg.selectLanguage.valueInfo.currentLanguage) {
        languageSelection =
          IncomeText[props.loginReg.selectLanguage.valueInfo.currentLanguage][
          "GstLoginIndex"
          ];
        const {
          IndexBankAccount,
          GstLoginIndex,
        } = IncomeText[props.loginReg.selectLanguage.valueInfo.currentLanguage];
        languageSelection = GstLoginIndex;
        otherStr = IndexBankAccount;
      }
    }
  }

  return (
    <div>
      <Header title={languageSelection["verifyHeader"]} phoneICon={true} />
      <div className="document_container isSliderTopTrue" style={{ overflow: 'hidden auto' }}>
        <div className="status_slider_top">
          <SliderStatus step={5} value={5} />
        </div>
        <div
          className='gstLoginContainer'
          style={{
            marginTop: "2%",
            width: props.loginReg.selectLanguage.valueInfo !== undefined && props.loginReg.selectLanguage.valueInfo.currentLanguage === "Tamil" ? "380px" : "330px",
            maxHeight: "49vh",
          }}
        >

          {type === "dontWantAccess" ? <>
            <Button
              type="primary"
              shape="round"
              style={{
                background: "#CC363F",
                minWidth: "150px",
                height: "50px",
              }}
              onClick={gstlogin}
            >
              Do Not Want To Access GST Transactions
            </Button>
          </>
            : <>
              <span className="page_header">{languageSelection["submitGstReturnsToContinue"]}</span>
              <br />
              <div style={{ display: "flex", flexDirection: "column", marginTop: "4%" }}>
                {type === "gstBasedLogin" ? (
                  <span className="page_2header">
                    {languageSelection["fastestLogin"]}
                  </span>
                ) : null}
                {type === "otpBasedLogin" ? (
                  <span className="page_2header">
                    {languageSelection["enableOtpAccess"]}
                  </span>
                ) : null}

                {type === "otpBasedLogin" && (
                  <span className="link">
                    <a className="link" href="https://www.gst.gov.in/">
                      https://www.gst.gov.in/
                    </a>
                  </span>
                )}
                {type === "otpBasedLogin" && (
                  <span className="page_2header">2.{languageSelection.gstOtpLogin}</span>
                )}

              </div>

              <br />
              <div
                style={{
                  width: props.loginReg.selectLanguage.valueInfo !== undefined && props.loginReg.selectLanguage.valueInfo.currentLanguage === "Tamil" ? "310px" : "300px",
                  display: "flex",
                  justifyContent: "center",
                  // padding:"10px",
                }}
              >
                <Button
                  type="primary"
                  shape="round"
                  style={{
                    background: "#CC363F",
                    maxWidth: "180px",
                    minWidth: "150px",
                    height: "50px",
                  }}
                  onClick={gstlogin}
                >
                  {type === "gstBasedLogin" && <span className="GST_login">{languageSelection["gstLogin"]}</span>}
                  {type === "otpBasedLogin" && <span className="GST_login">{languageSelection["otpLogin"]}</span>}
                </Button>
              </div>
              <br />
              <div style={{ display: "flex", flexDirection: "column", width: props.loginReg.selectLanguage.valueInfo !== undefined && props.loginReg.selectLanguage.valueInfo.currentLanguage === "Tamil" ? "380px" : "330px", }}>
                <span className="page_header">{otherStr.impNote}</span>
                <span className="page_2header">{languageSelection["gstImportantNote1"]} </span>

                {type === "gstBasedLogin" && <span className="page_2header">{languageSelection["gstImportantNote2"]}</span>}
                {type === "otpBasedLogin" && <span className="page_2header">{languageSelection['gstUploadManually']}</span>}

              </div>
            </>}
        </div>
      </div>
      <div className="hell">
        <IncomeVerificationFooter
          hideButton={false}
          disableButton={false}
          gotoNextPage={gotoNextPage}
          gotoPreviousPage={gotoPreviousPage}
          footerValue={10}
        />
      </div>
    </div>
  );
}

const mapStateToProps = (state) => {
  return {
    formValue: getFormValues("GstUserDetails")(state),
    loginReg: state.loginReg,
    gstNumber: getFormValues("GstDetails")(state),
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
  };
};

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(GstLoginIndex));
