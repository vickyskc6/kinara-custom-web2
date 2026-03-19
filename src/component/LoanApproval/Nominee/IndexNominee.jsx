import React, { Component } from "react";
import { withRouter } from "react-router";
import Header from "../../Helper/header/Header";
import { connect } from "react-redux";
import IncomeVerificationFooter from "../../IncomeVerification/IncomeVerificationFooter";
import { message } from "antd";
import { LoanLanguageStrings } from "../../IncomeVerification/LanguageCheck";
import {
  allProcessVarUpdateHandler,
  currentStageUpdate,
  formSubmitTastCompletionReq,
} from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import { getFormValues, reduxForm } from "redux-form";
import Modal from "react-modal";
import "../../IncomeVerification/index.css";
import { loanApprovalProcessVarUpdate, coAppCountForAddrDec, coAppCountForOvdDec, currentForm } from "../../../store/actions/loanApprovalActionCreator.js";
import { formDownLoad } from "../../../store/actions/IncomeVerificationActionCreator";
import { eligibilityCheckTaskComplete, pushDataDW } from "../../../constant/Api";
import { webLastAccessedScreen } from "../../../store/actions/loginRegister";
import spinner from "../../../assets/images/loading.gif";
import { Button } from "antd";
import { DownloadOutlined } from '@ant-design/icons';

// import SliderStatus from '../../Helper/statusBar/Slider'
import "./indexNominee.css";
import { declarationFormHandler, digitalLoanApplication } from './DeclarationForm';
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import { serviceApi } from '../../../baseUrl/baseUrl';
import SliderStatus from '../../Helper/statusBar/Slider';
import { checkPostMsgStatus, getPlatform } from "../../../chatBot";
import { getFieldValues } from "../../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
import { getDynamicVariables } from "../../BillDiscounting/commonMethod";

class IndexNominee extends Component {
  constructor(props) {
    super(props);
    this.state = {
      disableButton: false,
      hideButton: false,
      backColor: "#FFFFFF",
      border: "1px solid #CC363F",
      textColor: "change_Nomi",
      openLoadModal: false,
      buttonClass: '',
      nomineeDetails: {
        name: '',
        nominee: '',
        label: ''
      }
    };
  }
  componentDidUpdate(prevProps, prevState) {
    if (this.props.location.pathname === '/nomineeDetails/digitalForm' && this.props.location.pathname !== prevProps.location.pathname) {
      this.setState((prevState) => {
        return {
          ...prevState,
          disableButton: this.props.incomeForm.digitalFormDownload,
        }
      })
    }
  }
  componentDidMount() {
    if (this.props.loginReg) {
      let path = this.props.loginReg.webLast_accessed_screen;
      this.getNomineeHandler('', this.props.loan.existingValues)
      if (path !== this.props.location.pathname) {
        this.props.webLastAccessedScreen(this.props.location.pathname);
      }
    }
  }
  downloadImgfile = () => {
    let timer;
    return () => {
      if (timer) clearTimeout(timer)
      timer = setTimeout(async () => {



        const imageUrl = await digitalLoanApplication()
        if (!imageUrl.loanApplicationFormUrl) return message.info(imageUrl)
        const resp = imageUrl.loanApplicationFormUrl ? JSON.parse(imageUrl.loanApplicationFormUrl).url : imageUrl;
        let element = document.createElement("a");
        if (getPlatform()) {
          element.setAttribute("href", `download:${resp}`);
        } else element.setAttribute("href", resp);
        element.setAttribute("download", 'digitalFrom.pdf');
        element.setAttribute("target", "_blank");
        element.style.display = "none";
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
        this.props.formDownLoad({ status: false, url: resp })
        const status = checkPostMsgStatus({ name: 'downloadStatus' })
        if (status || !getPlatform()) {
          this.setState((prevState) => {
            return {
              ...prevState,
              disableButton: false,
            }
          })
        }
      }, 300);
    }
  }
  gotoPreviousPage = () => {
    switch (this.props.location.pathname) {
      case "/nomineeDetails":
        this.props.history.push("mainCoEmail");
        break;
      default:
        this.props.history.goBack()
        return null;
    }
  };
  populateFieldPopulator = (key, type, value) => {
    this.props.loanApprovalProcessVarUpdate({ processVarName: key, type: type, value: value });
  };

  formsubmit = async (data, type, business, process) => {
    if (this.props.loginReg !== undefined) {
      let submitFormResp = await formSubmitTastCompletionReq(data, type, business, process);
      if (submitFormResp) {
        currentStageUpdate(this.props.loginReg.setInstanceIdFromLink, "");
        // history.push("/eligibilityCheck/eligibilityCheckStatus");
        // setModalOpenHandler(false);
        // }

        // } else if (!submitFormResp) {
        // history.push("/eligibilityCheck/eligibilityCheckStatus");
        // setModalOpenHandler(false);
        // }
      } else if (!submitFormResp) {
        message.info('something went wrong please try again')
        //eligibility success and spoke value failed cased
        // setModalOpenHandler(false);
        // history.push(`${path}/kycOnProgress`);
      }
      return submitFormResp
    }
  };

  formSixtyAddrDeclation = async () => {


    // if(this.props.loan.getTaskForIndexLoanApproval.name === "Pre-Disbursement Questionnaire")return  this.props.history.push('/goodBusiness')
    const isValidData = this.props.loan.existingValues;

    const doc = declarationFormHandler(isValidData);
    const getKey = Object.keys(doc);
    this.props.coAppOvdCountUpdate(doc);
    // this.props.history.push(`${doc[getKey[0]]}`)
    if (getKey.length) this.props.currentForm({ [getKey[0]]: doc[getKey[0]][0] });
    if (getKey.length && doc[getKey[0]][0]) { this.props.history.push(`${doc[getKey[0]][0]}`); return; }

    if (this.props.loan.existingValues.Applicant_udhyogRegAvailable.value === 'NO' && 12 > 22) { // udyog is mandatory that's why i return this statement as false
      this.props.history.push({ pathname: "/nomineeAdhaar", from: "/nomineeDetails", });
    } else if (this.props.loan.existingValues.Applicant_udhyogRegAvailable.value) {
      if (this.props.loan.getTaskForIndexLoanApproval.name !== "Pre-Disbursement Questionnaire" || this.props.loan.getTaskForIndexLoanApproval.name === "Pre-Disbursement Questionnaire") return this.props.history.push({ pathname: "/nomineeDetails/digitalForm", from: "/nomineeDetails", });
      await this.formsubmit(
        this.props.loan.getTaskForIndexLoanApproval.id,
        eligibilityCheckTaskComplete.taskcomplete,
        this.props.loan.existingValues.eligibile_BusinessName.value,
        "eligibile_BusinessName"
      );
    }
  }

  getNomineeHandler = (filterVal = '', formValues) => {

    const listOfCoApp = [
      'applicantInsuranceInvolved',
      'coApp1InsuranceInvolved',
      `coApp2InsuranceInvolved`,
      'coApp3InsuranceInvolved',
      'coApp4InsuranceInvolved',
      'coApp5InsuranceInvolved'
    ].filter(v => v !== filterVal)
    let insuranceHolder = listOfCoApp.reduce((obj, v) => {
      const getValue = formValues[v] && formValues[v].value;
      if (getValue && !obj[getValue]) obj[getValue] = v;
      return obj;

    }, {});
    // return nomineeList;
    const languageGet = customeGet(this.props, 'loginReg.selectLanguage.valueInfo.currentLanguage', "English")
    let language = LoanLanguageStrings(languageGet)
    // let language = LoanLanguageStrings("Tamil")
    function getLabel(nomineeType) {
      return {
        textOne: language['lifeProceed'],
        textTwo: nomineeType === 'applicantInsuranceInvolved' ? language['coNominee'] : language['appNominee'],
        textThree: language['agreeNominee']
      }
    }

    function getNomineeType(nominee) {
      let businessRegistered = getFieldValues(formValues, "businessRegistered");
      let customer_productType = getFieldValues(formValues, 'customer_productType')
      const isFamilyFlow = businessRegistered === "LC001" && !['lap','combo'].includes(customer_productType);

      return nominee === 'applicantInsuranceInvolved' ? isFamilyFlow ? ['CoApp_Family'] : ['CoApp1', 'CoApp2', 'CoApp3', 'CoApp4', 'CoApp5'] : ['Applicant']
    };
    let resultData = {};
    if (insuranceHolder.fullyInvolved) {
      resultData = {
        nominee: getNomineeType(insuranceHolder.fullyInvolved),
        name: insuranceHolder.fullyInvolved, label: getLabel(insuranceHolder.fullyInvolved)
      }
    } else if (insuranceHolder.partiallyInvolved) {
      resultData = {
        nominee: getNomineeType(insuranceHolder.partiallyInvolved),
        name: insuranceHolder.partiallyInvolved, label: getLabel(insuranceHolder.partiallyInvolved)
      }
    } else if (insuranceHolder.notInvolved) {
      resultData = {
        nominee: getNomineeType(insuranceHolder.notInvolved),
        name: insuranceHolder.notInvolved, label: getLabel(insuranceHolder.notInvolved)
      };
    }

    this.setState({
      nomineeDetails: resultData
    })

  }

  getNomineeDetails = (formValues, nomineeDetails) => {
    const coAppPerson = formValues.CoApplicantPerson && formValues.CoApplicantPerson.value && formValues.CoApplicantPerson.value;
    const maritalStatus = formValues.ApplicantMarriedStatus.value;
    if (formValues.ApplicantMarriedStatus && maritalStatus && nomineeDetails[0] === 'CoApp_Family') {
      if (maritalStatus==="YES") {
        if (formValues.gender && formValues.gender.value && formValues.gender.value==="GN001") {
          return "Wife"
        } else {
          return "Husband"
        }
      } else if (maritalStatus==="NO") {
        if (coAppPerson === 'AE001') {
          if (formValues.CoApp_Family_gender && formValues.CoApp_Family_gender.value==="GN001") {
            return "Father"
          } else {
            return "Mother"
          }
        }
        else if (coAppPerson === "AE002") {
          if (formValues.CoApp_Family_gender && formValues.CoApp_Family_gender.value==="GN001") {
            return "Son"
          } else {
            return "Daughter"
          }
        } else if (coAppPerson === "AE003") {
          if (formValues.CoApp_Family_gender && formValues.CoApp_Family_gender.value==="GN001") {
            return "Brother"
          } else {
            return "Sister"
          }
        } else if (coAppPerson === "AE004") {
          if (formValues.CoApp_Family_gender && formValues.CoApp_Family_gender.value==="GN001") {
            return "Son-in-Law"
          } else {
            return "Daughter-in-law"
          }
        }
      }
    }

    if (formValues.ApplicantMarriedStatus && maritalStatus && nomineeDetails[0] === 'Applicant' && formValues.businessRegistered.value === "LC001") {
      if (maritalStatus==="YES") {
        if (formValues.gender && formValues.gender.value && formValues.gender.value==="GN001") {
          return "Husband";
        } else {
          return "Wife";
        }
      } else if (maritalStatus==="NO") {
        if (coAppPerson === 'AE001') {
          if (formValues.gender && formValues.gender.value==="GN001") {
            return "Son";
          } else {
            return "Daughter";
          }
        }
        else if (coAppPerson === "AE002") {
          if (formValues.gender && formValues.gender.value==="GN001") {
            return "Father";
          } else {
            return "Mother";
          }
        } else if (coAppPerson === "AE003") {
          if (formValues.CoApp_Family_gender && formValues.CoApp_Family_gender.value==="GN001") {
            return "Brother";
          } else {
            return "Sister";
          }
        } else if (coAppPerson === "AE004") {
          if (formValues.CoApp_Family_gender && formValues.CoApp_Family_gender.value==="GN001") {
            return "Father-in-Law";
          } else {
            return "Mother-in-law";
          }
        }
      }
    }
    const businessRegVal = formValues.businessRegistered && formValues.businessRegistered.value;
    if (['LC002', 'LC002'].includes(businessRegVal)) return 'Others'
  }



  // goodBusiness
  gotoNextPage = async () => {
    let data = {};
    switch (this.props.location.pathname) {
      case "/nomineeDetails/digitalForm":
        this.props.history.push('/digitalForm/otp-verify')
        break;
      case "/nomineeDetails":
        if (this.props.nomineeFillDetails === undefined) {
          this.props.initialize({ nomineeDetails: {} });
        }
        // let customer_productType = this.props.loan.existingValues.customer_productType.value;
        // if (this.props.loan) {
        // const isApplicantInsurer = this.state.nomineeDetails.name === "applicantInsuranceInvolved";
        const formValues = this.props.loan.existingValues
        const custType = this.state.nomineeDetails.nominee[0]
        const dynamicVar = getFieldValues(formValues, `${custType}_aadhaarAddrMatch`) === "YES" ? getDynamicVariables({ custType: custType, addrType: 'aadhaar' }) : getDynamicVariables({ custType: custType, addrType: 'Resi' });

        if (this.props.loan && this.props.loan.existingValues.businessRegistered !== undefined) {
          // if (this.props.loan.existingValues.businessRegistered.value === 'LC001' && customer_productType !== 'lap' && isApplicantInsurer) {
          this.setState({ openLoadModal: true, });
          data = {
            // NomineeName: this.props.loan.existingValues.CoApp_Family_businessOwnerName,
            // DOBNominee: this.props.loan.existingValues.CoApp_Family_dateOfBirth,
            // nomineeDoorNoorBuilding: this.props.loan.existingValues.CoApp_Family_Resi_AddrHNo,
            // nomineeAddressLine1: this.props.loan.existingValues.CoApp_Family_Resi_AddrLine_1,
            // nomineeAddressLine2: this.props.loan.existingValues.CoApp_Family_Resi_AddrLine_2,
            // nomineeLandmark: this.props.loan.existingValues.CoApp_Family_Resi_AddrLandMark,
            // nomineePincode: this.props.loan.existingValues.CoApp_Family_Resi_AddrPincode,
            // nomineeState: this.props.loan.existingValues.CoApp_Family_Resi_AddrState,
            // nomineeDistrict: this.props.loan.existingValues.CoApp_Family_Resi_AddrDistrict,
            // nomineeCity: this.props.loan.existingValues.CoApp_Family_Resi_AddrCity,
            Nominee: { type: "String", value: this.getNomineeDetails(formValues, this.state.nomineeDetails.nominee) || 'Others', valueInfo: {}, },
            NomineeName: { value: getFieldValues(formValues, dynamicVar.ownerName), type: "string" },
            GenderofNominee: { value: getFieldValues(formValues, dynamicVar.gender), type: "string" },
            DOBNominee: { value: getFieldValues(formValues, dynamicVar.dob), type: "string" },
            nomineeDoorNoorBuilding: { value: getFieldValues(formValues, dynamicVar.hNo), type: "string" },
            nomineeAddressLine1: { value: getFieldValues(formValues, dynamicVar.line1), type: "string" },
            nomineeAddressLine2: { value: getFieldValues(formValues, dynamicVar.line2), type: "string" },
            nomineeLandmark: { value: getFieldValues(formValues, dynamicVar.landmark).substr(0, 45) || "", type: "string" },
            nomineePincode: { value: getFieldValues(formValues, dynamicVar.pinCode), type: "string" },
            nomineeArea: { value: getFieldValues(formValues, dynamicVar.locality), type: "string" },
            nomineeCity: { value: getFieldValues(formValues, dynamicVar.city), type: "string" },
            nomineeDistrict: { value: getFieldValues(formValues, dynamicVar.district), type: "string" },
            nomineeState: { value: getFieldValues(formValues, dynamicVar.state), type: "string" },
          };

          const allUpdated = await allProcessVarUpdateHandler(this.props.loginReg.setInstanceIdFromLink, data);
          serviceApi.post(pushDataDW, { ...data, ...this.props.loan.existingValues, ...this.props.loan.processVariableUpdateList });

          if (allUpdated === true) {
            this.setState({ openLoadModal: false, });
            this.formSixtyAddrDeclation()
          } else { this.setState({ openLoadModal: false, }); message.info('something went wrong please try again later') }

          // } else if (isApplicantInsurer) {
          //   this.setState({ openLoadModal: true, });
          //   if (this.props.loan.existingValues !== undefined) {
          //     //not set for coApp1
          //     data = {
          //       NomineeName: this.props.loan.existingValues.CoApp1_businessOwnerName,
          //       DOBNominee: this.props.loan.existingValues.CoApp1_dateOfBirth,
          //       nomineeDoorNoorBuilding: this.props.loan.existingValues.CoApp1_Resi_AddrHNo,
          //       nomineeAddressLine1: this.props.loan.existingValues.CoApp1_Resi_AddrLine_1,
          //       nomineeAddressLine2: this.props.loan.existingValues.CoApp1_Resi_AddrLine_2,
          //       nomineeLandmark: this.props.loan.existingValues.CoApp1_Resi_AddrLandMark,
          //       nomineePincode: this.props.loan.existingValues.CoApp1_Resi_AddrPincode,
          //       nomineeState: this.props.loan.existingValues.CoApp1_Resi_AddrState,
          //       nomineeDistrict: this.props.loan.existingValues.CoApp1_Resi_AddrDistrict,
          //       nomineeCity: this.props.loan.existingValues.CoApp1_Resi_AddrCity,
          //     };
          //   }
          //   const allUpdated = await allProcessVarUpdateHandler(this.props.loginReg.setInstanceIdFromLink, data);
          //   serviceApi.post(pushDataDW, { ...data, ...this.props.loan.existingValues, ...this.props.loan.processVariableUpdateList });

          //   if (allUpdated === true) {
          //     this.setState({ openLoadModal: false, });
          //     this.formSixtyAddrDeclation()
          //   } else {
          //     this.setState({
          //       openLoadModal: false,
          //     });
          //   }
          // } else if (!isApplicantInsurer) {
          //   this.setState({ openLoadModal: true, });
          //   if (this.props.loan.existingValues !== undefined) {
          //     //not set for coApp1
          //     data = {
          //       NomineeName: this.props.loan.existingValues.CoApp1_businessOwnerName,
          //       DOBNominee: this.props.loan.existingValues.CoApp1_dateOfBirth,
          //       nomineeDoorNoorBuilding: this.props.loan.existingValues.CoApp1_Resi_AddrHNo,
          //       nomineeAddressLine1: this.props.loan.existingValues.CoApp1_Resi_AddrLine_1,
          //       nomineeAddressLine2: this.props.loan.existingValues.CoApp1_Resi_AddrLine_2,
          //       nomineeLandmark: this.props.loan.existingValues.CoApp1_Resi_AddrLandMark,
          //       nomineePincode: this.props.loan.existingValues.CoApp1_Resi_AddrPincode,
          //       nomineeState: this.props.loan.existingValues.CoApp1_Resi_AddrState,
          //       nomineeDistrict: this.props.loan.existingValues.CoApp1_Resi_AddrDistrict,
          //       nomineeCity: this.props.loan.existingValues.CoApp1_Resi_AddrCity,
          //     };
          //   }
          //   const allUpdated = await allProcessVarUpdateHandler(this.props.loginReg.setInstanceIdFromLink, data);
          //   serviceApi.post(pushDataDW, { ...data, ...this.props.loan.existingValues, ...this.props.loan.processVariableUpdateList });

          //   if (allUpdated === true) {
          //     this.setState({ openLoadModal: false, });
          //     this.formSixtyAddrDeclation()
          //   } else {
          //     this.setState({
          //       openLoadModal: false,
          //     });
          //   }
          // }
        }
        // 

        break;
      default:
        return null;
    }
  };
  changeNominee = () => {
    switch (this.props.location.pathname) {
      case "/nomineeDetails":
        this.props.history.push("/nomineeFillDetails");
        break;
      default:
        return null;
    }
  };
  entering = () => {
    this.setState({
      hideButton: true,
      backColor: "#87C89E",
      border: "1px solid #87C89E",
      textColor: "change_2_Nomi",
    });
  };

  leave = () => {
    this.setState({
      hideButton: false,
      backColor: "#FFFFFF",
      border: "1px solid #CC363F",
      textColor: "change_Nomi",
    });
  };
  render() {
    console.log(this.state.nomineeDetails, 'nomineeDetails')
    const languageGet = customeGet(this.props, 'loginReg.selectLanguage.valueInfo.currentLanguage', "English")
    let language = LoanLanguageStrings(languageGet)
    // let language = LoanLanguageStrings("Tamil")

    let cssdescider = languageGet === "Tamil" ? "Tamil" : ""
    // let cssdescider = "Tamil"
    const downloadImg = this.downloadImgfile();
    const digitalForm = this.props.location.pathname === "/nomineeDetails/digitalForm" ? true : false;
    const header = digitalForm ? language.loanApplicationForm : language['nomineeDetailsHeader'];
    return (
      <div>
        <Header title={header} phoneICon={true} />
        <div className="document_container isSliderTopTrue">
          <div className="status_slider_top">
            <SliderStatus step={5} value={45} />
          </div>
          {this.props.location.pathname === "/nomineeDetails/digitalForm" ? (<div className="md-height  sm-mobileView">
            <div className="centerTxt mdFont">{language.loanApplicationForm}</div>
            <div className="centerTxt" style={{ textAlign: 'center', marginTop: '5%' }}>
              <div className={"downloadBtn" + this.state.buttonClass} onClick={downloadImg} ><DownloadOutlined /> Download</div>
            </div>

          </div>) : <div
            className={`md-height  sm-mobileView based-language-${cssdescider} `}

          >
            <div className="centerTxt">
              <div className="Nomi-one-">{this.state.nomineeDetails.label.textOne}</div>
              <div className="Nomi-one-">{this.state.nomineeDetails.label.textTwo}</div>
              <div className="Nomi-three">
                {this.state.nomineeDetails.label.textThree}
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  marginTop: "40px",
                }}
              >
                <Button
                  type="primary"
                  size="large"
                  shape="round"
                  onMouseEnter={this.entering}
                  onMouseLeave={this.leave}
                  style={{
                    background: this.state.backColor,
                    border: this.state.border,
                  }}
                  onClick={this.changeNominee}
                >
                  <span className={this.state.textColor}>{language["changeNominee"]}</span>
                </Button>
              </div>
            </div>
          </div>}
        </div>
        <div className="hell nomineeFfooter">
          <IncomeVerificationFooter
            hideButton={this.state.hideButton}
            disableButton={this.state.disableButton}
            gotoNextPage={this.gotoNextPage}
            gotoPreviousPage={this.gotoPreviousPage}
            footerValue={49}
          />
        </div>
        <Modal isOpen={this.state.openLoadModal} contentLabel="" className="Modal">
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
      </div >
    );
  }
}

const mapStateToProps = (state) => {
  return {
    loan: state.loan,
    nomineeFillDetails: getFormValues("nomineeDetails")(state),
    loginReg: state.loginReg,
    incomeForm: state.incomeVerification
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    loanApprovalProcessVarUpdate: (data) => dispatch(loanApprovalProcessVarUpdate(data)),
    coAppCountUpdate: (data) => dispatch(coAppCountForAddrDec(data)),
    coAppOvdCountUpdate: (data) => dispatch(coAppCountForOvdDec(data)),
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
    currentForm: (data) => dispatch(currentForm(data)),
    formDownLoad: (data) => dispatch(formDownLoad(data)),
  };
};
let IndexNomineeWraper = connect(mapStateToProps, mapDispatchToProps)(IndexNominee);

//redux form
const NomineeIndex = reduxForm({
  form: "nomineeDetails",
  destroyOnUnmount: false,
})(IndexNomineeWraper);

export default withRouter(NomineeIndex);
