import React, { Component } from "react";
import { withRouter } from "react-router";
import Header from "../Helper/header/Header";
import { connect } from "react-redux";
import { TextBox } from "../Helper/form/antdRf/antdRF";
import { emailAuthentication, getCurrentTask, pushDataDW } from "../../constant/Api";
import { message } from "antd";
import { api, serviceApi } from "../../baseUrl/baseUrl";
import {
  mainEmailVerified,
  coEmailVerified,
  getTaskForIndexLoanApproval,
} from "../../store/actions/loanApprovalActionCreator";
import { allProcessVarUpdateHandler } from "../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import { required, email } from "../Helper/form/Validation/Validate";
import { reduxForm, Field, FormSection, getFormValues, getFormSyncErrors } from "redux-form";
import IncomeVerificationFooter from "../IncomeVerification/IncomeVerificationFooter";
import { webLastAccessedScreen } from "../../store/actions/loginRegister";
import {
  loanApprovalProcessVarUpdate,
  // IsJsonString,
} from "../../store/actions/loanApprovalActionCreator.js";
import Modal from "react-modal";
import { LoanLanguageStrings } from "../IncomeVerification/LanguageCheck";
import spinner from "../../assets/images/loading.gif";
import "../IncomeVerification/index.css";
import "./MainCoEmail.css";
import { perdixStatusCall } from './Nominee/existingCustomerStop'
import { sectionpopulatore } from '../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection';
import { customeGet } from '../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant';
import { globalCurrentStage } from '../../store/actions/loginRegister'

class MainCoEmail extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hideButton: false,
      disableButton: true,
      coAppEmailAddress: "",
      mainEmail: "",
      coEmail: "",
      typingMainTimeout: 0,
      typingCoTimeout: 0,
      mainResult: null,
      coResult: null,
      open: false,
      isValidEmail: ''
    };
  }
  componentDidMount() {
    if (this.props.formSyncError && this.props.formSyncError['mainCoEmail'] && (this.props.formSyncError['mainCoEmail']['mainApplicantEmail'] || this.props.formSyncError['mainCoEmail']['coApplicantEmail'])) {
      this.setState({ isValidEmail: false })
    } else this.setState({ isValidEmail: true })
    window.addEventListener('popstate', (event) => {
      if (event.state) {
        //do your code here
        this.props.webLastAccessedScreen(this.props.location.pathname);

        // alert("adae")
      }
    }, false);
    window.history.pushState({ name: "browserBack" }, "on browser back click", window.location.href);
    window.history.pushState({ name: "browserBack" }, "on browser back click", window.location.href);
    if (this.props.loginReg) {
      let path = this.props.loginReg.webLast_accessed_screen;
      if (path !== this.props.location.pathname) {
        this.props.webLastAccessedScreen(this.props.location.pathname);
      }
    }

    this.getEmailValues();

    if (this.props.mainCoEmail !== undefined) {
      if (this.props.mainCoEmail.mainCoEmail !== undefined) {
        if (
          this.props.mainCoEmail.mainCoEmail.mainApplicantEmail !== undefined &&
          this.props.mainCoEmail.mainCoEmail.coApplicantEmail !== undefined
        ) {
          if (
            this.props.mainCoEmail.mainCoEmail.mainApplicantEmail.value !== "" &&
            this.props.mainCoEmail.mainCoEmail.coApplicantEmail.value !== ""
          ) {
            this.setState({
              disableButton: false,
            });
          } else if (
            this.props.mainCoEmail.mainCoEmail.mainApplicantEmail.value === "" ||
            this.props.mainCoEmail.mainCoEmail.coApplicantEmail.value === ""
          ) {
            this.setState({
              disableButton: true,
            });
          }
        } else {
          this.setState({
            disableButton: true,
          });
        }
      }
    }
  }

  componentWillUnmount() {
    window.addEventListener('popstate', (event) => {
      if (event.state) {
        //do your code here
        this.props.history.push("/mainCoEmail")
        // this.props.webLastAccessedScreen(this.props.location.pathname);

        // alert("adae")
      }
    }, false);
    window.history.pushState({ name: "browserBack" }, "on browser back click", window.location.href);
    window.history.pushState({ name: "browserBack" }, "on browser back click", window.location.href);
  }
  getEmailValues = () => {
    let data = {};
    if (this.props.mainCoEmail === undefined) {
      this.props.initialize({ mainCoEmail: {} });
    } else {
      if (this.props.mainCoEmail['mainCoEmail']['mainApplicantEmail']) {
        data = {
          mainApplicantEmail: {
            type: 'String',
            value: this.props.mainCoEmail['mainCoEmail']['mainApplicantEmail']['value'],
            valueInfo: {}
          }
        }
        sectionpopulatore(" ", data, this.props);
      }
      if (this.props.mainCoEmail['mainCoEmail']['coApplicantEmail']) {
        data = {

          coApplicantEmail: {
            type: 'String',
            value: this.props.mainCoEmail['mainCoEmail']['coApplicantEmail']['value'],
            valueInfo: {}
          }
        }
        sectionpopulatore(" ", data, this.props);
        this.props.change("mainCoEmail", data);

      }
    }
    if (this.props.loan !== undefined) {
      if (this.props.loan.existingValues !== undefined) {
        if (
          this.props.loan.existingValues.businessRegistered.value === 'LC001') {
          if (this.props.loan.existingValues.CoApp_Family_emailAddress !== undefined) {
            if (this.props.loan.existingValues.CoApp_Family_emailAddress.value !== "") {
              this.verifyEmail(this.props.loan.existingValues.CoApp_Family_emailAddress.value, "co");

              data = {
                coApplicantEmail: {
                  ...data,
                  type: "string",
                  value: this.props.loan.existingValues.CoApp_Family_emailAddress.value,
                  valueInfo: {},
                },
              };
              this.props.change("mainCoEmail", data);

            }
          }
          if (this.props.loan.existingValues.emailAddress !== undefined) {
            if (this.props.loan.existingValues.emailAddress.value !== "") {
              this.verifyEmail(this.props.loan.existingValues.emailAddress.value, "main");
              data = {
                ...data,
                mainApplicantEmail: {
                  type: "string",
                  value: this.props.loan.existingValues.emailAddress.value,
                  valueInfo: {},
                },
              };
              this.props.change("mainCoEmail", data);

            }
          }

        } else {
          if (this.props.loan.existingValues.CoApp1_emailAddress !== undefined) {
            if (this.props.loan.existingValues.CoApp1_emailAddress.value !== "") {
              this.verifyEmail(this.props.loan.existingValues.CoApp1_emailAddress.value, "co");
              data = {
                coApplicantEmail: {
                  type: "string",
                  value: this.props.loan.existingValues.CoApp1_emailAddress.value,
                  valueInfo: {},
                },
              };
              this.props.change("mainCoEmail", data);

            }
          }
          if (this.props.loan.existingValues.emailAddress !== undefined) {
            if (this.props.loan.existingValues.emailAddress.value !== "") {
              this.verifyEmail(this.props.loan.existingValues.emailAddress.value, "main");
              data = {
                ...data,
                mainApplicantEmail: {
                  type: "string",
                  value: this.props.loan.existingValues.emailAddress.value,
                  valueInfo: {},
                },
              };
              this.props.change("mainCoEmail", data);

            }
          }
        }
      }
    }
  };

  populateFieldPopulator = (key, type, value) => {
    this.props.loanApprovalProcessVarUpdate({ processVarName: key, type: type, value: value });
  };

  verifyEmail = async (email, type) => {
    let typedEmail = {
      email: email,
    };
    // typedEmail['data'] = email;
    this.setState({ open: true, });
    let checkEmail = await serviceApi({
      url: emailAuthentication,
      method: "post",
      data: typedEmail,
    });
    if (checkEmail.data !== undefined) {
      this.setState({ open: false, });
      if (type === "main") {
        this.props.mainEmailVerified(checkEmail);
        this.setState({
          mainResult: checkEmail.data.isValid,
        });

      } else if (type === "co") {
        this.props.coEmailVerified(checkEmail);
        this.setState({
          coResult: checkEmail.data.isValid,
        });

      }
    }
  };
  async componentDidUpdate(prevProps, prevState) {
    if (prevProps.loan !== this.props.loan) {
      if (this.props.loan.mainEmailVerified !== "" && this.props.loan.mainEmailVerified !== "") {
        window.addEventListener('popstate', (event) => {
          if (event.state) {
            //do your code here
            console.log(event, "second");
            this.props.webLastAccessedScreen(this.props.location.pathname);

            // alert("adae")
          }
        }, false);
        window.history.pushState({ name: "browserBack" }, "on browser back click", window.location.href);
        window.history.pushState({ name: "browserBack" }, "on browser back click", window.location.href);
        if (
          (this.props.loan.mainEmailVerified === true ||
            this.props.loan.mainEmailVerified === "accept-all") &&
          (this.props.loan.coEmailVerified === true ||
            this.props.loan.coEmailVerified === "accept-all")
        ) {
          this.setState({
            mainResult: this.props.loan.mainEmailVerified,
            coResult: this.props.loan.coEmailVerified,
            disableButton: false,
          });
        } else {
          if (this.props.loan.mainEmailVerified === false) {
            message.warning("Main Applicant Email Address is not Valid");
          } else if (this.props.loan.coEmailVerified === false) {
            message.warning("Co-Applicant Email Address is not Valid");
          }
          this.setState({
            mainResult: this.props.loan.mainEmailVerified,
            coResult: this.props.loan.coEmailVerified,
            disableButton: true,
          });
        }
      } else {
        this.setState({
          disableButton: true,
        });
      }
    }
    // if (this.state.mainEmail && this.state.coEmail) {
    //   await this.verifyEmail(this.state.mainEmail, "main");
    //   await this.verifyEmail(this.state.coEmail, "co")

    // }

  }
  gotoPreviousPage = () => {
    switch (this.props.location.pathname) {
      case "/mainCoEmail":
        this.props.history.goBack();
        break;
      default:
        return null;
    }
  };
  gotoNextPage = async () => {
    switch (this.props.location.pathname) {
      case "/mainCoEmail":
        await this.populateFieldPopulator("emailAddress", "String", this.state.mainEmail);
        // let data = await this.props.loan.processVariableUpdateList;
        const existingData = this.props.loan.existingValues;
        const forCloseData = customeGet(this.props.loan.existingValues, `ExistingCust_foreclose_Details`, null);
        if (existingData.ExistingCust_rel_Details && forCloseData) {
          // const { application_Id, ExistingCust_rel_Details } = existingData;
          // const panCardNumber = JSON.parse(ExistingCust_rel_Details.value)
          const flowType = customeGet(this.props.loan.existingValues, `customer_productType.value`, null);
          let stlFlow = flowType === 'stl' ? true : false;
          const perduxResp = !stlFlow ? await perdixStatusCall(forCloseData) : false;
          if (perduxResp === 'apiFailed') message.info('Something went please try again');
          if (perduxResp === true) {
            this.props.history.push('/perdixStatus');
            window.addEventListener("popstate", () => { this.props.history.go(1); });
            window.history.pushState(null, '', window.location.href);
            window.history.pushState(null, '', window.location.href);
            return;
          }

        }
        const flowType = customeGet(this.props.loan.existingValues, `customer_productType.value`, null);
        const baseVariable = flowType === 'lap' || flowType === 'combo' ? 'CoApp1' : this.props.loan.existingValues.businessRegistered.value === 'LC001' ? 'CoApp_Family' : 'CoApp1';
        this.props.globalCurrentStage("Pre-Disbursement Questions");
        if (this.props.loan.existingValues.businessRegistered.value === 'LC001') {
          await this.populateFieldPopulator(`${baseVariable}_emailAddress`, "String", this.state.coEmail);
          await this.populateFieldPopulator("currentTask", "String", `Pre-Disbursement Questions`);
          await this.populateFieldPopulator("currentStage", "String", `Pre-Disbursement Questions`);
          await this.populateFieldPopulator("lastUpdatedTime", "String", new Date().toISOString());
        } else {
          await this.populateFieldPopulator(`${baseVariable}_emailAddress`, "String", this.state.coEmail);
          await this.populateFieldPopulator("currentTask", "String", `Pre-Disbursement Questions`);
          await this.populateFieldPopulator("currentStage", "String", `Pre-Disbursement Questions`);
          await this.populateFieldPopulator("lastUpdatedTime", "String", new Date().toISOString());
        }

        let allValue = await JSON.parse(JSON.stringify(this.props.loan.processVariableUpdateList));
        delete allValue.businessType;
        delete allValue.sector;
        delete allValue.subsector;
        const allUpdated = await allProcessVarUpdateHandler(this.props.loginReg.setInstanceIdFromLink, allValue);
        serviceApi.post(pushDataDW, { ...allValue, ...this.props.loan.existingValues });
        // if(true)return this.props.history.push("/nomineeDetails")
        if (allUpdated === true) {
          if (this.props.loginReg !== undefined) {
            let getTask = await api.get(getCurrentTask(this.props.loginReg.setInstanceIdFromLink));

            if (getTask.status === 200) {
              this.props.getTaskForIndexLoanApproval(getTask.data);
            }
          }
          this.props.history.push("/nomineeDetails");
        } else message.warning('Something went wrong, please try again');


        break;
      default:
        return null;
    }
  };
  handleMainEmail = (e) => {
    console.log(e)
    if ((this.props.formSyncError && this.props.formSyncError['mainCoEmail'] && (this.props.formSyncError['mainCoEmail']['mainApplicantEmail'])) || !e.value.includes('.com')) this.setState({ isValidEmail: false });
    else {
      this.setState({ isValidEmail: true });
      const self = this;
      if (e.value === "") {
        this.props.mainEmailVerified("");
      }
      if (self.state.typingMainTimeout) {
        clearTimeout(self.state.typingMainTimeout);
      }

      self.setState({
        mainEmail: e.value,
        typingMainTimeout: setTimeout(function () {
          self.verifyEmail(self.state.mainEmail, "main");
        }, 500),
      });
    }
  };

  handleCoEmail = (e) => {
    if (!e.value.includes('.com') || (this.props.formSyncError && this.props.formSyncError['mainCoEmail'] && (this.props.formSyncError['mainCoEmail']['coApplicantEmail']))) this.setState({ isValidEmail: false });
    else {
      this.setState({ isValidEmail: true });
      const self = this;
      if (e.value === "") {
        this.props.coEmailVerified("");
      }
      if (self.state.typingCoTimeout) {
        clearTimeout(self.state.typingCoTimeout);
      }

      self.setState({
        coEmail: e.value,
        typingCoTimeout: setTimeout(function () {
          self.verifyEmail(self.state.coEmail, "co");
        }, 500),
      });
    }
  };
  render() {
    let value = customeGet(this.props, 'loginReg.selectLanguage.valueInfo.currentLanguage', 'English');
    let language = LoanLanguageStrings(value)
    // let language = LoanLanguageStrings("Tamil")
    let handlerLanguage = value === "Tamil" ? "Tamil" : ""
    // let handlerLanguage = "Tamil"
    return (
      <div>
        <Header title={language['emailAddress']} phoneICon={true} />
        <div className="document_container isSliderTopTrue">
          <div className={`mail-body-${handlerLanguage}`} style={{ maxHeight: '65vh', overflow: 'auto' }}>
            <form>
              <FormSection name=" ">
                <Field
                  type="text"
                  component={TextBox}
                  placeholder={language["enter"]}
                  labelOne={language['mainFirstEmail']}
                  labelTwo={language['mainSecondEmail']}
                  name="mainApplicantEmail"
                  isEmail={true}
                  validate={[email, required]}
                  onChange={this.handleMainEmail}

                />
                <Field
                  type="text"
                  component={TextBox}
                  placeholder={language["enter"]}
                  labelOne={language['coFirstEmail']}
                  labelTwo={language['coSecondEmail']}
                  name="coApplicantEmail"
                  isEmail={true}
                  validate={[email, required]}
                  onChange={this.handleCoEmail}
                />
              </FormSection>
            </form>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                maxWidth: "300px",
                marginTop: "50px",
              }}
            >
              <span className="emailNote">{language["impNote"]}</span>
              <span className="emailText">
                {language["impNoteBelow"]}
              </span>
            </div>
          </div>
        </div>
        <div className="hell nomineeFfooter">
          <IncomeVerificationFooter
            hideButton={this.state.hideButton}
            disableButton={!this.state.isValidEmail ? true : this.state.disableButton}
            hideBackButton={true}
            gotoNextPage={this.gotoNextPage}
            gotoPreviousPage={this.gotoPreviousPage}
            footerValue={10}
          />
        </div>
        <Modal isOpen={this.state.open} contentLabel="" className="Modal">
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
  }
}

const mapStateToProps = (state) => {
  return {
    mainCoEmail: getFormValues("mainCoEmail")(state),
    loan: state.loan,
    loginReg: state.loginReg,
    formSyncError: getFormSyncErrors("mainCoEmail")(state),
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    mainEmailVerified: (data) => dispatch(mainEmailVerified(data)),
    coEmailVerified: (data) => dispatch(coEmailVerified(data)),
    loanApprovalProcessVarUpdate: (data) => dispatch(loanApprovalProcessVarUpdate(data)),
    getTaskForIndexLoanApproval: (data) => dispatch(getTaskForIndexLoanApproval(data)),
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
    globalCurrentStage: (data) => dispatch(globalCurrentStage(data)),

  };
};
let MainCoEmailWraper = connect(mapStateToProps, mapDispatchToProps)(MainCoEmail);

//redux form
const MainCoEmailWrapers = reduxForm({
  form: "mainCoEmail",
  destroyOnUnmount: false,
  // enableReinitialize: true,
})(MainCoEmailWraper);

export default withRouter(MainCoEmailWrapers);
