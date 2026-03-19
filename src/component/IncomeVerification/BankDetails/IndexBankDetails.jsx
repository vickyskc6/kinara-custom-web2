import React, { Component } from "react";
import Header from "../../Helper/header/Header";
import BankAccountCounts from "../../Helper/form/incrementDegrement/BankAccountCounts";
import IncomeVerificationFooter from "../IncomeVerificationFooter.jsx";
import { connect } from "react-redux";
import { withRouter } from "react-router";
import SliderStatus from "../../Helper/statusBar/Slider";
import { IncomeText } from "../../../assets/languageStrings/IncomeVerification/incomeText";
import {
  setInitialBankDetailsCount,
  mainApplicantBankDetailsCount,
  coApplicantBankDetailsCount,
  businessBankDetailsCount,
  setMainCount,
  setCoCount,
  setBusiCount,
} from "../../../store/actions/BankDetailsActionCreator.js";
import { webLastAccessedScreen } from "../../../store/actions/loginRegister";
import {
  FormSection,
  getFormValues,
  reduxForm,
  Field,
  //   getFormSyncErrors,
  //   isValid
} from "redux-form";
import { message } from "antd";
import "./bank.css";
import "../index.css";
import { customeGet } from '../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant';
import { getAllValuesForParticularInstance } from '../../../constant/Api';
import {api } from '../../../baseUrl/baseUrl';
import BankDetailsConclude from './Common/BankDetailsConclude';
import { currentStageUpdate } from '../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection';

export class IndexBankDetails extends Component {
  constructor(props) {
    super(props);
    this.state = {
      headerText: "",
      formText: "",
      hideButton: false,
      disableButton: false,
      overallBankCounts: 0,
      count: 0,
      businessAcc: '',
      processVariable:'',
    };
  }
  componentDidMount() {
    this.getLocationPath();
    api.get(getAllValuesForParticularInstance(this.props.loginReg.instanceID)).then((res) => {
      this.setState({processVariable:res.data});
  })

    // this.checkingBankDetailsCount();
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevProps.bankCounts !== this.props.bankCounts) {
      switch (this.props.location.pathname) {
        case "/bankDetails/mainApplicant":
          if (this.props.bankCounts.bankDetails !== undefined) {
            if (this.props.bankCounts.bankDetails.mainApplicant !== undefined) {
              this.props.mainApplicantBankDetailsCount(
                this.props.bankCounts.bankDetails.mainApplicant.value.Year
              );
            }
          }
          break;
        case "/bankDetails/coApplicant":
          if (this.props.bankCounts.bankDetails !== undefined) {
            if (this.props.bankCounts.bankDetails.coApplicant !== undefined) {
              this.props.coApplicantBankDetailsCount(
                this.props.bankCounts.bankDetails.coApplicant.value.Year
              );
            }
          }
          break;
        case "/bankDetails/business":
          if (this.props.bankCounts.bankDetails !== undefined) {
            if (this.props.bankCounts.bankDetails.business !== undefined) {
              if (this.props.bankCounts.bankDetails.business.value.Year !== 0) {
                this.setState({
                  disableButton: false,
                });
              } else {
                this.setState({
                  disableButton: true,
                });
              }
              this.props.businessBankDetailsCount(
                this.props.bankCounts.bankDetails.business.value.Year
              );
            }
          }
          break;
        default:
          return null;
      }
    }
  }

  checkingBankDetailsCount = () => {
    if (this.props.bankCounts.bankDetails) {
      if (this.props.bankCounts.bankDetails[this.state.formText]) {
        if (this.props.bankCounts.bankDetails[this.state.formText].value.Year !== 0) {
          this.setState({
            disableButton: false,
          });
        } else {
          this.setState({
            disableButton: true,
          });
        }
      }
    }
  };

  verifyAlreadyAccountsChoosed = (formText, previousValue) => {
    if (this.props.bank) {
      if (this.props.bank.mainApplicantBankCount === 0) {
        this.setState({
          disableButton: false,
        });
      }
      if (this.props.bank.coApplicantBankCount === 0) {
        this.setState({
          disableButton: false,
        });
      }
      if (
        this.props.bank.mainApplicantBankCount === 0 &&
        this.props.bank.coApplicantBankCount === 0 &&
        (this.props.bank.businessBankCount === null || this.props.bank.businessBankCount === 0)
      ) {
        this.setState({
          disableButton: true,
        });
      }
    }
  };

  getLocationPath = () => {
    switch (this.props.location.pathname) {
      case "/bankDetails/mainApplicant":
        currentStageUpdate(this.props.loginReg.instanceID, "Document Upload");
        // this.verifyAlreadyAccountsChoosed("mainApplicant");
        if (this.props.bank) {
          if (this.props.bank.mainApplicantBankCount === 0) {
            this.setState({
              disableButton: false,
            });
          }
        }
        if (this.props.bankCounts !== undefined) {
          if (this.props.bankCounts.bankDetails !== undefined) {
            if (this.props.bankCounts.bankDetails.mainApplicant !== undefined) {
              this.props.mainApplicantBankDetailsCount(
                this.props.bankCounts.bankDetails.mainApplicant.value.Year
              );
            }
          }
        }
        if (this.props.loginReg !== undefined) {
          let path = this.props.loginReg.webLast_accessed_screen;
          if (path !== this.props.location.pathname) {
            this.props.webLastAccessedScreen(this.props.location.pathname);
          }
        }

        this.setState({
          headerText: "Main Applicant",
          formText: "mainApplicant",
        });
        break;
      case "/bankDetails/coApplicant":
        currentStageUpdate(this.props.loginReg.instanceID, "Document Upload");
        // this.verifyAlreadyAccountsChoosed("coApplicant");
        if (this.props.bank) {
          if (this.props.bank.coApplicantBankCount === 0) {
            this.setState({
              disableButton: false,
            });
          }
        }
        if (this.props.bankCounts !== undefined) {
          if (this.props.bankCounts.bankDetails !== undefined) {
            if (this.props.bankCounts.bankDetails.coApplicant !== undefined) {
              this.props.coApplicantBankDetailsCount(
                this.props.bankCounts.bankDetails.coApplicant.value.Year
              );
            }
          }
        }
        if (this.props.loginReg !== undefined) {
          let path = this.props.loginReg.webLast_accessed_screen;
          if (path !== this.props.location.pathname) {
            this.props.webLastAccessedScreen(this.props.location.pathname);
          }
        }
        this.setState({
          headerText: "Co-Applicant",
          formText: "coApplicant",
        });
        break;
      case "/bankDetails/business":
        currentStageUpdate(this.props.loginReg.instanceID, "Document Upload");
        // this.verifyAlreadyAccountsChoosed("business");
        if (this.props.bank) {
          if (
            this.props.bank.mainApplicantBankCount === 0 &&
            this.props.bank.coApplicantBankCount === 0 &&
            (this.props.bank.businessBankCount === null || this.props.bank.businessBankCount === 0)
          ) {
            this.setState({
              disableButton: true,
            });
          } else if (
            this.props.bank.mainApplicantBankCount !== 0 ||
            this.props.bank.coApplicantBankCount !== 0 ||
            this.props.bank.businessBankCount === 0
          ) {
            this.setState({
              disableButton: false,
            });
          } else if (
            this.props.bank.businessBankCount !== null ||
            this.props.bank.businessBankCount !== 0
          ) {
            this.setState({
              disableButton: false,
            });
          }
        }
        if (this.props.bankCounts !== undefined) {
          if (this.props.bankCounts.bankDetails !== undefined) {
            if (this.props.bankCounts.bankDetails.business !== undefined) {
              this.props.businessBankDetailsCount(
                this.props.bankCounts.bankDetails.business.value.Year
              );
            }
          }
        }

        if (this.props.loginReg !== undefined) {
          let path = this.props.loginReg.webLast_accessed_screen;
          if (path !== this.props.location.pathname) {
            this.props.webLastAccessedScreen(this.props.location.pathname);
          }
        }

        this.setState({
          headerText: "Business",
          formText: "business",
        });
        break;
      default:
        this.setState({
          headerText: "Main Applicant",
          formText: "mainApplicant",
        });
    }
  };
  gotoPreviousPage = () => {
    switch (this.props.location.pathname) {
      case "/bankDetails/mainApplicant":
        if (this.props.bankCounts === undefined) {
          this.props.history.push(this.props.location.getPrevPage);
        } else {
          this.props.history.push("/gstVerification");
        }

        break;
      case "/bankDetails/coApplicant":
        if (this.props.bankCounts === undefined) {
          this.props.history.push({
            pathname: "/bankDetails/business",
          });
        } else {
          if (this.props.bankCounts.bankDetails !== undefined) {
            if (this.props.bankCounts.bankDetails.business !== undefined) {
              if (this.props.bankCounts.bankDetails.business.value.Year === 0) {
                this.props.history.push({
                  pathname: "/bankDetails/mainApplicant",
                  getPrevPage: "/gstVerification",
                });
              } else {
                this.props.setInitialBankDetailsCount(
                  this.props.bankCounts.bankDetails["business"].value.Year
                );

                // existing
                // this.props.history.push("/bankDetails/mainApplicant/bankCount/upload/conclude");

                // new
                this.props.history.push("/bankDetails/business/bankCount/upload/conclude");
              }
            } else {
              this.props.history.push({
                pathname: "/bankDetails/business",
              });
            }
          }
        }

        break;
      case "/bankDetails/business":
        if (this.props.bankCounts === undefined) {
          //existing
          // this.props.history.push("/bankDetails/coApplicant");
          // new
          this.props.history.push({
            pathname: "/bankDetails/mainApplicant",
            getPrevPage: "/gstVerification",
          });
        } else {
          if (this.props.bankCounts.bankDetails !== undefined) {
            if (this.props.bankCounts.bankDetails.mainApplicant !== undefined) {
              if (this.props.bankCounts.bankDetails.mainApplicant.value.Year === 0) {
                // this.props.history.push("/bankDetails/coApplicant");
                this.props.history.push({
                  pathname: "/bankDetails/mainApplicant",
                  getPrevPage: "/gstVerification",
                });
              } else {
                this.props.setInitialBankDetailsCount(
                  this.props.bankCounts.bankDetails["mainApplicant"].value.Year
                );
                this.props.history.push("/bankDetails/mainApplicant/bankCount/upload/conclude");
              }
            } else {
              // this.props.history.push("/bankDetails/coApplicant");
              this.props.history.push({
                pathname: "/bankDetails/mainApplicant",
                getPrevPage: "/gstVerification",
              });
            }
          }
        }
        // this.props.setInitialBankDetailsCount(this.props.bankCounts.bankDetails["coApplicant"].value.Year)
        // this.props.history.push("/bankDetails/coApplicant/bankCount/upload/conclude")

        break;
      default:
        return null;
    }
  };



  validateBusinessOrSavingsChoosed = () => {
    let savingsPresent = [];
    if (
      this.props.bankCounts &&
      this.props.bankCounts.BankNameForMainAndCoAppAndBusiness !== undefined
    ) {
      for (let i = 1; i <= this.props.bank.mainCount; i++) {
        if (
          this.props.bankCounts.BankNameForMainAndCoAppAndBusiness[
          `Bank-${i}-Details-Main Applicant-type`
          ] !== undefined &&
          ((this.props.bankCounts.BankNameForMainAndCoAppAndBusiness[
            `Bank-${i}-Details-Main Applicant-type`
          ].value === "Saving") || (this.props.bankCounts.BankNameForMainAndCoAppAndBusiness[
            `Bank-${i}-Details-Main Applicant-type`
          ].value === "Current"))
        ) {
          savingsPresent.push(true);
        } else {
          savingsPresent.push(false);
        }
      }
    }
    if (
      this.props.bankCounts &&
      this.props.bankCounts.BankNameForMainAndCoAppAndBusiness !== undefined
    ) {
      for (let i = 1; i <= this.props.bank.businessCount; i++) {
        if (
          this.props.bankCounts.BankNameForMainAndCoAppAndBusiness[
          `Bank-${i}-Details-Business-type`
          ] !== undefined &&
          ((this.props.bankCounts.BankNameForMainAndCoAppAndBusiness[
            `Bank-${i}-Details-Business-type`
          ].value === "Saving") || (this.props.bankCounts.BankNameForMainAndCoAppAndBusiness[
            `Bank-${i}-Details-Business-type`
          ].value === "Current"))
        ) {
          savingsPresent.push(true);
        } else {
          savingsPresent.push(false);
        }
      }
    }

    return savingsPresent;

  }

  goToMachinePageCondition = () => {
      const businessType = customeGet(this.state.processVariable, 'businessType.value',null);
    if(!businessType)return;
      const {push} = this.props.history;
    if(businessType === 'BT001')return push("/machineDetails");
     push('/propertyDetails')
  }

  gotoNextPage = () => {
    switch (this.props.location.pathname) {
      case "/bankDetails/mainApplicant":
        if (this.props.bankCounts === undefined) {
          // new
          this.props.history.push("/bankDetails/business");
          //existing

          // this.props.history.push("/bankDetails/coApplicant");
        } else {
          if (this.props.bankCounts.bankDetails !== undefined) {
            if (this.props.bankCounts.bankDetails.mainApplicant !== undefined) {
              if (this.props.bankCounts.bankDetails.mainApplicant.value.Year === 0) {
                // new
                this.props.history.push("/bankDetails/business");
                //existing

                // this.props.history.push("/bankDetails/coApplicant");
              } else {
                if (this.props.bank.statusMainApplicantReached === true) {
                  this.props.setMainCount(this.props.bank.mainCount);
                } else {
                  if (this.props.bank.mainCount === 0) {
                    this.props.setMainCount(this.props.bank.mainCount + 1);
                  } else {
                    this.props.setMainCount(this.props.bank.mainCount);
                  }
                }
                // new
                // this.props.history.push("/bankDetails/bankName/coApplicant/bankCount");
                //existing

                this.props.history.push("/bankDetails/bankName/mainApplicant/bankCount");
              }
            }
          }
        }

        break;
      case "/bankDetails/coApplicant":
        const flowType = customeGet(this.props.containerState, `processVariableUpdateList.customer_productType.value`, null)
        const coAppCnt = customeGet(this.props.bankCounts, `bankDetails.coApplicant.value.Year`, null)
        if (flowType && flowType === 'stl' && (!coAppCnt)) {
          this.props.history.push('/insurerDetails')
          return;
        }
        if (this.props.bankCounts === undefined) {
          this.goToMachinePageCondition()
        } else {
          if (this.props.bankCounts.bankDetails !== undefined) {
            if (this.props.bankCounts.bankDetails.coApplicant !== undefined) {
              if (this.props.bankCounts.bankDetails.coApplicant.value.Year === 0) {

                let validatedSavingsOrCurrent = this.validateBusinessOrSavingsChoosed();

                if (validatedSavingsOrCurrent.includes(true)) {
                  this.goToMachinePageCondition();
                } else {
                  message.warning("need to choose one savings or current account for applicant / business");
                }

              } else {
                if (this.props.bank.statusCoApplicantReached === true) {
                  this.props.setCoCount(this.props.bank.coCount);
                } else {
                  if (this.props.bank.coCount === 0) {
                    this.props.setCoCount(this.props.bank.coCount + 1);
                  } else {
                    this.props.setCoCount(this.props.bank.coCount);
                  }
                }
                let validatedSavingsOrCurrent = this.validateBusinessOrSavingsChoosed();

                if (validatedSavingsOrCurrent.includes(true)) {
                  this.props.history.push("/bankDetails/bankName/coApplicant/bankCount");
                } else {
                  message.warning("need to choose one savings or current account for applicant / business");
                }

              }
            } else {
              // this.props.history.push("/bankDetails/business");
              let validatedSavingsOrCurrent = this.validateBusinessOrSavingsChoosed();
              if (validatedSavingsOrCurrent.includes(true)) {
                this.goToMachinePageCondition();
              } else {
                message.warning("Please upload any one savings or current account for Applicant / Business");
              }

            }
          }
        }

        break;
      case "/bankDetails/business":
        if (this.props.bankCounts === undefined) {
          //new

          this.props.history.push("/bankDetails/coApplicant");
        } else {
          if (this.props.bankCounts.bankDetails !== undefined) {
            if (this.props.bankCounts.bankDetails.business !== undefined) {
              if (this.props.bankCounts.bankDetails.business.value.Year === 0) {
                // existing
                // this.props.history.push("/machineDetails");
                // new
                this.props.history.push("/bankDetails/coApplicant");
              } else if (this.props.bankCounts.bankDetails.business.value.Year !== 0) {
                if (this.props.bank.statusBusinessReached === true) {
                  this.props.setBusiCount(this.props.bank.businessCount);
                } else {
                  if (this.props.bank.businessCount === 0) {
                    this.props.setBusiCount(this.props.bank.businessCount + 1);
                  } else {
                    this.props.setBusiCount(this.props.bank.businessCount);
                  }
                }

                this.props.history.push("/bankDetails/bankName/business/bankCount");
              }
            } else {
              let savingsPresent = [];
              if (
                this.props.bankCounts &&
                this.props.bankCounts.BankNameForMainAndCoAppAndBusiness !== undefined
              ) {
                for (let i = 1; i <= this.props.bank.mainCount; i++) {
                  if (
                    this.props.bankCounts.BankNameForMainAndCoAppAndBusiness[
                    `Bank-${i}-Details-Main Applicant-type`
                    ] !== undefined &&
                    ((this.props.bankCounts.BankNameForMainAndCoAppAndBusiness[
                      `Bank-${i}-Details-Main Applicant-type`
                    ].value === "Saving") || (this.props.bankCounts.BankNameForMainAndCoAppAndBusiness[
                      `Bank-${i}-Details-Main Applicant-type`
                    ].value === "Current"))
                  ) {
                    savingsPresent.push(true);
                  } else {
                    savingsPresent.push(false);
                  }
                }
              }
              if (savingsPresent.includes(true)) {
                this.props.history.push("/bankDetails/coApplicant");
              } else {
                message.warning("Please upload any one savings or current account for Applicant / Business");
              }
              // console.log(savingsPresent,"00000000000")
            }
          }
        }

        break;
      default:
        return null;
    }
  };
  render() {
    let languageSelection = {};
    if (this.props.loginReg !== undefined) {
      if (this.props.loginReg.selectLanguage.valueInfo) {
        if (this.props.loginReg.selectLanguage.valueInfo.currentLanguage) {
          languageSelection =
            IncomeText[this.props.loginReg.selectLanguage.valueInfo.currentLanguage][
            "IndexBankDetails"
            ];
        }
      }
    }
    let businessBottom = { ...languageSelection };
    let tamilText = this.props.loginReg.selectLanguage.valueInfo !== undefined &&
      this.props.loginReg.selectLanguage.valueInfo.currentLanguage === "Tamil"
      ? "tamilTextAvail"
      : "";

    if(this.props.location.pathname === "/bankDetails/business/bankCount/upload/conclude") return <BankDetailsConclude />
    return (
      <div>
        {this.state.headerText === "Main Applicant" && (
          <Header title={languageSelection["headerMain"]} phoneICon={true} mdText={true} />
        )}
        {this.state.headerText === "Co-Applicant" && (
          <Header title={languageSelection["headerCoApp"]} phoneICon={true} mdText={true} />
        )}
        {this.state.headerText === "Business" && (
          <Header title={languageSelection["headerBusiness"]} phoneICon={true} mdText={true} />
        )}
        {/* <Header title={`Bank Details - ${this.state.headerText}`} phoneICon={true} /> */}
        <div className="document_container isSliderTopTrue">
          <div className="status_slider_top">
            <SliderStatus step={5} value={25} />
          </div>
          <div className="incomeVerifyContainer">
            <div
              className={`bankDetails ${tamilText}`}
            >
              <span className="_two_header">{languageSelection["noOfBankApplicant"]}</span>

              {/* <span className="_two_header">do you have ?</span> */}
              <br />
              <form>
                <FormSection name="bankDetails">
                  <Field
                    name={this.state.formText}
                    component={BankAccountCounts}
                    label={"Accounts"}
                  />
                </FormSection>
              </form>
              <br />
              <span className={`second_text_${tamilText}`}>
                {this.props.location.pathname === "/bankDetails/business" ? businessBottom['countAllAccount'].replace('Personal', 'Business') : languageSelection["countAllAccount"]}
              </span>
              {/* <span className="second_text">Personal Bank Accounts.You</span>
            <span className="second_text">must include any Joint Bank</span>
            <span className="second_text">Accounts with your Co-Applicant</span> */}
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
    //reducer props to state
    formValue: getFormValues("GstUserDetails")(state),

    gstNumber: getFormValues("GstDetails")(state),
    bankUploads: getFormValues("CommonForMainAndCoAppAndBusiness")(state),
    bankCounts: getFormValues("bankDetails")(state),
    loginReg: state.loginReg,
    containerState: state.eligibilityContainer,
    bank: state.bank,
    loan:state.loan
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    setInitialBankDetailsCount: (data) => dispatch(setInitialBankDetailsCount(data)),
    businessBankDetailsCount: (data) => dispatch(businessBankDetailsCount(data)),
    coApplicantBankDetailsCount: (data) => dispatch(coApplicantBankDetailsCount(data)),
    mainApplicantBankDetailsCount: (data) => dispatch(mainApplicantBankDetailsCount(data)),
    setMainCount: (data) => dispatch(setMainCount(data)),
    setCoCount: (data) => dispatch(setCoCount(data)),
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
    setBusiCount: (data) => dispatch(setBusiCount(data)),
  };
};

let bankDetailsWraper = connect(mapStateToProps, mapDispatchToProps)(IndexBankDetails);

//redux form
const WraperBankDetails = reduxForm({
  form: "bankDetails",
  destroyOnUnmount: false,
})(bankDetailsWraper);
export default withRouter(WraperBankDetails);
