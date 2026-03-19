import React, { Component } from "react";
import Header from "../../../Helper/header/Header";
import { connect } from "react-redux";
import { withRouter } from "react-router";
import { Button } from "antd";
import { getFormValues, reduxForm } from "redux-form";
import SliderStatus from "../../../Helper/statusBar/Slider";
import IncomeVerificationFooter from "../../IncomeVerificationFooter.jsx";
import { IncomeText } from "../../../../assets/languageStrings/IncomeVerification/incomeText";
import {
  DecreaseBankDetailsCount,
  setInitialBankDetailsCount,
  setReachedStatus,
  setCoApplicantReachedStatus,
  setBusinessReachedStatus,
  updateBankDetailsCount,
  setMainCount,
  setCoCount,
  setBusiCount,
} from "../../../../store/actions/BankDetailsActionCreator.js";
import { webLastAccessedScreen } from "../../../../store/actions/loginRegister";
import "./bank.css";
import "../../index.css";
class IndexBankAccount extends Component {
  constructor(props) {
    super(props);
    this.state = {
      typeOfApplicant: "",
      currentBankCount: 0,
      overAllBankCount: 0,
      hideButton: false,
      disableButton: false,
    };
  }
  componentDidMount() {
    switch (this.props.location.pathname) {
      case "/bankDetails/mainApplicant/bankCount":
        if (this.props.bank) {
          if (this.props.bankCounts !== undefined) {
            if (this.props.bankCounts.bankDetails["mainApplicant"]) {
              if (this.props.bankCounts.bankDetails["mainApplicant"].value.Year) {
                if (
                  this.props.bank.mainCount ===
                  this.props.bankCounts.bankDetails["mainApplicant"].value.Year
                ) {
                  this.setState({
                    currentBankCount: this.props.bank.mainCount,
                  });
                } else if (
                  this.props.bank.mainCount <=
                  this.props.bankCounts.bankDetails["mainApplicant"].value.Year
                ) {
                  if (this.props.bank.statusMainApplicantReached === false) {
                    this.setState({
                      currentBankCount: this.props.bank.mainCount,
                    });
                  } else {
                    this.setState({
                      currentBankCount: this.props.bank.mainCount,
                    });
                  }
                }
                this.setState({
                  //changes today
                  overAllBankCount: this.props.bank.mainApplicantBankCount,
                });
              }
            }
          } else {
            this.setState({
              currentBankCount: this.props.bank.mainCount,
            });
          }
        }
        this.setState({
          typeOfApplicant: "Main Applicant",
        });

        if (this.props.loginReg !== undefined) {
          let path = this.props.loginReg.webLast_accessed_screen;
          if (path !== this.props.location.pathname) {
            this.props.webLastAccessedScreen(this.props.location.pathname);
          }
        }
        break;
      case "/bankDetails/coApplicant/bankCount":
        if (this.props.bank) {
          if (this.props.bankCounts !== undefined) {
            if (this.props.bankCounts.bankDetails["coApplicant"]) {
              if (this.props.bankCounts.bankDetails["coApplicant"].value.Year) {
                if (
                  this.props.bank.coCount ===
                  this.props.bankCounts.bankDetails["coApplicant"].value.Year
                ) {
                  this.setState({
                    currentBankCount: this.props.bank.coCount,
                  });
                } else if (
                  this.props.bank.coCount <=
                  this.props.bankCounts.bankDetails["coApplicant"].value.Year
                ) {
                  if (this.props.bank.statusCoApplicantReached === false) {
                    this.setState({
                      currentBankCount: this.props.bank.coCount,
                    });
                  } else {
                    this.setState({
                      currentBankCount: this.props.bank.coCount,
                    });
                  }
                }
                this.setState({
                  overAllBankCount: this.props.bank.coApplicantBankCount,
                });
              }
            }
          } else {
            this.setState({
              currentBankCount: this.props.bank.coCount,
            });
          }
        }
        this.setState({
          typeOfApplicant: "Co-Applicant",
        });
        if (this.props.loginReg !== undefined) {
          let path = this.props.loginReg.webLast_accessed_screen;
          if (path !== this.props.location.pathname) {
            this.props.webLastAccessedScreen(this.props.location.pathname);
          }
        }
        break;
      case "/bankDetails/business/bankCount":
        if (this.props.bank) {
          if (this.props.bankCounts !== undefined) {
            if (this.props.bankCounts.bankDetails["business"]) {
              if (this.props.bankCounts.bankDetails["business"].value.Year) {
                if (
                  this.props.bank.businessCount ===
                  this.props.bankCounts.bankDetails["business"].value.Year
                ) {
                  this.setState({
                    currentBankCount: this.props.bank.businessCount,
                  });
                } else if (
                  this.props.bank.businessCount <=
                  this.props.bankCounts.bankDetails["business"].value.Year
                ) {
                  if (this.props.bank.statusBusinessReached === false) {
                    this.setState({
                      currentBankCount: this.props.bank.businessCount,
                    });
                  } else {
                    this.setState({
                      currentBankCount: this.props.bank.businessCount,
                    });
                  }
                }
                this.setState({
                  overAllBankCount: this.props.bank.businessBankCount,
                });
              }
            }
          } else {
            this.setState({
              currentBankCount: this.props.bank.businessCount,
            });
          }
        }
        this.setState({
          typeOfApplicant: "Business",
        });
        if (this.props.loginReg !== undefined) {
          let path = this.props.loginReg.webLast_accessed_screen;
          if (path !== this.props.location.pathname) {
            this.props.webLastAccessedScreen(this.props.location.pathname);
          }
        }
        break;
      default:
        return null;
    }
  }
  gotoPreviousPage = () => {
    switch (this.props.location.pathname) {
      case "/bankDetails/mainApplicant/bankCount":
        this.props.history.push("/bankDetails/mainApplicant/indepth")
 

        break;
      case "/bankDetails/coApplicant/bankCount":
        this.props.history.push("/bankDetails/coApplicant/indepth")
  

        break;
      case "/bankDetails/business/bankCount":
        this.props.history.push("/bankDetails/business/indepth")


        break;
      default:
        return null;
    }
  };

  gotoNextPage = () => {
    switch (this.props.location.pathname) {
      case "/bankDetails/mainApplicant/bankCount":

        this.props.history.push("/bankDetails/mainApplicant/bankCount/upload");
        break;
      case "/bankDetails/coApplicant/bankCount":

        this.props.history.push("/bankDetails/coApplicant/bankCount/upload");
        break;
      case "/bankDetails/business/bankCount":
 
        this.props.history.push("/bankDetails/business/bankCount/upload");
        break;
      default:
        return null;
    }
  };

  render() {
    let languageSelection = {};
    // let forHeaderAlone = {}
    if (this.props.loginReg !== undefined) {
      if (this.props.loginReg.selectLanguage.valueInfo) {
        if (this.props.loginReg.selectLanguage.valueInfo.currentLanguage) {
          languageSelection =
            IncomeText[this.props.loginReg.selectLanguage.valueInfo.currentLanguage][
              "IndexBankAccount"
            ];
          //  forHeaderAlone =  IncomeText[this.props.loginReg.selectLanguage.valueInfo.currentLanguage][
          //   "BankDetailsConclude"
          // ];
        }
      }
    }
    // let headerTag = forHeaderAlone['bankDetails'].replace("X",`${this.state.typeOfApplicant}`)
    return (
      <div>
        <Header
          title={`Bank Account ${this.state.currentBankCount} -${this.state.typeOfApplicant}`}
        />
        <div className="document_container isSliderTopTrue">
          <div className="status_slider_top">
            <SliderStatus step={5} value={25} />
          </div>
          <div
            style={{
              marginTop: "1%",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              width: "320px",
              minHeight: "60vh",
            }}
          >
            <span className="netBankingText">{languageSelection["last12Statement"]}</span>
            {/* <span className="netBankingText">of Last 12-months to Continue this</span>
            <span className="netBankingText">Process</span> */}
            <br />
            <div
              style={{
                marginTop: "20px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: "286px",
              }}
            >
              <Button type="primary" shape="round" size={"large"} style={{ background: "#CC363F" }}>
                <span style={{ color: "#FFFFFF" }}>Net Banking Login</span>
              </Button>
            </div>
      
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                width: "320px",
                padding: "10px",
                marginTop: "2%",
              }}
            >
              <span className="text_setter">{languageSelection["clickingAbove"]}</span>
              {/* <span className="text_setter">Secure portal. This is a one-time access </span>
              <span className="text_setter">only for verification of bank statements.</span> */}
              <br />
              <span className="_one_header">{languageSelection["impNote"]}</span>
              <span className="text_setter">{languageSelection["manual"]} </span>
              {/* <span className="text_setter">Statements, click Next to continue. </span> */}
            </div>
          </div>
        </div>
        <div className="hell">
          <IncomeVerificationFooter
            hideButton={this.state.hideButton}
            disableButton={this.state.disableButton}
            gotoNextPage={this.gotoNextPage}
            gotoPreviousPage={this.gotoPreviousPage}
            footerValue={25}
          />
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    bankCounts: getFormValues("bankDetails")(state),
    loginReg:state.loginReg,
    bank: state.bank,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    DecreaseBankDetailsCount: (data) => dispatch(DecreaseBankDetailsCount(data)),
    setInitialBankDetailsCount: (data) => dispatch(setInitialBankDetailsCount(data)),
    setReachedStatus: (data) => dispatch(setReachedStatus(data)),
    setCoApplicantReachedStatus: (data) => dispatch(setCoApplicantReachedStatus(data)),
    setBusinessReachedStatus: (data) => dispatch(setBusinessReachedStatus(data)),
    updateBankDetailsCount: (data) => dispatch(updateBankDetailsCount(data)),
    setMainCount: (data) => dispatch(setMainCount(data)),
    setCoCount: (data) => dispatch(setCoCount(data)),
    setBusiCount: (data) => dispatch(setBusiCount(data)),
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
  };
};

let bankCountsWraper = connect(mapStateToProps, mapDispatchToProps)(IndexBankAccount);

//redux form
const WraperBankAccountsDetails = reduxForm({
  form: "bankDetails",
  destroyOnUnmount: false,
})(bankCountsWraper);
export default withRouter(WraperBankAccountsDetails);
