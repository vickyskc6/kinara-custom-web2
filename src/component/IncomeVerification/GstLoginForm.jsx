import React, { Component } from "react";
import { Button } from "antd";
import Header from "../Helper/header/Header";
import { connect } from "react-redux";
import { withRouter } from "react-router";
import { serviceApi } from "../../baseUrl/baseUrl";
import IncomeVerificationFooter from "./IncomeVerificationFooter.jsx";
import SliderStatus from "../Helper/statusBar/Slider";
import { getGstRespone } from "../../store/actions/IncomeVerificationActionCreator.jsx";
import { webLastAccessedScreen } from "../../store/actions/loginRegister";

import {
  FormSection,
  getFormValues,
  reduxForm,
  Field,
  //   getFormSyncErrors,
  //   isValid
} from "redux-form";
import Modal from "react-modal";
import Card from "./Helper/Card.jsx";
import { gstBasedLogin } from "../../constant/Api";
import { TextBox } from "../Helper/form/antdRf/antdRF";
import {
  required,
  //   minLength6,
  minLength4,
} from "../Helper/form/Validation/Validate";
import { processVariableUpdate } from "../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
import { allShotUpdateVariable } from '../../store/actions/IncomeVerificationActionCreator'
import "./OtpLoginForm.css";
import { LanguageCheck } from "./LanguageCheck";
export class GstLoginForm extends Component {

  constructor(props) {
    super(props);
    this.state = {
      hideButton: true,
      disableButton: false,
      GstNumber: "",
      GstUserName: "",
      GstPassword: "",
      openLoadModal: false,
      loading: false,
      modalOpen: false,
    };

  }

  componentDidMount() {

    if (this.props.gstNumber) {
      if (this.props.gstNumber.GstDetails) {
        if (this.props.gstNumber.GstDetails.Gst_Number) {
          this.setState({
            GstNumber: this.props.gstNumber.GstDetails.Gst_Number.value,
          });
        }
      }
    }
    if (this.props.formValue) {
      if (this.props.formValue.GstUserDetails) {
        if (
          this.props.formValue.GstUserDetails.username &&
          this.props.formValue.GstUserDetails.password
        ) {
          this.setState({
            GstUserName: this.props.formValue.GstUserDetails.username.value,
            GstPassword: this.props.formValue.GstUserDetails.password.value,
          });
        }
      }
    }
  }

  componentDidUpdate(prevProps) {
    if (prevProps.formValue !== this.props.formValue) {
      this.props.webLastAccessedScreen(this.props.location.pathname);
      if (this.props.formValue.GstUserDetails) {
        if (
          this.props.formValue.GstUserDetails.username &&
          this.props.formValue.GstUserDetails.password
        ) {
          this.setState({
            GstUserName: this.props.formValue.GstUserDetails.username.value,
            GstPassword: this.props.formValue.GstUserDetails.password.value,
          });
        }
      }
    }
  }



  gotoPreviousPage = () => {
    switch (this.props.location.pathname) {
      case "/gstloginform":
        this.props.history.push("/gstVerification/start");
        break;
      default:
        return null;
    }
  };
  gotoNextPage = () => { };


  populateFieldPopulator = async (key, type, value) => {

    await this.props.allShotUpdateVariable({ processVarName: key, type: type, value: value });
  };

  makeCallOnProcessUpdateVariables = (value) => {
    if (this.props.loginReg) {
      if (this.props.loginReg.instanceID !== "" && this.props.loginReg.data !== "") {
        this.setState({
          modalOpen: true,
        });
        if (value === true) {
          let valueOfGst = this.state.GstNumber === "" ? "NO" : "YES";
          let gstLoginType = this.props.location.pathname === "/gstloginform" ? "LOGIN" : "";
          this.populateFieldPopulator("haveGst", "String", valueOfGst)
          this.populateFieldPopulator("GSTAccessType", "String", gstLoginType)
          this.populateFieldPopulator("GSTUserName", "String", this.state.GstUserName)
          this.populateFieldPopulator("GSTUserPassword", "String", this.state.GstPassword)
          this.populateFieldPopulator("GSTNumber", "String", this.state.GstNumber)
          processVariableUpdate(this.props.loginReg.instanceID, "haveGst", valueOfGst, this.props.loginReg.data);

          processVariableUpdate(this.props.loginReg.instanceID, "GSTAccessType", gstLoginType, this.props.loginReg.data);

          processVariableUpdate(this.props.loginReg.instanceID, "GSTUserName", this.state.GstUserName, this.props.loginReg.data);

          processVariableUpdate(this.props.loginReg.instanceID, "GSTUserPassword", this.state.GstPassword, this.props.loginReg.data);

          processVariableUpdate(this.props.loginReg.instanceID, "GSTNumber", this.state.GstNumber, this.props.loginReg.data);

        } else if (value === false) {
          let valueOfGst = this.state.GstNumber === "" ? "NO" : "YES";
          let gstLoginType = this.props.location.pathname === "/gstloginform" ? "LOGIN" : "";
          this.populateFieldPopulator("haveGst", "String", valueOfGst)
          this.populateFieldPopulator("GSTAccessType", "String", gstLoginType)
          this.populateFieldPopulator("GSTUserName", "String", this.state.GstUserName)
          this.populateFieldPopulator("GSTUserPassword", "String", this.state.GstPassword)
          this.populateFieldPopulator("GSTNumber", "String", this.state.GstNumber)
          this.populateFieldPopulator("manual_GSTInfoCheck", "Boolean", true)
          processVariableUpdate(this.props.loginReg.instanceID, "haveGst", valueOfGst, this.props.loginReg.data);

          processVariableUpdate(this.props.loginReg.instanceID, "GSTAccessType", gstLoginType, this.props.loginReg.data);

          processVariableUpdate(this.props.loginReg.instanceID, "GSTUserName", this.state.GstUserName, this.props.loginReg.data);

          processVariableUpdate(this.props.loginReg.instanceID, "GSTUserPassword", this.state.GstPassword, this.props.loginReg.data);

          processVariableUpdate(this.props.loginReg.instanceID, "GSTNumber", this.state.GstNumber, this.props.loginReg.data);

          processVariableUpdate(this.props.loginReg.instanceID, "manual_GSTInfoCheck", true, this.props.loginReg.data,'Boolean');

        }
      }
    }
  };

  gstbasedlogin = async () => {
    try {
      let gstUserData = {
        username: this.state.GstUserName,
        password: this.state.GstPassword,
        gstin: this.state.GstNumber,
      };
      if (Object.values(gstUserData).length) {
        this.setState({ openLoadModal: true, loading: true });
      }

      let gstbaseLogin = await serviceApi({
        method: "post",
        url: `${gstBasedLogin}`,
        data: gstUserData,
      });
      if (gstbaseLogin) {
        if (gstbaseLogin.data) {
          this.props.getGstRespone(gstbaseLogin.data);
          if (gstbaseLogin.data.status === true) {
            this.makeCallOnProcessUpdateVariables(true);
            this.setState({ loading: false });
          } else if (gstbaseLogin.data.status === false) {
            this.makeCallOnProcessUpdateVariables(false);
            this.setState({ loading: false });
          }
        }
      }
    } catch (error) {
      console.error(error.message);
    }
  };
  render() {
    let language = LanguageCheck(this.props.loginReg,"GstLoginIndex");

    return (
      <div>
        <Header title={language["gstLogin"]} phoneICon={true} />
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
              <FormSection name="GstUserDetails">
                <Field
                  type="text"
                  component={TextBox}
                  placeholder="Enter here"
                  labelOne={language["username"]}
                  name="username"
                  validate={[required, minLength4]}
                  minLength={5}
                  maxLength={40}
                />
                <Field
                  type="text"
                  component={TextBox}
                  placeholder="Enter here"
                  labelOne={language['password']}
                  name="password"
                  validate={[required, minLength4]}
                  minLength={4}
                  maxLength={40}
                />
              </FormSection>
            </form>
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
              onClick={this.gstbasedlogin}
            >
              <span style={{ color: "#FFFFFF" }}>{language['gstLogin']}</span>
            </Button>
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

        <Modal isOpen={this.state.openLoadModal} contentLabel="" className="Modal">
          <div className="children">
            <Card load={this.state.loading} currentScreen={"GST"} />
          </div>
        </Modal>
        {/* {!this.state.modalOpen ? "" : <ModalWindow  closeModal={() => console.log("modal open")}  spinner={<Spinner />}>{""}</ModalWindow>} */}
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
    incomeVerification: state.incomeVerification,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    getGstRespone: (data) => dispatch(getGstRespone(data)),
    allShotUpdateVariable: data => dispatch(allShotUpdateVariable(data)),
    webLastAccessedScreen: data => dispatch(webLastAccessedScreen(data))
  };
};

let gstUserDetailsWraper = connect(mapStateToProps, mapDispatchToProps)(GstLoginForm);

//redux form
const loginGstUserWraper = reduxForm({
  form: "GstUserDetails",
  destroyOnUnmount: false,
})(gstUserDetailsWraper);
export default withRouter(loginGstUserWraper);
