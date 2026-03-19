import React, { Component } from "react";
import { withRouter } from "react-router";
import Header from "../Helper/header/Header";
import { connect } from "react-redux";
import { Row, Col } from "antd";
import { reduxForm, Field, FormSection, getFormValues } from "redux-form";
import { message } from "antd";
import { api, serviceApi } from "../../baseUrl/baseUrl";
import { TextBox } from "../Helper/form/antdRf/antdRF";
import "./ChangeLoanAmount.css";
import { LoanText } from "../../assets/languageStrings/LoanApproval/loanApproval.js";
import { required } from "../Helper/form/Validation/Validate";
import { eligibilityCheckTaskComplete, eligibilityCheckTaskCompleteUrl, getCurrentTask, pushDataDW } from '../../constant/Api'
import { webLastAccessedScreen } from "../../store/actions/loginRegister";
import NotifyCard from "./NotifyCard.jsx";
import { convertNumberToWords } from "../Helper/numberToLetters/NumbersToLetters";
import IncomeVerificationFooter from "../IncomeVerification/IncomeVerificationFooter.jsx";
import { perdixStatusCall } from './Nominee/existingCustomerStop';
import { BusinessTypeHandler } from '../Helper/form/antdRf/antdRF'
import { stlLoanAmt } from '../../mapingValue/mapingValue'
import {
  loanApprovalProcessVarUpdate, getTaskForIndexLoanApproval
  // IsJsonString,
} from "../../store/actions/loanApprovalActionCreator.js";
import {
  allProcessVarUpdateHandler, currentStageUpdate,
  formSubmitTastCompletionReq,
} from "../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import "../IncomeVerification/index.css";
import { customeGet } from '../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant'

export class ChangeLoanAmount extends Component {
  constructor(props) {
    super(props);
    this.state = {
      neededLoanValue: "",
      zeroShowing: true,
      hideButton: false,
      disableButton: true,
      neededLoanValueInWords: null,
      language: "English",
      openModal: false,
      cardValues: null,
      decideText: <><b>Are you sure?</b> You are requesting a Higher Loan Amount. Please note your Interest Rate will increase and additional documents will be required. <b>Click Accept to submit your Loan Change request.</b></>,
      decideTextOr: 'OR',
      textRange: "",
      decideTextClick: <b>Click the back arrow below to continue with your Approved Loan right now.</b>,
    };
  }

  componentDidMount() {
    if (this.props.loginReg) {
      let path = this.props.loginReg.webLast_accessed_screen;
      if (path !== this.props.location.pathname) {
        this.props.webLastAccessedScreen(this.props.location.pathname);
      }
    }
    if (this.props.loan !== undefined) {
      if (this.props.loan.decodedValue !== undefined) {
        const deflanguage = customeGet(this.props, 'loginReg.selectLanguage.valueInfo.currentLanguage', null);
        this.setState({
          cardValues: this.props.loan.decodedValue,
          language:deflanguage ||  this.props.loan.existingValues.eligibilityPrefferedLanguage.value
        });
      }
    }
    if (this.props.changedAmount !== undefined) {
      if (this.props.changedAmount.approvedLoanDetails !== undefined) {
        if (this.props.changedAmount.approvedLoanDetails.Required_loan_amount !== undefined) {
          if (this.props.changedAmount.approvedLoanDetails.Required_loan_amount.value !== "") {
            this.setState({
              zeroShowing: false,
              disableButton: false,
              neededLoanValue: this.props.changedAmount.approvedLoanDetails.Required_loan_amount
                .value,
            });
          } else if (
            this.props.changedAmount.approvedLoanDetails.Required_loan_amount.value === ""
          ) {
            this.setState({
              zeroShowing: true,
              disableButton: true,
              neededLoanValue: "",
            });
          }
        }
      }
    }
  }
  componentDidUpdate(prevProps) {
    if (prevProps.changedAmount !== this.props.changedAmount) {
      if (this.props.changedAmount.approvedLoanDetails !== undefined) {
        if (this.props.changedAmount.approvedLoanDetails.Required_loan_amount !== undefined) {
          if (this.props.changedAmount.approvedLoanDetails.Required_loan_amount.value !== "") {
            this.setState({
              zeroShowing: false,
              disableButton: false,
              neededLoanValue: this.props.changedAmount.approvedLoanDetails.Required_loan_amount
                .value,
            });
          } else if (
            this.props.changedAmount.approvedLoanDetails.Required_loan_amount.value === ""
          ) {
            this.setState({
              zeroShowing: true,
              disableButton: true,
              neededLoanValue: "",
            });
          }
        }
      }
    }
    if (prevProps.loan !== this.props.loan) {
      console.log(this.props.loan, "this.from changed loan amount");
    }
  }

  fomrComplete = (data, type) => {

    try {
      let completeAPi = api.post(eligibilityCheckTaskCompleteUrl(data, type), {})
      console.log(completeAPi)
    } catch (error) {
      console.log(error.message)
    }
  }

  fomrSubmitHandler = async (data, type, business, process) => {

    if (this.props.loginReg !== undefined) {

      let submitFormResp = await formSubmitTastCompletionReq(
        data,
        type,
        business,
        process
      );
      if (submitFormResp) {
        let instanceId = this.props.loginReg.setInstanceIdFromLink !== "" ? this.props.loginReg.setInstanceIdFromLink : this.props.loginReg.instanceID;

        currentStageUpdate(instanceId, "");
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
      return submitFormResp;
    }

  }

  gotoPreviousPage = async () => {
    switch (this.props.location.pathname) {
      case "/changeLoanAmount":
        let data = await this.props.loan.processVariableUpdateList;
        if (data.customerAccepted.value === "no") {
          if (data.hasOwnProperty("RejectedCount")) {
            await this.populateFieldPopulator(
              "RejectedCount",
              "String",
              String(Number(data["RejectedCount"].value) - 1)
            );
          } else {
          }
        }
        this.props.history.goBack();
        break;
      default:
        return null;
    }
  };
  populateFieldPopulator = (key, type, value) => {
    this.props.loanApprovalProcessVarUpdate({ processVarName: key, type: type, value: value });
  };
  gotoNextPage = async () => {
    switch (this.props.location.pathname) {
      case "/changeLoanAmount":
        // this.props.history.push("/changeNotifyC");
        if (this.state.cardValues !== null) {
          if (this.state.cardValues.loan_amount !== undefined) {
            const existingData = this.props.loan.existingValues;

            if (existingData.ExistingCust_rel_Details && existingData.ExistingCust_foreclose_Details) {
              // const { application_Id, ExistingCust_rel_Details } = existingData;
              // const panCardNumber = JSON.parse(ExistingCust_rel_Details.value);
              const flowType = customeGet(this.props.loan.existingValues, `customer_productType.value`, null);
              const forCloseData = customeGet(this.props.loan.existingValues, `ExistingCust_foreclose_Details`, null);
              let stlFlow = flowType === 'stl' ? true : false;
              const perdixResp = !stlFlow ? await perdixStatusCall(forCloseData) : false;
              if (perdixResp === 'apiFailed') message.info('Something went please try again');
              if (perdixResp === true) {
                this.props.history.push('/perdixStatus');
                window.addEventListener("popstate", () => { this.props.history.go(1); });
                window.history.pushState(null, '', window.location.href);
                window.history.pushState(null, '', window.location.href);
                return;
              }

            }

            if (parseInt(this.state.neededLoanValue) > Math.round(this.state.cardValues.loan_amount)) {
              await this.populateFieldPopulator("Rejected", "String", "false");
              await this.populateFieldPopulator("ManuallyRejected", "String", "false");
              // await this.populateFieldPopulator("currentTask", "String", `Pre-Disbursement Questions`);
              // await this.populateFieldPopulator("currentStage", "String", "Pre-Disbursement Questions");
              await this.populateFieldPopulator("lastUpdatedTime", "String", new Date().toISOString());
              // this.populateFieldPopulator("wantHigherLoanAmount", "String", "yes");
              this.populateFieldPopulator("loanAmount", "String", parseInt(this.state.neededLoanValue));

              // if(this.props.loan.existingValues.customerAdditionalSourceofIncomeRadio ){
              message.info('Please enter valid loan amount')
              return;
              // }

              /////////////////////////////////////
              // this.setState({
              //   decideText: <><b>Are you sure?</b> You are requesting a Higher Loan Amount. Please note your Interest Rate will increase and additional documents will be required. <b>Click Accept to submit your Loan Change request.</b></>,
              //   decideTextOr: "OR",
              //   textRange: "high",
              //   decideTextClick: <b>Click the back arrow below to continue with your Approved Loan right now.</b>,
              //   openModal: true,
              // });
              /////////////////////////////////////
            } else {
              // await this.populateFieldPopulator("currentTask", "String", `Pre-Disbursement Questions`);
              // await this.populateFieldPopulator("currentStage", "String", "Pre-Disbursement Questions");
              await this.populateFieldPopulator("lastUpdatedTime", "String", new Date().toISOString());
              this.populateFieldPopulator("wantHigherLoanAmount", "String", "no");
              await this.populateFieldPopulator("Rejected", "String", "false");
              await this.populateFieldPopulator("ManuallyRejected", "String", "false");
              this.populateFieldPopulator(
                "loanAmount",
                "String",
                parseInt(this.state.neededLoanValue)
              );
              this.setState({
                decideText: <><b>Are you sure?</b>You are requesting a Lower Loan Amount.<b>Click Accept to submit your Loan Change request.</b></>,
                decideTextOr: "OR",
                textRange: "low",

                decideTextClick: <b>Click the back arrow below to continue with your Approved Loan right now.</b>,
                openModal: true,
              });
            }
          }
        }
        break;
      default:
        return null;
    }
  };

  backclick = () => {
    this.setState({
      openModal: false,
    });
  };


  //get and set current tast values
  getCurrentTaskHandler = async () => {
    if (
      this.props.loginReg !== undefined &&
      (this.props.loginReg.instanceID !== "" || this.props.loginReg.setInstanceIdFromLink !== "")
    ) {
      let instanceId =
        this.props.loginReg.setInstanceIdFromLink !== "" ? this.props.loginReg.setInstanceIdFromLink : this.props.loginReg.instanceID;

      let getTask = await api.get(getCurrentTask(instanceId));
      if (getTask.status === 200) {
        this.props.getTaskForIndexLoanApproval(getTask.data);
      }
    }
  };

  accept = async () => {
    let data = await this.props.loan.processVariableUpdateList;
    const allUpdated = await allProcessVarUpdateHandler(this.props.loginReg.setInstanceIdFromLink, { ...data });
    serviceApi.post(pushDataDW, { ...data, ...this.props.loan.processVariableUpdateList });
    if (allUpdated === true && this.state.cardValues && this.state.cardValues.loan_amount !== undefined) {
      if (
        parseInt(this.state.neededLoanValue) > Math.round(this.state.cardValues.loan_amount)
      ) {

        if (this.props.loginReg !== undefined) {

          if ((this.props.loginReg.setInstanceIdFromLink !== "" || this.props.loginReg.instanceID !== "") && this.props.loginReg.data !== "") {
            // let instanceId = this.props.loginReg.setInstanceIdFromLink !== "" ? this.props.loginReg.setInstanceIdFromLink : this.props.loginReg.instanceID;

            //form complete not integrated
            if (Object.keys(this.props.loan.getTaskForIndexLoanApproval).length !== 0) {
              let fomSubmit = await this.fomrSubmitHandler(this.props.loan.getTaskForIndexLoanApproval.id, eligibilityCheckTaskComplete.taskcomplete, this.props.loan.existingValues.eligibile_BusinessName.value, "eligibile_BusinessName")
              if (fomSubmit) this.props.history.push("/fieldOfficerContact");
              else message.info("Something went wrong, please try again");
            }
          }
        }

      } else {
        if (this.props.loginReg !== undefined) {

          if (this.props.loginReg.setInstanceIdFromLink !== "" || this.props.loginReg.instanceID !== "") {

            //form complete not integrated
            const tenureRecAvail = customeGet(this.props.loan, 'decodedValue.tenure_reduction_possible', null);

            if (true) {
              let submitSuccess = await this.fomrSubmitHandler(this.props.loan.getTaskForIndexLoanApproval.id, eligibilityCheckTaskComplete.taskcomplete, this.props.loan.existingValues.eligibile_BusinessName.value, "eligibile_BusinessName")
              if (submitSuccess) this.props.history.push("/lowLoanChange");
              else message.info("Something went wrong, please try again");
            } else {
              //**************
              // when user entered lower loan amount we are showing change tenure option feature 
              // only deployed in staging after that they said no need to add this feature 
              //  we are adding this feature based on this tenureRecAvail variable value 
              //**************
              await this.populateFieldPopulator("Rejected", "String", "false");
              await this.populateFieldPopulator("ManuallyRejected", "String", "false");
              await this.populateFieldPopulator("customerAccepted", "String", "yes");
              await this.populateFieldPopulator("RejectedDate", "String", '');
              await this.populateFieldPopulator("currentTask", "String", `Pre-Disbursement Questions`);
              await this.populateFieldPopulator("currentStage", "String", "Pre-Disbursement Questions");
              await this.populateFieldPopulator("lastUpdatedTime", "String", new Date().toISOString());
              let data = await this.props.loan.processVariableUpdateList;
              if (data) {
                if (tenureRecAvail === 'True' && (!data.RejectedCount || !data.RejectedCount.value)) {
                  await this.populateFieldPopulator("InitialRejectCount", "String", "NotExceeded");
                  await this.getCurrentTaskHandler()
                  await this.populateFieldPopulator("Rejected", "String", "false");
                  this.props.history.push("/changeTenure");
                } else {
                  let submitSuccess = await this.fomrSubmitHandler(this.props.loan.getTaskForIndexLoanApproval.id, eligibilityCheckTaskComplete.taskcomplete, this.props.loan.existingValues.eligibile_BusinessName.value, "eligibile_BusinessName")
                  if (submitSuccess) this.props.history.push("/lowLoanChange");
                  else message.info("Something went wrong, please try again");
                }
              }
            }
          }
        }

      }
    } else {
      message.warning("Something went wrong, please try again");
    }
    this.setState({
      openModal: false,
    });
  };

  neededLoanValue = (event, newValue, previousValue, name) => {
    if (event) {
      this.setState({
        neededLoanValue: event.value,
        disableNextButton: false,
        zeroShowing: false,
        // neededLoanValueInWords: toWords
      });
    }
  };
  render() {
    let languageSelection = {};
    if (this.state.language !== "") {
      languageSelection = LoanText[this.state.language];
    }
    const flowType = customeGet(this.props.loan.existingValues, `customer_productType.value`, null);
    let stlFlow = flowType === 'stl' ? true : false;
    const approvedAmt = Math.round(this.props.loan.decodedValue.loan_amount);
    let filterData = stlLoanAmt.filter((value) => value.value < approvedAmt);
    filterData = filterData.length ? filterData : stlLoanAmt.filter((value) => value.value <= approvedAmt)
    return (
      <div>
        <Header title={languageSelection["changeAmount"]} phoneICon={true} />
        <div className="document_container isSliderTopTrue">
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              maxWidth: "300px",
              // alignItems: "center",
              // backgroundColor: "yellow",
              marginTop: "3%",
              marginRight: "2%",
            }}
          >
            <form>
              <FormSection name="approvedLoanDetails">
                {!stlFlow && <Field
                  type="number"
                  component={TextBox}
                  placeholder="Enter here"
                  minLength={5}
                  maxLength={7}
                  maxVal={3000000}
                  errorMsg={"Maximum loan amount 3,000,000/-  only"}
                  labelOne={languageSelection['selectAmount']}
                  labelTwo={languageSelection['RequiredAmount']}
                  name="Required_loan_amount"
                  onChange={this.neededLoanValue}
                  validate={[required]}
                />}
                {
                  stlFlow && <div className="dropDownChangeLoan">
                    <Field
                      name="Required_loan_amount"
                      component={BusinessTypeHandler}
                      labelOne={languageSelection['selectAmount']}
                      labelTwo={languageSelection['RequiredAmount']}
                      validate={[required]}
                      businessData={filterData}
                      typeOfData={""}

                    />
                  </div>
                }
              </FormSection>
            </form>
            {!stlFlow && <> <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Row>
                <Col>
                  <span className="rupee_symbol">₹</span>
                </Col>
              </Row>
            </div>
              {this.state.zeroShowing === true || this.state.neededLoanValue === "" ? (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Row style={{ display: "block" }}>
                    <Col>
                      <span className="rupee_symbol">Zero</span>
                    </Col>
                  </Row>
                  <br />
                  <Row>
                    <Col>
                      <span className="rupee_symbol">₹</span>
                    </Col>
                  </Row>
                </div>
              ) : (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <span className="rupee_symbol">
                    {convertNumberToWords(this.state.neededLoanValue)}
                  </span>

                  <br />

                  <span className="rupee_symbol">₹</span>
                </div>
              )}</>}

            <span className="_note">{languageSelection['impNote']}</span>
            <span className="note_text">{languageSelection['emiCalculate']}</span>
          </div>
        </div>
        <div className="hell">
          <IncomeVerificationFooter
            hideButton={this.state.hideButton}
            disableButton={this.state.disableButton}
            gotoNextPage={this.gotoNextPage}
            gotoPreviousPage={this.gotoPreviousPage}
            footerValue={10}
          />
        </div>
        <NotifyCard
          open={this.state.openModal}
          close={this.state.openModal}
          text={this.state.decideText}
          rangeOfText={this.state.textRange}
          language={this.state.language}
          OrText={this.state.decideTextOr}
          clickText={this.state.decideTextClick}
          acceptClick={this.accept}
          backclick={this.backclick}
        />
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    propertyList: getFormValues("property")(state),
    changedAmount: getFormValues("changeLoanAmount")(state),
    loan: state.loan,
    loginReg: state.loginReg,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    loanApprovalProcessVarUpdate: (data) => dispatch(loanApprovalProcessVarUpdate(data)),
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
    getTaskForIndexLoanApproval: (data) => dispatch(getTaskForIndexLoanApproval(data)),

  };
};
let connectWraper = connect(mapStateToProps, mapDispatchToProps)(ChangeLoanAmount);

//redux form
const ChangeLoanAmountWraper = reduxForm({
  form: "changeLoanAmount",
  destroyOnUnmount: false,
})(connectWraper);

export default withRouter(ChangeLoanAmountWraper);
