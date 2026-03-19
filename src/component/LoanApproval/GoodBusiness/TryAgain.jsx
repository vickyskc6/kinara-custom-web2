import React, { useEffect, useState } from "react";
import Header from "../../Helper/header/Header";
import CircleSpinner from "../../../assets/images/Call Center_Man.png";
import { webLastAccessedScreen } from "../../../store/actions/loginRegister";
import { connect } from "react-redux";
import { withRouter } from "react-router";

import { Button } from "antd";

import "../../IncomeVerification/EmployeeCount/employee.css";
const TryAgain = (props) => {
  const [errMesg,setErrMesg] = useState("")
  const [rejected,setRejected] = useState(false)
  
  
  useEffect(() => {
    let path = props.loginReg.webLast_accessed_screen;
    if (path !== props.location.pathname) {

      props.webLastAccessedScreen(props.location.pathname);
    
  };

    if(props.location && props.location.params && props.location.params.type && props.location.params.rejected === false){
      setErrMesg(props.location.params.type)
      setRejected(props.location.params.rejected)
    }
  },[props]);
  return (
    <div>
      <Header title={"Application Review"} phoneICon={true} />

      <div className="parent">
        <div className="innerdiv">
          <div className="sencondInnerDiv">
            <img loading='lazy' src={CircleSpinner} alt={"...loding"} />
          </div>
        </div>

        <div className="innerdiv">
          <div className="thirdInnerDiv">
            <span className="spa_text">
              {errMesg &&errMesg !== ""
                ? errMesg
                : "Your application is being reviewed"}
            </span>
            <br />
          </div>
          {rejected === false ? (
            <div
              style={{ display: "flex", flexGrow: 1, justifyContent: "center", marginTop: "4%" }}
            >
              <Button
                type="primary"
                shape="round"
                style={{ background: "#CC363F", width: "180px", height: "40px" }}
                onClick={() => {props.history.push("/goodBusiness")}}
              >
                <div
                  style={{
                    display: "flex",

                    justifyContent: "center",
                  }}
                >
                  <span style={{ color: "#FFFFFF", fontSize: "16px", letterSpacing: 0.5 }}>
                    Try Again
                  </span>
                </div>
              </Button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    //reducer props to state
    loginReg: state.loginReg,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
  };
};

let EndWrapers = connect(mapStateToProps, mapDispatchToProps)(TryAgain);

export default withRouter(EndWrapers);
