import React, { useState,useEffect } from "react";
import Header from "../../Helper/header/Header";
import { Button } from "antd";
import { connect } from "react-redux";

import { withRouter } from "react-router";
import IncomeVerificationFooter from "../../IncomeVerification/IncomeVerificationFooter";
import { webLastAccessedScreen } from "../../../store/actions/loginRegister";

import "./RegisterAadhaar.css";
import "./indexNominee.css";
import "../../IncomeVerification/index.css";

const RegisterAadhaar = (props) => {
  const [disableButton, setDisableButton] = useState(true);
  const [hideButton, setHideButton] = useState(true);

  useEffect(() => {
    if(props.loginReg){
      let path = props.loginReg.webLast_accessed_screen;
      if (path !== props.location.pathname) {
        props.webLastAccessedScreen(props.location.pathname);
      }
    }
  },[props])

  const gotoPreviousPage = () => {
    props.history.goBack();
  };
  console.log(setDisableButton, setHideButton);
  const gotoNextPage = () => {};
  return (
    <div>
      <Header title={"Udyog Aadhaar/Udyam"} phoneICon={true} />
      <div className="document_container isSliderTopTrue">
        <div
          style={{
            // padding: "1%",
            marginTop: "2%",
            display: "flex",
            flexDirection: "column",
            justifyConten: "space-between",
            width: "300px",
          }}
        >
          <span className="aadhar_reg_1_text">
            If you do not have an Udyam Registration Number, please register for it in the
            Government portal.
          </span>
          <br />
          <span className="aadhar_reg_1_text">
            Once you register, come back to this app and proceed with the application.
          </span>
        </div>
        <div style={{ marginTop: "3%",marginRight:"2%" }}>
          <Button
            type="primary"
            shape="round"
            size="large"
            style={{
              background: "#CC363F",
            }}
            onClick={() => {props.history.goBack()}}
          >
            <span style={{ color: "#FFFFFF" }}>Back</span>
          </Button>
        </div>
      </div>
      <div className="hell">
        <IncomeVerificationFooter
          hideButton={hideButton}
          // hideBackButton={true}
          disableButton={disableButton}
          gotoNextPage={gotoNextPage}
          gotoPreviousPage={gotoPreviousPage}
          footerValue={10}
        />
      </div>
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
   
    loginReg: state.loginReg,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
  };
};
let RegisterWraper = connect(mapStateToProps, mapDispatchToProps)(RegisterAadhaar);

export default withRouter(RegisterWraper);
