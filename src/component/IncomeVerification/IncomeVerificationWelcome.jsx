import React, { Component } from "react";
import { connect } from "react-redux";
import { withRouter } from "react-router";
import Header from "../Helper/header/Header";
import IncomeVerificationFooter from "./IncomeVerificationFooter.jsx";
import { webLastAccessedScreen } from "../../store/actions/loginRegister";

import SliderStatus from "../Helper/statusBar/Slider";
import { IncomeText } from "../../assets/languageStrings/IncomeVerification/incomeText";
import { getVariables, processVariableUpdate } from '../BusinessDetails/businessDetailsServices/BusinessDetailsServices';
import { allShotUpdateVariable } from '../../store/actions/IncomeVerificationActionCreator';
import { globalCurrentStage } from '../../store/actions/loginRegister'
import "./index.css";
import { isMobileDevice } from '../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection';
import { addMobileCssStyles } from '../../chatBot'
import { businessDetails } from "../../store/actions/BankDetailsActionCreator";
import { customeGet } from "../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import { eligibilityProcessVarUpdate } from "../../store/actions/EligibilityCheck";
export class IncomeVerificationWelcome extends Component {
  constructor(props) {
    super(props);
    this.state = {
      disableNextButton: false,
      hideNextButton: false,
    };
  }

  populateFieldPopulator = async (key, type, value) => {

    await this.props.allShotUpdateVariable({ processVarName: key, type: type, value: value });
  };

  componentDidMount() {
    processVariableUpdate(this.props.loginReg.instanceID, 'currentStage', "Document Upload")
    this.populateFieldPopulator("currentStage", "String", "Document Upload");
    this.props.eligibilityProcessVarUpdate('currentStage',"Document Upload")
    this.props.globalCurrentStage("Document Upload");
    getVariables(this.props.loginReg.instanceID).then(resp => {
      const bankDetailsArray = ['Applicant', 'Business'];
      const coAppCnt = customeGet(resp, 'No_Of_Partner.value', 1) || 1 -1;
      new Array(coAppCnt).fill(0).forEach((v, i) => bankDetailsArray.push(`CoApplicant${parseInt(i) + 1}`))
      this.props.businessDetails({ bankTypeList: bankDetailsArray,index:0 })
    })


    if (this.props.location) {
      if (this.props.loginReg !== undefined) {
        console.log(this.props.loginReg, "language");

        if (this.props.loginReg.webLast_accessed_screen !== undefined) {
          let path = this.props.loginReg.webLast_accessed_screen;
          if (path !== this.props.location.pathname) {
            this.props.webLastAccessedScreen(this.props.location.pathname);
          }
        }
      }
    }
  }
  gotoNextPage = () => {
    switch (this.props.location.pathname) {
      case "/incomeVerification":
        this.setState({
          disableNextButton: true,
          hideNextButton: false,
        });
        this.props.history.push({
          pathname: "/gstVerification",
          params: {
            disableNextButton: this.state.disableNextButton,
            hideNextButton: this.state.hideNextButton,
          },
        });
        break;
      default:
        return null;
    }
  };
  gotoPreviousPage = () => {
    if (this.props.location.pathname === '/incomeVerification/' || this.props.location.pathname === '/incomeVerification') this.props.history.push('/businessDetails/businessCompletionDetails')
    else this.props.history.goBack();
  };
  render() {
    let languageSelection = {};
    if (this.props.loginReg !== undefined) {
      if (this.props.loginReg.selectLanguage.valueInfo) {
        if (this.props.loginReg.selectLanguage.valueInfo.currentLanguage) {
          languageSelection =
            IncomeText[this.props.loginReg.selectLanguage.valueInfo.currentLanguage][
            "IncomeVerificationWelcome"
            ];
        }
      }
    }
    const mobileDevice = isMobileDevice();
    addMobileCssStyles(mobileDevice)
    return (
      <div>
        <Header title={languageSelection["headerText"]} phoneICon={true} />
        <div className="document_container isSliderTopTrue">


          <div className="status_slider_top">
            <SliderStatus step={5} value={5} />
          </div>
          <div className="incomeVerifyContainer " style={{ height: `${mobileDevice ? '' : '60vh'}` }}>
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                width: "286px",
              }}
            >
              <div
                style={{
                  marginTop: "30px",
                }}
              >
                <span className="heading">{languageSelection["beReadyWithFollowing"]}</span>
              </div>
            </div>
            <div
              style={{
                backgroundColor: "#FFFFFF",
                width: "400px",
                // height: "354px",
                height:
                  this.props.loginReg.selectLanguage.valueInfo !== undefined &&
                    this.props.loginReg.selectLanguage.valueInfo.currentLanguage === "Tamil"
                    ? "auto"
                    : "auto",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  width:
                    this.props.loginReg.selectLanguage.valueInfo !== undefined &&
                      this.props.loginReg.selectLanguage.valueInfo.currentLanguage === "Tamil"
                      ? "320px"
                      : "286px",


                }}
                className='incomeWelcomeContainer'
              >
                <br />
                <span className="heading">{languageSelection["gstDetailsPrefferd"]}</span>

                <span className="inner_title">1.{languageSelection["gstRegistrationNumber"]}</span>

                <span className="inner_title">2. {languageSelection["latestGstReturns"]}</span>
                <br />
                <span className="heading"> {languageSelection["bankAccountDetails"]}</span>

                <span className="inner_title">
                  1.{languageSelection["businessBankAccountPreffered"].replace(languageSelection["preffered"], '')}{" "}
                  <span className="heading">{languageSelection["preffered"]}</span>
                </span>

                <span className="inner_title">2.{languageSelection["allPersonalBankAccount"]}</span>

                <span className="inner_title">3.{languageSelection["coAppBankAccounts"]}</span>
                <br />
                <span className="heading">{languageSelection["ownedAssetDetails"]}</span>

                <span className="inner_title">1.{languageSelection["machineDetails"]}</span>

                <span className="inner_title">2.{languageSelection["propertyDetails"]}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="hell">
          <IncomeVerificationFooter
            hideButton={this.state.hideNextButton}
            disableButton={this.state.disableNextButton}
            gotoNextPage={this.gotoNextPage}
            gotoPreviousPage={this.gotoPreviousPage}
            footerValue={5}
          />
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    //reducer props to state
    loginReg: state.loginReg,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    // actions
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
    allShotUpdateVariable: data => dispatch(allShotUpdateVariable(data)),
    globalCurrentStage: data => dispatch(globalCurrentStage(data)),
    businessDetails: data => dispatch(businessDetails(data)),
    eligibilityProcessVarUpdate: data => dispatch(eligibilityProcessVarUpdate(data))
    
  };
};

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(IncomeVerificationWelcome));
