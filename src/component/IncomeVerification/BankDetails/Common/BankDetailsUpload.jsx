import React, { Component } from "react";
import Header from "../../../Helper/header/Header";
import { connect } from "react-redux";
import { withRouter } from "react-router";
import Uploader from "../../../Helper/Uploader/Uploader";
import Modal from "react-modal";
import spinner from "../../../../assets/images/loading.gif";
import IncomeVerificationFooter from "../../IncomeVerificationFooter.jsx";
import { IncomeText } from "../../../../assets/languageStrings/IncomeVerification/incomeText";
import {
  setReachedStatus,
  setCoApplicantReachedStatus,
  setBusinessReachedStatus,
  DecreaseBankDetailsCount,
} from "../../../../store/actions/BankDetailsActionCreator.js";
import { webLastAccessedScreen } from "../../../../store/actions/loginRegister";
import {
  FormSection,
  getFormValues,
  reduxForm,
  Field,
  //   getFormSyncErrors,
  //   isValid
} from "redux-form";
import "./bank.css";
import {
  documentProofDataUpdateHandler,
} from "../../../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
import { allShotUpdateVariable } from '../../../../store/actions/IncomeVerificationActionCreator'
import SliderStatus from "../../../Helper/statusBar/Slider";
import {isMobileDevice} from '../../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection';
import {addMobileCssStyles } from '../../../../chatBot'
class BankDetailsUpload extends Component {
  constructor(props) {
    super(props);
    this.state = {
      typeOfApplicant: "",
      currentBankCount: "",
      overAllBankCount: "",
      hideButton: false,
      disableButton: true,
      forVariableUpdate: "",
      Open: false,
    };
  }
  componentDidMount() {
    switch (this.props.location.pathname) {
      case "/bankDetails/mainApplicant/bankCount/upload":
        if (this.props.location.paramsCount === undefined) {
          if (this.props.bank) {
            if (this.props.bankCounts !== undefined) {
              if (this.props.bankCounts.bankDetails) {
                if (this.props.bankCounts.bankDetails["mainApplicant"]) {
                  if (
                    this.props.bank.mainCount ===
                    this.props.bankCounts.bankDetails["mainApplicant"].value.Year
                  ) {
                    this.props.setReachedStatus(true);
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
                }
              }
            } else {
              this.setState({
                currentBankCount: this.props.bank.mainCount,
              });
            }
          }
          if (this.props.bankUploads !== undefined) {
            if (this.props.bankUploads.CommonForMainAndCoAppAndBusiness !== undefined) {
              if (
                this.props.bankUploads.CommonForMainAndCoAppAndBusiness[
                `BankAccount-${this.props.bank.statusMainApplicantReached === false
                  ? this.props.bank.mainCount
                  : this.props.bank.mainCount
                }-Main Applicant`
                ]
              ) {
                if (
                  Object.keys(
                    this.props.bankUploads.CommonForMainAndCoAppAndBusiness[
                    `BankAccount-${this.props.bank.statusMainApplicantReached === false
                      ? this.props.bank.mainCount
                      : this.props.bank.mainCount
                    }-Main Applicant`
                    ]
                  ).length
                ) {
                  this.setState({
                    disableButton: false,
                  });
                }
              } else {
                this.setState({
                  disableButton: true,
                });
              }
            }
          }
        } else {
          if (this.props.bankUploads !== undefined) {
            if (this.props.bankUploads.CommonForMainAndCoAppAndBusiness !== undefined) {
              if (
                this.props.bankUploads.CommonForMainAndCoAppAndBusiness[
                `BankAccount-${this.props.location.paramsCount.count}-Main Applicant`
                ]
              ) {
                if (
                  Object.keys(
                    this.props.bankUploads.CommonForMainAndCoAppAndBusiness[
                    `BankAccount-${this.props.location.paramsCount.count}-Main Applicant`
                    ]
                  ).length
                ) {
                  this.setState({
                    disableButton: false,
                  });
                }
              } else {
                this.setState({
                  disableButton: true,
                });
              }
            }
          }
          this.setState({
            currentBankCount: this.props.location.paramsCount.count,
          });
        }

        this.setState({
          typeOfApplicant: "Main Applicant",
          forVariableUpdate: "Applicant",
        });
        if (this.props.loginReg !== undefined) {
          let path = this.props.loginReg.webLast_accessed_screen;
          if (path !== this.props.location.pathname) {
            this.props.webLastAccessedScreen(this.props.location.pathname);
          }
        }
        break;
      case "/bankDetails/coApplicant/bankCount/upload":
        if (this.props.location) {
          if (this.props.location.paramsCount !== undefined) {
            if (this.props.location.paramsCount.count) {
              this.setState({
                currentBankCount: this.props.location.paramsCount.count,
              });
            }
          }
        }
        if (this.props.bank) {
          if (this.props.bankCounts !== undefined) {
            if (this.props.bankCounts.bankDetails) {
              if (this.props.bankCounts.bankDetails["coApplicant"]) {
                if (
                  this.props.bank.coCount ===
                  this.props.bankCounts.bankDetails["coApplicant"].value.Year
                ) {
                  this.props.setCoApplicantReachedStatus(true);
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
              }
            }
          } else {
            this.setState({
              currentBankCount: this.props.bank.coCount,
            });
          }
        }
        if (this.props.bankUploads !== undefined) {
          if (this.props.bankUploads.CommonForMainAndCoAppAndBusiness !== undefined) {
            if (
              this.props.bankUploads.CommonForMainAndCoAppAndBusiness[
              `BankAccount-${this.props.bank.statusMainApplicantReached === false
                ? this.props.bank.coCount
                : this.props.bank.coCount
              }-Co-Applicant`
              ]
            ) {
              if (
                Object.keys(
                  this.props.bankUploads.CommonForMainAndCoAppAndBusiness[
                  `BankAccount-${this.props.bank.statusMainApplicantReached === false
                    ? this.props.bank.coCount
                    : this.props.bank.coCount
                  }-Co-Applicant`
                  ]
                ).length
              ) {
                this.setState({
                  disableButton: false,
                });
              }
            } else {
              this.setState({
                disableButton: true,
              });
            }
          }
        }
        this.setState({
          typeOfApplicant: "Co-Applicant",
          forVariableUpdate: "CoApplicant1",
        });
        if (this.props.loginReg !== undefined) {
          let path = this.props.loginReg.webLast_accessed_screen;
          if (path !== this.props.location.pathname) {
            this.props.webLastAccessedScreen(this.props.location.pathname);
          }
        }
        break;
      case "/bankDetails/business/bankCount/upload":
        if (this.props.location) {
          if (this.props.location.paramsCount !== undefined) {
            if (this.props.location.paramsCount.count) {
              this.setState({
                currentBankCount: this.props.location.paramsCount.count,
              });
            }
          }
        }
        if (this.props.bank) {
          if (this.props.bankCounts !== undefined) {
            if (this.props.bankCounts.bankDetails) {
              if (this.props.bankCounts.bankDetails["business"]) {
                if (
                  this.props.bank.businessCount ===
                  this.props.bankCounts.bankDetails["business"].value.Year
                ) {
                  this.props.setBusinessReachedStatus(true);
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
              }
            }
          } else {
            this.setState({
              currentBankCount: this.props.bank.businessCount,
            });
          }
        }
        if (this.props.bankUploads !== undefined) {
          if (this.props.bankUploads.CommonForMainAndCoAppAndBusiness !== undefined) {
            if (
              this.props.bankUploads.CommonForMainAndCoAppAndBusiness[
              `BankAccount-${this.props.bank.statusMainApplicantReached === false
                ? this.props.bank.businessCount
                : this.props.bank.businessCount
              }-Business`
              ]
            ) {
              if (
                Object.keys(
                  this.props.bankUploads.CommonForMainAndCoAppAndBusiness[
                  `BankAccount-${this.props.bank.statusMainApplicantReached === false
                    ? this.props.bank.businessCount
                    : this.props.bank.businessCount
                  }-Business`
                  ]
                ).length
              ) {
                this.setState({
                  disableButton: false,
                });
              }
            } else {
              this.setState({
                disableButton: true,
              });
            }
          }
        }
        this.setState({
          typeOfApplicant: "Business",
          forVariableUpdate: "Business",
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

  componentDidUpdate(prevProps) {
    if (prevProps.bankUploads !== this.props.bankUploads) {
      if (this.props.bankUploads) {
        if (this.props.bankUploads.CommonForMainAndCoAppAndBusiness !== undefined) {
          if (
            Object.keys(
              this.props.bankUploads.CommonForMainAndCoAppAndBusiness[
              `BankAccount-${this.state.currentBankCount}-${this.state.typeOfApplicant}`
              ]
            ).length
          ) {
            this.setState({
              disableButton: false,
            });
          }
        }
      }
    }
  }

  gotoPreviousPage = () => {
    switch (this.props.location.pathname) {
      case "/bankDetails/mainApplicant/bankCount/upload":
        if (this.props.location) {
          if (this.props.location.paramsCount !== undefined) {
            if (this.props.location.paramsCount.count) {
              this.props.history.push("/bankDetails/mainApplicant/indepth")
              // this.props.history.push({
              //   pathname: "/bankDetails/mainApplicant/bankCount",
              //   count: this.props.location.paramsCount.count,
              // });
            }
          } else {
            this.props.history.push("/bankDetails/mainApplicant/indepth")
            // this.props.history.push("/bankDetails/mainApplicant/bankCount");
          }
        }

        break;
      case "/bankDetails/coApplicant/bankCount/upload":
        if (this.props.location) {
          if (this.props.location.paramsCount !== undefined) {
            if (this.props.location.paramsCount.count) {
              // this.props.history.push({
              //   pathname: "/bankDetails/coApplicant/bankCount",
              //   count: this.props.location.paramsCount.count,
              // });
              this.props.history.push("/bankDetails/coApplicant/indepth")

            }
          } else {
            // this.props.history.push("/bankDetails/coApplicant/bankCount");
            this.props.history.push("/bankDetails/coApplicant/indepth")

          }
        }

        break;
      case "/bankDetails/business/bankCount/upload":
        // this.props.history.goBack();
        if (this.props.location) {
          if (this.props.location.paramsCount !== undefined) {
            if (this.props.location.paramsCount.count) {
              // this.props.history.push({
              //   pathname: "/bankDetails/business/bankCount",
              //   count: this.props.location.paramsCount.count,
              // });
              this.props.history.push("/bankDetails/business/indepth")

            }
          } else {
            this.props.history.push("/bankDetails/business/indepth")
          }
        }

        break;
      default:
        return null;
    }
  };

  populateFieldPopulator = async (key, type, value) => {

    await this.props.allShotUpdateVariable({ processVarName: key, type: type, value: value });
  };

  uploadBankDetails = async () => {
    let uploadUrl = this.props.bankUploads.CommonForMainAndCoAppAndBusiness[
      `BankAccount-${this.state.currentBankCount}-${this.state.typeOfApplicant}`
    ];


    let ApiResult = [];
    if (this.props.loginReg) {
      if (this.props.loginReg.instanceID !== "" && this.props.loginReg.data !== "") {
        let documentUpload = await documentProofDataUpdateHandler(
          this.props.loginReg.instanceID,
          `${this.state.forVariableUpdate}_BankStmtPdf_${this.state.currentBankCount}`,
          uploadUrl,
          this.props.loginReg.data
        );
        let {
          imageInfo: { imageType, imageName },
          imageUrl,
        } = uploadUrl["valueInfo"];
        let value = JSON.stringify({ contentType: imageType, fileName: imageName, url: imageUrl, });
        this.populateFieldPopulator(`${this.state.forVariableUpdate}_BankStmtPdf_${this.state.currentBankCount}`, "String", value)

        ApiResult.push(documentUpload);
      }
    }

    return ApiResult;
  };

  gotoNextPage = async () => {
    switch (this.props.location.pathname) {
      case "/bankDetails/mainApplicant/bankCount/upload":
        if (this.props.bankUploads) {
          if (this.props.bankUploads.CommonForMainAndCoAppAndBusiness !== undefined) {
            this.setState({
              Open: true,
            });
            let mainApplicantResult = await this.uploadBankDetails();

            if (mainApplicantResult.includes(false) === false) {
              this.setState({
                Open: false,
              });
              this.props.history.push("/bankDetails/mainApplicant/bankCount/upload/conclude");
            } else {
              this.setState({
                Open: false,
              });
              this.props.history.push("/bankDetails/mainApplicant/bankCount/upload");
            }
          }
        }

        break;
      case "/bankDetails/coApplicant/bankCount/upload":
        if (this.props.bankUploads) {
          if (this.props.bankUploads.CommonForMainAndCoAppAndBusiness !== undefined) {
            this.setState({
              Open: true,
            });
            let coApplicantResult = await this.uploadBankDetails();

            if (coApplicantResult.includes(false) === false) {
              this.setState({
                Open: false,
              });
              this.props.history.push("/bankDetails/coApplicant/bankCount/upload/conclude");
            } else {
              this.setState({
                Open: false,
              });
              this.props.history.push("/bankDetails/coApplicant/bankCount/upload");
            }
          }
        }

        break;
      case "/bankDetails/business/bankCount/upload":
        if (this.props.bankUploads) {
          if (this.props.bankUploads.CommonForMainAndCoAppAndBusiness !== undefined) {
            this.setState({
              Open: true,
            });
            let businessResult = await this.uploadBankDetails();

            if (businessResult.includes(false) === false) {
              this.setState({
                Open: false,
              });
              this.props.history.push("/bankDetails/business/bankCount/upload/conclude");
            } else {
              this.setState({
                Open: false,
              });
              this.props.history.push("/bankDetails/business/bankCount/upload");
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
            "BankDetailsUpload"
            ];
        }
      }
    }
    let head = languageSelection['bankAccount']
    let newHeader = head.replace("Z",`${this.state.currentBankCount}`);
    
    
    let uploadStmnt = languageSelection["uploadLatestStatmnt"];
    let textForUploadStmt = uploadStmnt.replace("X",`${this.state.currentBankCount}`)
    const mobileDevice = isMobileDevice();
    let heaterStr ={};
    if(languageSelection.hasOwnProperty('header')){
      const language = this.props.loginReg.selectLanguage.valueInfo.currentLanguage ?this.props.loginReg.selectLanguage.valueInfo.currentLanguage:'English'
      heaterStr =IncomeText[language].bankDetailOwnerGet
    }
    addMobileCssStyles(mobileDevice);
    let applicantBasedHeader = newHeader.replace("YYYY",`${this.state.typeOfApplicant === 'Main Applicant'?heaterStr.mainApp:this.state.typeOfApplicant.includes('Business')?heaterStr.business:heaterStr.coApp}`)
    return (
      <div>
        <Header
          title={applicantBasedHeader}
          phoneICon={true}
          mdText={true}
        />
        <div className="document_container isSliderTopTrue">
          <div className="status_slider_top">
            <SliderStatus step={5} value={25} />
          </div>
          <div className='bankDocUploadContainer' >
            <span className="_one_header">{textForUploadStmt}</span>
            <br />
            <form >
              <FormSection name="CommonForMainAndCoAppAndBusiness">
                <Field
                  name={`BankAccount-${this.state.currentBankCount}-${this.state.typeOfApplicant}`}
                  docName={"BankAccountUploader"}
                  type={"withoutParser"}
                  hideIcon={false}
                  component={Uploader}
                  size={"lg-box"}
                />
              </FormSection>
            </form>
            <br />
            <span className="text_setters">{languageSelection["impNote"]}</span>
            <br />
            <span className="text_setter">
              {languageSelection['verifyFast']}
              {/* For fast verification, original PDFs of Bank Statements are preferred. */}
            </span>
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

        <Modal isOpen={this.state.Open} contentLabel="" className="Modal">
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
    bankCounts: getFormValues("bankDetails")(state),
    bankUploads: getFormValues("CommonForMainAndCoAppAndBusiness")(state),
    bank: state.bank,
    loginReg: state.loginReg,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    setReachedStatus: (data) => dispatch(setReachedStatus(data)),
    setCoApplicantReachedStatus: (data) => dispatch(setCoApplicantReachedStatus(data)),
    setBusinessReachedStatus: (data) => dispatch(setBusinessReachedStatus(data)),
    DecreaseBankDetailsCount: (data) => dispatch(DecreaseBankDetailsCount(data)),
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
    allShotUpdateVariable: data => dispatch(allShotUpdateVariable(data))

  };
};

let bankUploadWraper = connect(mapStateToProps, mapDispatchToProps)(BankDetailsUpload);

//redux form
const WraperBankUploadDetails = reduxForm({
  form: "CommonForMainAndCoAppAndBusiness",
  destroyOnUnmount: false,
})(bankUploadWraper);
export default withRouter(WraperBankUploadDetails);
