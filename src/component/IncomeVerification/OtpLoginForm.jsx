import React, { Component } from "react";
import { Button } from "antd";
import Header from "../Helper/header/Header";
import { connect } from "react-redux";
import { withRouter } from "react-router";
import OtpInput from "react-otp-input";
import { serviceApi } from "../../baseUrl/baseUrl";
import Modal from "react-modal";
import IncomeVerificationFooter from "./IncomeVerificationFooter.jsx";
import { otpBasedLogin } from "../../constant/Api";
import {
  FormSection,
  getFormValues,
  reduxForm,
  Field,
  //   getFormSyncErrors,
  //   isValid
} from "redux-form";
import { TextBox } from "../Helper/form/antdRf/antdRF";

import {
  required,
  //   minLength6,
  minLength4,
} from "../Helper/form/Validation/Validate";
import Card from "./Helper/Card.jsx";
import SliderStatus from "../Helper/statusBar/Slider";
import { processVariableUpdate } from "../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
// import { getFormValues } from "redux-form";
import {allShotUpdateVariable} from '../../store/actions/IncomeVerificationActionCreator'
import { LanguageCheck } from "./LanguageCheck";

import "./OtpLoginForm.css";


export class OtpLoginForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hideButton: true,
      disableButton: false,
      otpBasedValue: "",
      modalOpen: false,
      loading: false,
      GstIn: "",
      GstUserName:""
    };
  }
  componentDidMount() {
    if (this.props.gstNumber) {
      if (this.props.gstNumber.GstDetails) {
        if (this.props.gstNumber.GstDetails.Gst_Number) {
          this.setState({
            GstIn: this.props.gstNumber.GstDetails.Gst_Number.value,
          });
        }
      }
    }
  }

  componentDidUpdate(prevProps){
    if (prevProps.otpUserName !== this.props.otpUserName) {
      console.log(this.props.otpUserName)
      if (this.props.otpUserName.GstOtpDetails) {
        if (
          this.props.otpUserName.GstOtpDetails['gst-otp-username']
        ) {
          console.log(this.props.otpUserName.GstOtpDetails['gst-otp-username'])
          this.setState({
            GstUserName: this.props.otpUserName.GstOtpDetails['gst-otp-username'].value,
          });
        }
      }
    }
  }

  gotoPreviousPage = () => {
    switch (this.props.location.pathname) {
      case "/otploginform":
        this.props.history.push({
          pathname: "/gstVerification/otp",
          params: { type: "otpBasedLogin" },
        });
        break;
      default:
        return null;
    }
  };
  gotoNextPage = () => {};
  updateOtp = (otp) => {
    this.setState({
      otpBasedValue: otp,
    });
  };
  populateFieldPopulator = (key, type, value) => {
    this.props.allShotUpdateVariable({ processVarName: key, type: type, value: value });
  };

  makeCallOnOtpProcessUpdateVariables = async(value) => {
    if (this.props.loginReg) {
      if (this.props.loginReg.instanceID !== "" && this.props.loginReg.data !== "") {
        if(value === true){
          let valueOfOtp = this.state.otpBasedValue === "" ? "NO" : "YES";
          let LoginType = this.props.location.pathname === "/otploginform" ? "OTP" : "";
          processVariableUpdate(
            this.props.loginReg.instanceID,
            "haveGst",
            valueOfOtp,
            this.props.loginReg.data
          );
          await this.populateFieldPopulator("haveGst","String",valueOfOtp)
          processVariableUpdate(
            this.props.loginReg.instanceID,
            "GSTAccessType",
            LoginType,
            this.props.loginReg.data
          );
          await this.populateFieldPopulator("GSTAccessType","String",LoginType)
          processVariableUpdate(
            this.props.loginReg.instanceID,
            "GSTNumber",
            this.state.GstIn,
            this.props.loginReg.data
          );
          await this.populateFieldPopulator("GSTNumber","String",this.state.GstIn)
          processVariableUpdate(
            this.props.loginReg.instanceID,
            "GSTOtpType_OTP",
            this.state.otpBasedValue,
            this.props.loginReg.data
          );
          await this.populateFieldPopulator("GSTOtpType_OTP","String",this.state.otpBasedValue,)
        }else{
          let valueOfOtp = this.state.otpBasedValue === "" ? "NO" : "YES";
          let LoginType = this.props.location.pathname === "/otploginform" ? "OTP" : "";
          processVariableUpdate(
            this.props.loginReg.instanceID,
            "haveGst",
            valueOfOtp,
            this.props.loginReg.data
          );
          await this.populateFieldPopulator("haveGst","String",valueOfOtp)
          processVariableUpdate(
            this.props.loginReg.instanceID,
            "GSTAccessType",
            LoginType,
            this.props.loginReg.data
          );
          await this.populateFieldPopulator("GSTAccessType","String",LoginType)
          processVariableUpdate(
            this.props.loginReg.instanceID,
            "GSTNumber",
            this.state.GstIn,
            this.props.loginReg.data
          );
          await this.populateFieldPopulator("GSTNumber","String",this.state.GstIn)
          processVariableUpdate(
            this.props.loginReg.instanceID,
            "GSTUserName",
            this.state.GstUserName,
            this.props.loginReg.data
          );
          processVariableUpdate(
            this.props.loginReg.instanceID,
            "GSTOtpType_OTP",
            this.state.otpBasedValue,
            this.props.loginReg.data
          );
          await this.populateFieldPopulator("GSTOtpType_OTP","String",this.state.otpBasedValue,)
        }
       
      }
    }
  };

  otpAuthorize = async () => {
    try {
      let otpUserData = {
        otp: this.state.otpBasedValue,
        gstin: this.state.GstIn,
      };
      if (Object.values(otpUserData).length) {
        this.setState({ modalOpen: true, loading: true });
      }
      let otpbaseLogin = await serviceApi({
        method: "post",
        url: `${otpBasedLogin}`,
        data: otpUserData,
      });
      if (otpbaseLogin) {
        if (otpbaseLogin.data) {
          if (otpbaseLogin.data.status === true) {
            this.makeCallOnOtpProcessUpdateVariables(true);

            this.setState({ loading: false });
          } else if (otpbaseLogin.data.status === false) {
            this.makeCallOnOtpProcessUpdateVariables(false);

            this.setState({ loading: false });
          }
        }
      }
    } catch (error) {
      console.error(error.message);
    }
    this.setState({
      modalOpen: true,
    });
  };
  render() {
    let language = LanguageCheck(this.props.loginReg,"GstLoginIndex");

    return (
      <div>
        <Header title={language['otpLogin']} phoneICon={true} />
        <div className="document_container isSliderTopTrue">
          <div className="status_slider_top">
            <SliderStatus step={5} value={5} />
          </div>
          <div
            style={{
              marginTop: "3%",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              width: "286px",
            }}
          >
            <form style={{ margin: "auto" }}>
              <FormSection name="GstOtpDetails">
                <Field
                  type="text"
                  component={TextBox}
                  placeholder="Enter here"
                  labelOne={language["username"]}
                  name="gst-otp-username"
                  validate={[required, minLength4]}
                  minLength={5}
                  maxLength={40}
                />
                
              </FormSection>
            </form>
            <div className="otp_container">
              <OtpInput
                value={this.state.otpBasedValue}
                onChange={this.updateOtp}
                numInputs={4}
                separator={<span>{}</span>}
                containerStyle={"library_input"}
                inputStyle={`input_txt otp  `}
                isInputNum={true}
                shouldAutoFocus={true}
              />
            </div>
            <div
              style={{
                marginTop: "3%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: "286px",
              }}
            >
              <Button
                type="primary"
                shape="round"
                size={"large"}
                style={{ background: "#CC363F" }}
                onClick={this.otpAuthorize}
                disabled = {this.state.otpBasedValue.length < 4 ? true : false}
              >
                <span style={{ color: "#FFFFFF" }}>{language['otpLogin']}</span>
              </Button>
            </div>
          </div>
        </div>
        <div className="hell">
          <IncomeVerificationFooter
            hideButton={this.state.hideButton}
            disableButton={this.state.disableButton}
            gotoNextPage={this.gotoNextPage}
            gotoPreviousPage={this.gotoPreviousPage}
            footerValue={15}
          />
        </div>

        <Modal isOpen={this.state.modalOpen} contentLabel="" className="Modal">
          <div className="children">
            <Card load={this.state.loading} currentScreen={"OTP"} />
          </div>
        </Modal>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    //reducer props to state
    formValue: getFormValues("GstUserDetails")(state),
    loginReg: state.loginReg,
    gstNumber: getFormValues("GstDetails")(state),
    otpUserName:getFormValues("GstOtpDetails")(state)
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    allShotUpdateVariable:data => dispatch(allShotUpdateVariable(data))
    //   gstBasedLogin: data => dispatch(GstLogin(data))
  };
};


let otpDetailsWraper = connect(mapStateToProps, mapDispatchToProps)(OtpLoginForm);

const otpGstUserWraper = reduxForm({
  form: "GstOtpDetails",
  destroyOnUnmount: false,
})(otpDetailsWraper);



export default withRouter(otpGstUserWraper);
