import React, { Component } from "react";
import Header from "../../../Helper/header/Header";
import { connect } from "react-redux";
import { withRouter } from "react-router";
import IncomeVerificationFooter from "../../IncomeVerificationFooter.jsx";
import { processVariableUpdate } from "../../../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
import { getFormValues } from "redux-form";
import { webLastAccessedScreen } from "../../../../store/actions/loginRegister";
import { IncomeText } from "../../../../assets/languageStrings/IncomeVerification/incomeText";
import { allShotUpdateVariable } from '../../../../store/actions/IncomeVerificationActionCreator';
import {
  updateBankDetailsCount,
  setInitialBankDetailsCount,
  setMainCount,
  setCoCount,
  setBusiCount,
} from "../../../../store/actions/BankDetailsActionCreator.js";
import SliderStatus from "../../../Helper/statusBar/Slider";
import "./bank.css";
import "../../index.css";
import SuccessTIckMark from "../../../Helper/successTickMark/SuccessTIckMark";
import { finBitNew, cartApi } from '../../../../constant/Api'
import { serviceApi } from "../../../../baseUrl/baseUrl";
import { customeGet } from '../../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant';
import { message } from "antd";

class BankDetailsConclude extends Component {
  constructor(props) {
    super(props);
    this.state = {
      typeOfApplicant: "",
      nextUploadValue: "",
      forUpdateWord: "",
      totalBankAccount: 0,
      totalAccount: [],
      currentBankCount: 0,
      hideButton: false,
      disableButton: false,
      sampleData: {
        statement_type: {
          type: "String",
          value: "scanned",
          valueInfo: {},
        },
        bank: {
          type: "String",
          value: "ICICI",
          valueInfo: {},
        },
        account_type: {
          type: "String",
          value: "SAVING",
          valueInfo: {},
        },
        isDocumentProtected: {
          type: "String",
          value: "NO",
          valueInfo: {},
        },
      },
    };
  }
  componentDidMount() {
    switch (this.props.location.pathname) {
      case "/bankDetails/mainApplicant/bankCount/upload/conclude":
        if (this.props.bankCounts) {
          if (this.props.bankCounts.bankDetails["mainApplicant"]) {
            let totalAccount = this.state.totalAccount;
            if (this.props.bankCounts.bankDetails["mainApplicant"].value.Year !== 0) {
              for (
                let i = 1;
                i <= this.props.bankCounts.bankDetails["mainApplicant"].value.Year;
                i++
              ) {
                totalAccount.push(i);
              }
            }
            this.setState({
              totalBankAccount: this.props.bankCounts.bankDetails["mainApplicant"].value.Year,
              totalAccount,
            });
          }
        }
        this.setState({
          typeOfApplicant: "Main Applicant",
          forUpdateWord: "Applicant",
          nextUploadValue: "Business",
          currentBankCount: this.props.bank.mainCount,
        });
        if (this.props.loginReg !== undefined) {
          let path = this.props.loginReg.webLast_accessed_screen;
          if (path !== this.props.location.pathname) {
            this.props.webLastAccessedScreen(this.props.location.pathname);
          }
        }
        break;
      case "/bankDetails/coApplicant/bankCount/upload/conclude":
        if (this.props.bankCounts) {
          if (this.props.bankCounts.bankDetails["coApplicant"]) {
            let totalAccount = this.state.totalAccount;
            if (this.props.bankCounts.bankDetails["coApplicant"].value.Year !== 0) {
              for (
                let i = 1;
                i <= this.props.bankCounts.bankDetails["coApplicant"].value.Year;
                i++
              ) {
                totalAccount.push(i);
              }
            }
            this.setState({
              totalBankAccount: this.props.bankCounts.bankDetails["coApplicant"].value.Year,
              totalAccount,
            });
          }
        }
        this.setState({
          typeOfApplicant: "Co-Applicant",
          forUpdateWord: "CoApplicant1",
          nextUploadValue: "machineDetails",
          currentBankCount: this.props.bank.coCount,
        });
        if (this.props.loginReg !== undefined) {
          let path = this.props.loginReg.webLast_accessed_screen;
          if (path !== this.props.location.pathname) {
            this.props.webLastAccessedScreen(this.props.location.pathname);
          }
        }
        break;
      case "/bankDetails/business/bankCount/upload/conclude":
        if (this.props.bankCounts) {
          if (this.props.bankCounts.bankDetails["business"]) {
            let totalAccount = this.state.totalAccount;
            if (this.props.bankCounts.bankDetails["business"].value.Year !== 0) {
              for (let i = 1; i <= this.props.bankCounts.bankDetails["business"].value.Year; i++) {
                totalAccount.push(i);
              }
            }
            this.setState({
              totalBankAccount: this.props.bankCounts.bankDetails["business"].value.Year,
              totalAccount,
            });
          }
        }
        this.setState({
          typeOfApplicant: "Business",
          forUpdateWord: "Business",
          nextUploadValue: "Co-Applicant",
          currentBankCount: this.props.bank.businessCount,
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

  removeBasedonNum = async (e, val) => {
    switch (this.props.location.pathname) {
      case "/bankDetails/mainApplicant/bankCount/upload/conclude":
        this.props.setMainCount(val + 1);
        // this.props.setInitialBankDetailsCount(val)
        this.props.history.push({
          pathname: "/bankDetails/mainApplicant/bankCount/upload",

        });
        break;
      case "/bankDetails/coApplicant/bankCount/upload/conclude":
        // this.props.setInitialBankDetailsCount(val)
        this.props.setCoCount(val + 1);
        this.props.history.push({ pathname: "/bankDetails/coApplicant/bankCount/upload", });

        break;
      case "/bankDetails/business/bankCount/upload/conclude":
        // this.props.setInitialBankDetailsCount(val)
        this.props.setBusiCount(val + 1);
        this.props.history.push({
          pathname: "/bankDetails/business/bankCount/upload",

        });

        break;
      default:
        return null;
    }
  };

  renderListAccount = ({ bankAccount, lang }) => {
    let listAccountCount = this.state.totalAccount;

    return listAccountCount.map((val, ind) => (
      <div kye={ind} className="wrapper" key={ind}>
        <div className="NumberValue">{val}</div>
        <div className={lang === 'Tamil' ? "letterSymbolTamil" : "letterSymbol"}>
          <p className="text">{`${bankAccount} ${val}`} </p>
          {this.props.bankUploads &&
            this.props.bankUploads.CommonForMainAndCoAppAndBusiness &&
            this.props.bankUploads.CommonForMainAndCoAppAndBusiness[
            `BankAccount-${val}-${this.state.typeOfApplicant}`
            ] ? (
            <span>{<SuccessTIckMark />}</span>
          ) : (
            <span style={{ display: "none" }}>{<SuccessTIckMark />}</span>
          )}

          {customeGet(this.props, `bankUploads.CommonForMainAndCoAppAndBusiness.BankAccount-${val}-${this.state.typeOfApplicant}`, null) ? (
            <div
              className="remove"
              onClick={() => { this.removeBasedonNum(null, ind); }}
            >
              {" "}
              {"remove"}
            </div>
          ) : (
            <div style={{ display: "none" }}>remove</div>
          )}
        </div>
      </div>
    ));
  };
  gotoPreviousPage = () => {
    switch (this.props.location.pathname) {
      case "/bankDetails/mainApplicant/bankCount/upload/conclude":
        this.props.history.push("/bankDetails/mainApplicant/bankCount/upload");
        break;
      case "/bankDetails/coApplicant/bankCount/upload/conclude":
        this.props.history.push("/bankDetails/coApplicant/bankCount/upload");
        break;
      case "/bankDetails/business/bankCount/upload/conclude":
        this.props.history.push("/bankDetails/business/bankCount/upload");
        break;
      default:
        return null;
    }
  };


  getBankNameAndCode = (data) => {
    let newBankNameAndCode = ""
    let bankDetails = this.props.bank.bankName;
    bankDetails.forEach((el) => {

      if (el.bankName === data) {
        newBankNameAndCode = `${el.bankCode}`
      }
    })

    return newBankNameAndCode
  }
  cartApiBankStatement = async (data, typeOfApplicantCount, typeOfApplicant) => {
    try {
      const cartApiResp = await serviceApi.post(cartApi, data);
      const bankDocId = customeGet(cartApiResp, 'data.data.docId', null);
      const keyVal = `${this.state.forUpdateWord}_cartUploadStatus_${typeOfApplicantCount}`;
      const { key, value, type } = {
        key: keyVal,
        value: bankDocId ? true : false,
        type: "Boolean"
      }
      await processVariableUpdate(
        this.props.loginReg.instanceID,
        key, value,
        this.props.loginReg.data,
        "Boolean"
      );
      await this.populateFieldPopulator(key, type, value);
      cartApiResp?.data?.message && message.info(cartApiResp?.data?.message)
      return customeGet(cartApiResp, 'data.data.status', 'Rejected') === "Submitted" ? true : false;
    } catch (error) {
      console.log(error.message)
    }
  }

  getFinBit = async (data, typeOfApplicantCount, typeOfApplicant) => {
    let result = "";
    const cartApiResp = await this.cartApiBankStatement(data, typeOfApplicantCount, typeOfApplicant);
    if (!cartApiResp) return cartApiResp;
    await serviceApi.post(finBitNew, data).then((res) => {
      result = res.data && res.data.status
    }).catch((err) => {
      result = false
    })

    return result;
  }

  get_userType = (type) => {
    switch (type) {
      case "Main Applicant":
        return "Applicant";

      case "Co-Applicant":
        return "CoApplicant";
      case "Business":
        return "Business"
      default:
        return ""
    }
  }
  populateFieldPopulator = (key, type, value) => {
    this.props.allShotUpdateVariable({ processVarName: key, type: type, value: value });
  };


  getData = async (typeOfApplicantCount, typeOfApplicant) => {

    if (this.props.bankCounts !== undefined) {

      if (this.props.bankCounts.BankNameForMainAndCoAppAndBusiness !== undefined && this.props.bankCounts.BankNameForMainAndCoAppAndBusiness[`Bank-${typeOfApplicantCount}-Details-${typeOfApplicant}-type`] !== undefined) {
        let bankName = this.props.bankCounts.BankNameForMainAndCoAppAndBusiness[
          `Bank-${typeOfApplicantCount}-Details-${typeOfApplicant}-bankName`
        ].value

        let data = {
          index: typeOfApplicantCount,
          statement_type: this.props.bankCounts.BankNameForMainAndCoAppAndBusiness[
            `Bank-${typeOfApplicantCount}-Details-${typeOfApplicant}-stmtType`
          ] !== undefined ? this.props.bankCounts.BankNameForMainAndCoAppAndBusiness[
            `Bank-${typeOfApplicantCount}-Details-${typeOfApplicant}-stmtType`
          ].value.toLowerCase() : "",
          bank: await this.getBankNameAndCode(bankName),
          account_type: this.props.bankCounts.BankNameForMainAndCoAppAndBusiness[`Bank-${typeOfApplicantCount}-Details-${typeOfApplicant}-type`].value.toUpperCase(),
          statement: this.props.bankUploads.CommonForMainAndCoAppAndBusiness[
            `BankAccount-${typeOfApplicantCount}-${typeOfApplicant}`
          ] !== undefined ? this.props.bankUploads.CommonForMainAndCoAppAndBusiness[
            `BankAccount-${typeOfApplicantCount}-${typeOfApplicant}`
          ].valueInfo && this.props.bankUploads.CommonForMainAndCoAppAndBusiness[
            `BankAccount-${typeOfApplicantCount}-${typeOfApplicant}`
          ].valueInfo.imageUrl : "",
          user_type: await this.get_userType(typeOfApplicant),
          doc_index: typeOfApplicantCount,
          password: this.props.bankCounts.BankNameForMainAndCoAppAndBusiness[
            `Bank-${typeOfApplicantCount}-Details-${typeOfApplicant}-password`
          ] !== undefined ? this.props.bankCounts.BankNameForMainAndCoAppAndBusiness[
            `Bank-${typeOfApplicantCount}-Details-${typeOfApplicant}-password`
          ].value : "",

        }


        let callFinBit = await this.getFinBit(data, typeOfApplicantCount, typeOfApplicant)


        if (callFinBit === true) {
          if (this.props.loginReg !== undefined && this.props.loginReg.instanceID !== "" && this.props.loginReg.data !== "") {

            await processVariableUpdate(
              this.props.loginReg.instanceID,
              `${this.state.forUpdateWord}_finBitError_${typeOfApplicantCount}`,
              true,
              this.props.loginReg.data,
              "Boolean"
            );
            await this.populateFieldPopulator(`${this.state.forUpdateWord}_finBitError_${typeOfApplicantCount}`, "Boolean", true)
            await processVariableUpdate(

              this.props.loginReg.instanceID,
              `${this.state.forUpdateWord}_finBitCallBackStatus_${typeOfApplicantCount}`,
              true,
              this.props.loginReg.data,
              "Boolean"
            );
            await this.populateFieldPopulator(`${this.state.forUpdateWord}_finBitCallBackStatus_${typeOfApplicantCount}`, "Boolean", true)
            await processVariableUpdate(

              this.props.loginReg.instanceID,
              'loanApproval_ErrReason',
              "",
              this.props.loginReg.data,
              "Boolean"
            );
            await this.populateFieldPopulator('loanApproval_ErrReason', "Boolean", "")
            await processVariableUpdate(
              this.props.loginReg.instanceID,
              `${this.state.forUpdateWord}_finBitErrorMsg_${typeOfApplicantCount}`,
              "cart response is pending",
              this.props.loginReg.data
            );
            await this.populateFieldPopulator(`${this.state.forUpdateWord}_finBitErrorMsg_${typeOfApplicantCount}`, "String", "finbit response is pending",)
            await processVariableUpdate(
              this.props.loginReg.instanceID,
              "manualCheck_Required",
              true,
              this.props.loginReg.data,
              "Boolean"
            );
            await this.populateFieldPopulator("manualCheck_Required", "Boolean", true)
            return true;
          }
        } else if (callFinBit){ message.info('Invalid Bank Statement please check ..');return false;}
        else {
          if (this.props.loginReg !== undefined && this.props.loginReg.instanceID !== "" && this.props.loginReg.data !== "") {

            await processVariableUpdate(
              this.props.loginReg.instanceID,
              `${this.state.forUpdateWord}_finBitError_${typeOfApplicantCount}`,
              false,
              this.props.loginReg.data,
              "Boolean"
            );
            await this.populateFieldPopulator(`${this.state.forUpdateWord}_finBitError_${typeOfApplicantCount}`, "Boolean", false)

            await processVariableUpdate(

              this.props.loginReg.instanceID,
              `${this.state.forUpdateWord}_finBitCallBackStatus_${typeOfApplicantCount}`,
              false,
              this.props.loginReg.data,
              "Boolean"
            );
            await this.populateFieldPopulator(`${this.state.forUpdateWord}_finBitCallBackStatus_${typeOfApplicantCount}`, "Boolean", false)

            await processVariableUpdate(

              this.props.loginReg.instanceID,
              'loanApproval_ErrReason',
              false,
              this.props.loginReg.data,
              "Boolean"
            );
            await this.populateFieldPopulator('loanApproval_ErrReason', "Boolean", false)
            await processVariableUpdate(
              this.props.loginReg.instanceID,
              `${this.state.forUpdateWord}_finBitErrorMsg_${typeOfApplicantCount}`,
              "",
              this.props.loginReg.data
            );
            await this.populateFieldPopulator(`${this.state.forUpdateWord}_finBitErrorMsg_${typeOfApplicantCount}`, "String", "",)

            await processVariableUpdate(
              this.props.loginReg.instanceID,
              "manualCheck_Required",
              false,
              this.props.loginReg.data,
              "Boolean"
            );
            await this.populateFieldPopulator("manualCheck_Required", "Boolean", false)
          }
        }


      }
    }
  }


  sampleHardCoded = async (typeOfApplicantCount, typeOfApplicant) => {
    let OriginalValue = [];
    if (this.props.bankCounts !== undefined) {
      if (this.props.bankCounts.BankNameForMainAndCoAppAndBusiness !== undefined) {

        for (let i = 1; i <= typeOfApplicantCount; i++) {
          let pro = this.props.bankCounts.BankNameForMainAndCoAppAndBusiness[
            `Bank-${i}-Details-${typeOfApplicant}-password`
          ] !== undefined ? this.props.bankCounts.BankNameForMainAndCoAppAndBusiness[
            `Bank-${i}-Details-${typeOfApplicant}-password`
          ].value === "" ? false : true : false;

          let accountType = this.props.bankCounts.BankNameForMainAndCoAppAndBusiness[
            `Bank-${i}-Details-${typeOfApplicant}-type`
          ].value.toUpperCase()
          let bankName = this.props.bankCounts.BankNameForMainAndCoAppAndBusiness[
            `Bank-${i}-Details-${typeOfApplicant}-bankName`
          ].value

          OriginalValue.push({
            bank: {
              type: "String",
              value: await this.getBankNameAndCode(bankName),
              valueInfo: {},
            },
            account_type: {
              type: "String",
              value: accountType,
              valueInfo: {},
            },
            isDocumentProtected: {
              type: "String",
              value: pro === false ? "NO" : true ? "YES" : "",
              valueInfo: {},
            },
            password: {
              type: "String",
              value: pro === true ? this.props.bankCounts.BankNameForMainAndCoAppAndBusiness[
                `Bank-${i}-Details-${typeOfApplicant}-password`
              ].value : "",
              valueInfo: {},
            },
            statement_type: {
              type: "String",
              value: this.props.bankCounts.BankNameForMainAndCoAppAndBusiness[
                `Bank-${typeOfApplicantCount}-Details-${typeOfApplicant}-stmtType`
              ] !== undefined ? this.props.bankCounts.BankNameForMainAndCoAppAndBusiness[
                `Bank-${typeOfApplicantCount}-Details-${typeOfApplicant}-stmtType`
              ].value : "",
              valueInfo: {},
            },
          });
        }

        if (this.props.loginReg) {
          if (this.props.loginReg.instanceID !== "" && this.props.loginReg.data !== "") {

            processVariableUpdate(
              this.props.loginReg.instanceID,
              `${this.state.forUpdateWord}_uploadDocumentsLogs`,
              JSON.stringify(OriginalValue),
              this.props.loginReg.data
            );
            await this.populateFieldPopulator(`${this.state.forUpdateWord}_uploadDocumentsLogs`, "String", JSON.stringify(OriginalValue),)


          }
        }
      }
    }
  };

  gotoNextPage = async () => {
    switch (this.props.location.pathname) {
      case "/bankDetails/mainApplicant/bankCount/upload/conclude":
        if (this.state.totalBankAccount) {
          if (this.state.currentBankCount) {
            if (this.state.currentBankCount < this.state.totalBankAccount) {

              // this.props.updateBankDetailsCount(this.state.currentBankCount);
              const respon = await this.getData(this.props.bank.mainCount, "Main Applicant");
              if (!respon) return '';
              this.props.setMainCount(this.state.currentBankCount + 1);
              this.props.history.push("/bankDetails/bankName/mainApplicant/bankCount");
            } else {

              const getRespon = await this.getData(this.props.bank.mainCount, "Main Applicant");
              if (!getRespon) return;
              this.sampleHardCoded(this.props.bank.mainCount, "Main Applicant");
              // this.props.setInitialBankDetailsCount(0);


              this.props.history.push("/bankDetails/business");



              // this.props.history.push("/bankDetails/coApplicant");
            }
          }
        }
        break;
      case "/bankDetails/coApplicant/bankCount/upload/conclude":
        if (this.state.totalBankAccount) {
          if (this.state.currentBankCount) {
            if (this.state.currentBankCount < this.state.totalBankAccount) {
              // this.props.updateBankDetailsCount(this.state.currentBankCount);
              const coAppGet = await this.getData(this.props.bank.mainCount, "Co-Applicant");
              if (!coAppGet) return;
              this.props.setCoCount(this.state.currentBankCount + 1);
              this.props.history.push("/bankDetails/bankName/coApplicant/bankCount");
            } else {
              this.sampleHardCoded(this.props.bank.coCount, "Co-Applicant");
              // this.props.setInitialBankDetailsCount(0);
              // this.props.history.push("/bankDetails/business");
              const coAppgetResp = await this.getData(this.props.bank.coCount, "Co-Applicant");
              if (!coAppgetResp) return;
              const flowType = customeGet(this.props.containerState, `processVariableUpdateList.customer_productType.value`, null)
              if (flowType && flowType === 'stl') {
                this.props.history.push('/insurerDetails')
                return;
              } else this.props.history.push("/machineDetails")
            }
          }
        }

        break;
      case "/bankDetails/business/bankCount/upload/conclude":

        if (this.state.totalBankAccount) {
          if (this.state.currentBankCount) {
            if (this.state.currentBankCount < this.state.totalBankAccount) {
              // this.props.updateBankDetailsCount(this.state.currentBankCount);
              const businesGet = await this.getData(this.props.bank.mainCount, "Business");
              if (!businesGet) return false;

              this.props.setBusiCount(this.state.currentBankCount + 1);
              this.props.history.push("/bankDetails/bankName/business/bankCount");
            } else {

              this.sampleHardCoded(this.props.bank.businessCount, "Business");
              // this.props.history.push("/machineDetails");
              const businessGet = await this.getData(this.props.bank.businessCount, "Business");
              if (!businessGet) return '';
              this.props.history.push("/bankDetails/coApplicant");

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
    let currentType = {}
    let clickNext = '';
    let coAppNext, businessNxt, multipleBankAcc;

    if (this.props.loginReg !== undefined) {
      if (this.props.loginReg.selectLanguage.valueInfo) {
        if (this.props.loginReg.selectLanguage.valueInfo.currentLanguage) {
          const language = this.props.loginReg.selectLanguage.valueInfo.currentLanguage ? this.props.loginReg.selectLanguage.valueInfo.currentLanguage : 'English'
          languageSelection =
            IncomeText[this.props.loginReg.selectLanguage.valueInfo.currentLanguage][
            "BankDetailsConclude"
            ];
          currentType = IncomeText[language].bankDetailOwnerGet
          const { clickNextMachine, clickNextCoAppBnk, clickbusinessBank, clickNxtUploadBus } = IncomeText[language].IncomeVerificationWelcome;
          clickNext = clickNextMachine;
          coAppNext = clickNextCoAppBnk;
          businessNxt = clickbusinessBank;
          multipleBankAcc = clickNxtUploadBus
        }
      }
    }
    let makeHeader = languageSelection["bankDetails"].replace("X", `${this.state.typeOfApplicant.includes('Main Applicant') ? currentType.mainApp : this.state.typeOfApplicant.includes('Business') ? currentType.business : currentType.coApp}`);
    let declaredAccounts = languageSelection["declaredAccounts"].replace("X", `${this.state.totalBankAccount}`)
    let declaredAccount = languageSelection['declaredAccount'].replace("X", `${this.state.totalBankAccount}`);
    const path = this.props.location.pathname;
    const morethanOneAcc = this.state.currentBankCount && this.state.totalBankAccount && (this.state.currentBankCount < this.state.totalBankAccount) ? true : false;
    let currentFlow = path === '/bankDetails/coApplicant/bankCount/upload/conclude' ? clickNext : path === '/bankDetails/mainApplicant/bankCount/upload/conclude' ? businessNxt : this.props.location.pathname.includes('/conclude') ? coAppNext : ''
    return (
      <div>
        <Header title={makeHeader} phoneICon={true} mdText={false} />
        <div className="document_container isSliderTopTrue">
          <div className="status_slider_top">
            <SliderStatus step={5} value={25} />
          </div>
          <div className="incomeVerifyContainer">
            <div
              style={{
                marginTop: "1%",

                width: "338px",

                minHeight: "45vh",
              }}
            >

              {this.state.totalBankAccount > 1 ? <span className="bank_total_declared">{declaredAccounts}</span> : <span className="bank_total_declared">{declaredAccount}</span>}
              <br />

              <div style={{ marginTop: "50px" }}>{this.renderListAccount(languageSelection)}</div>


            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                'min-width': "320px",
                'max-width': '360px',
                alignItems: "center",
              }}
            >
              {!currentFlow || morethanOneAcc ? <>
                <span className="headerOne">
                  {multipleBankAcc.replace('2', `${this.state.currentBankCount + 1}`)}
                </span>

              </> : <span className="headerOne">{currentFlow}</span>}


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
    bankUploads: getFormValues("CommonForMainAndCoAppAndBusiness")(state),
    bank: state.bank,
    loginReg: state.loginReg,
    containerState: state.eligibilityContainer,

  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    updateBankDetailsCount: (data) => dispatch(updateBankDetailsCount(data)),
    setInitialBankDetailsCount: (data) => dispatch(setInitialBankDetailsCount(data)),
    setMainCount: (data) => dispatch(setMainCount(data)),
    setCoCount: (data) => dispatch(setCoCount(data)),
    setBusiCount: (data) => dispatch(setBusiCount(data)),
    webLastAccesssedScreen: (data) => dispatch(webLastAccessedScreen(data)),
    allShotUpdateVariable: data => dispatch(allShotUpdateVariable(data)),
  };
};

let bankConcludeWraper = connect(mapStateToProps, mapDispatchToProps)(BankDetailsConclude);

//redux form
// const WraperBankUploadDetails = reduxForm({
//     form: "CommonForMainAndCoAppAndBusiness",
//     destroyOnUnmount: false
// })(bankUploadWraper);
export default withRouter(bankConcludeWraper);
