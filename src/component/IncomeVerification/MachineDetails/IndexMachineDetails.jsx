import React, { Component } from "react";
import './machine.css'
import Header from "../../Helper/header/Header";
import BankAccountCounts from "../../Helper/form/incrementDegrement/BankAccountCounts";
import IncomeVerificationFooter from "../IncomeVerificationFooter.jsx";
import { connect } from "react-redux";
import { withRouter } from "react-router";
import { Button, message } from "antd";
import SliderStatus from "../../Helper/statusBar/Slider";
// import {sectionpopulatore} from '../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection' 
import {
  FormSection,
  getFormValues,
  reduxForm,
  Field,
  //   getFormSyncErrors,
  //   isValid
} from "redux-form";
import { setInitialBankDetailsCount } from "../../../store/actions/BankDetailsActionCreator.js";
import { MachineText } from "../../../assets/languageStrings/MachineDetails/Machine";
import { sectionpopulatore } from '../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection';
// import { setInitialCount } from "../../../store/actions/MachineActionCreator.js";
import {
  setinitialPropertyCount,
  totalPropertyCount,
} from "../../../store/actions/PropertyActionCreator.js";
import { webLastAccessedScreen } from "../../../store/actions/loginRegister";

import "../index.css";
import "./machine.css";
import { processVariableUpdate } from "../../BusinessDetails/businessDetailsServices/BusinessDetailsServices";

export class IndexMachineDetails extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hideButton: false,
      disableButton: true,
      value: 0,
      backColor: "#FFFFFF",
      border: "1px solid #CC363F",
      textColor: "#484848",
      headerOne: "",
      title: "",
      fieldName: "",
      doNotHave: "",
      tooltipMessage: false,
    };
  }
  componentDidMount() {


    if (this.props.exitingMachineCount && this.props.exitingMachineCount.machineDetails && !this.props.machineCount) {
      if (!this.props.machineCount) {
        this.props.initialize({ 'machineAndPropertyDetails': {} });
      }
      // let machineCount = this.pros.exitingMachineCount;
      // if (machineCount) {
      let machineCountValue = this.props.exitingMachineCount.machineDetails
      machineCountValue.map((processVarName) => {
        return Object.keys(processVarName).map((dynamicProcVarName) => {
          if (dynamicProcVarName === 'totalNoofMachines') {
            let fiedlValue = processVarName[dynamicProcVarName];
            this.props.totalPropertyCount(`${fiedlValue}`);
            sectionpopulatore(
              "machineAndPropertyDetails", {
              machineryCount: {
                value: { Year: parseInt(`${fiedlValue}`) },
                type: "String",
                valueInfo: {},
              },
            },
              this.props
            );

          }
          return "";
        });
      });

    }
    if (this.props.location) {
      if (this.props.location.pathname === "/machineDetails") {
        let languageSelection = {};
        if (this.props.loginReg.selectLanguage.valueInfo) {
          if (this.props.loginReg.selectLanguage.valueInfo.currentLanguage) {
            languageSelection =
              MachineText[this.props.loginReg.selectLanguage.valueInfo.currentLanguage][
              "IndexMachineDetails"
              ];
          }
        }
        let path = this.props.loginReg.webLast_accessed_screen;
        if (path !== this.props.location.pathname) {
          this.props.webLastAccessedScreen(this.props.location.pathname);
        }
        this.hideOrDisable("machineryCount");
        this.setState({
          headerOne: languageSelection["machineCount"],
          title: languageSelection["header"],
          fieldName: "machineryCount",
          doNotHave: languageSelection["doNotHave"],
          tooltipMessage: true,
        });
      } else if (this.props.location.pathname === "/propertyDetails") {
        let languageSelection = {};
        if (this.props.loginReg.selectLanguage.valueInfo) {
          if (this.props.loginReg.selectLanguage.valueInfo.currentLanguage) {
            languageSelection =
              MachineText[this.props.loginReg.selectLanguage.valueInfo.currentLanguage][
              "IndexMachineDetails"
              ];
          }
        }
        let path = this.props.loginReg.webLast_accessed_screen;
        if (path !== this.props.location.pathname) {
          this.props.webLastAccessedScreen(this.props.location.pathname);
        }
        this.hideOrDisable("PropertyCount");
        this.setState({
          headerOne: languageSelection["propertyCount"],
          title: languageSelection["header2"],
          fieldName: "PropertyCount",
          doNotHave: languageSelection["doNotHave"],
          tooltipMessage: false,
        });
      }
    }
  }

  hideOrDisable = (field) => {
    if (this.props.machineCount) {
      if (this.props.machineCount.machineAndPropertyDetails[field]) {
        if (this.props.machineCount.machineAndPropertyDetails[field] === "machineryCount") {
          this.setState({
            disableButton: false,
          });
        }
        if (this.props.machineCount.machineAndPropertyDetails[field].value.Year !== 0) {
          this.props.totalPropertyCount(
            this.props.machineCount.machineAndPropertyDetails[field].value.Year
          );
          this.setState({
            disableButton: false,
          });
        } else {
          if (this.props.location.pathname === "/machineDetails") {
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
    } else {

      if (this.props.location.pathname === "/machineDetails") {
        this.setState({
          disableButton: false,
        });
      }
    }
  };
  componentDidUpdate(prevProps) {
    if (prevProps.machineCount !== this.props.machineCount) {
      if (
        this.props.machineCount.machineAndPropertyDetails !== undefined &&
        this.props.machineCount.machineAndPropertyDetails[this.state.fieldName]
      ) {
        if (
          this.props.machineCount.machineAndPropertyDetails[this.state.fieldName].value.Year !== 0
        ) {
          if (this.state.fieldName === "PropertyCount") {
            this.props.totalPropertyCount(
              this.props.machineCount.machineAndPropertyDetails[this.state.fieldName].value.Year
            );
          }

          this.setState({
            disableButton: false,
          });
        } else {

          if (this.props.location.pathname === "/machineDetails") {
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
    }
  }
  gotoPreviousPage = () => {
    switch (this.props.location.pathname) {
      case "/machineDetails":
        if (this.props.bankCounts !== undefined) {
          if (this.props.bankCounts.bankDetails) {
            if (this.props.bankCounts.bankDetails["coApplicant"] !== undefined) {
              if (this.props.bankCounts.bankDetails["coApplicant"].value.Year !== 0) {
                this.props.history.push("/bankDetails/coApplicant/bankCount/upload/conclude");
              } else {
                this.props.history.push("bankDetails/coApplicant");
              }
            } else {
              this.props.history.push("bankDetails/coApplicant");
            }
          }
        }

        break;
      case "/propertyDetails":
        this.props.history.goBack();
        // if (
        //   this.props.machineCount !== undefined &&
        //   this.props.machineCount.machineAndPropertyDetails !== undefined &&
        //   this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount !== undefined
        // ) {
        //   if (
        //     this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount.value
        //       .Year === 0
        //   ) {
        //     this.props.history.push("/machineDetails/notHypothecated/");
        //   } else {
        //     this.props.history.push("/machineDetails/upload/");
        //   }
        // } else {
        //   this.props.history.push("/machineDetails");
        // }

        break;
      default:
        return null;
    }
  };
  gotoNextPage = () => {
    switch (this.props.location.pathname) {
      case "/machineDetails":

        if (
          this.props.machineCount !== undefined &&
          this.props.machineCount.machineAndPropertyDetails !== undefined &&
          this.props.machineCount.machineAndPropertyDetails["machineryCount"] !== undefined &&
          this.props.machineCount.machineAndPropertyDetails["machineryCount"].value.Year !== 0
        ) {
          this.props.history.push("/machineDetails/notHypothecated/");
        } else {
          this.props.history.push("/propertyDetails");
        }

        break;

      case "/propertyDetails":
        if (this.props.property.propertyReachedStatus === true) {
          // this.props.setinitialPropertyCount(this.props.property.count);
        } else if (this.props.property.count === 0) {
          this.props.setinitialPropertyCount(this.props.property.count + 1);
        } else if (this.props.property.count > 1) {
          this.props.setinitialPropertyCount(this.props.property.count);
        }

        this.props.history.push("/propertyDetails/propertySelectionList/");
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
      textColor: "#FFFFFF",
    });
  };

  leave = () => {
    this.setState({
      hideButton: false,
      backColor: "#FFFFFF",
      border: "1px solid #CC363F",
      textColor: "#484848",
    });
  };
  goToPropertyDetails = async () => {
    switch (this.props.location.pathname) {
      case "/machineDetails":
        // this.props.setinitialCount(0);
        const resp = await processVariableUpdate(this.props.loginReg.instanceID, 'No_Machine_Available_for_Hypothecation', 0)
        if(!resp) return message.info('Please try again later')
        if (this.props.machineCount) {
          sectionpopulatore("machineAndPropertyDetails", { machineryCount: { value: { Year: 0 }, type: "String", valueInfo: {}, }, }, this.props);
        }
        this.props.history.push("/propertyDetails");
        break;

      case "/propertyDetails":
        sectionpopulatore("machineAndPropertyDetails", { PropertyCount: { value: { Year: 0 }, type: "String", valueInfo: {}, }, }, this.props);
        this.props.history.push("/stockDetails");
        break;
      default:
        return null;
    }
  };
  render() {
    return (
      <div>
        <Header title={this.state.title} phoneICon={true} />
        <div className="document_container isSliderTopTrue">
          <div className="status_slider_top">
            <SliderStatus step={5} value={25} />
          </div>
          <div className='property_container' >
            <div className="overFlow">
              <span className="notHypo">{this.state.headerOne}</span>
              {/* <span className="_one_header">
              {this.state.headerTwo}
              {this.state.headerTwoMiddle !== "" ? (
                <span className="_two_header">{this.state.headerTwoMiddle}</span>
              ) : null}
            </span>
            <span className="_two_header">{this.state.headerThree}</span> */}
              <form>
                <FormSection name="machineAndPropertyDetails">
                  <Field name={this.state.fieldName} component={BankAccountCounts} label={""} />
                </FormSection>
              </form>
              <br />
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                width: "286px",
              }}
            >
              <div style={{ marginTop: "8%" }}>
                <Button
                  type="primary"
                  shape="round"
                  size={"large"}
                  onMouseEnter={this.entering}
                  onMouseLeave={this.leave}
                  style={{
                    background: this.state.backColor,
                    border: this.state.border,
                  }}
                  onClick={this.goToPropertyDetails}
                >
                  <span style={{ color: this.state.textColor }}>{this.state.doNotHave}</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="hell">
          <IncomeVerificationFooter
            tooltipShow={this.state.tooltipMessage}
            hideButton={this.state.hideButton}
            disableButton={this.state.disableButton}
            gotoNextPage={this.gotoNextPage}
            gotoPreviousPage={this.gotoPreviousPage}
            footerValue={
              this.props.location.pathname === "/machineDetails"
                ? 45
                : this.props.location.pathname === "/propertyDetails"
                  ? 65
                  : 45
            }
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
    bankCounts: getFormValues("bankDetails")(state),
    machineCount: getFormValues("machineAndPropertyDetails")(state),
    machineList: getFormValues("machines")(state),
    property: state.property,
    loginReg: state.loginReg,
    exitingMachineCount: state.eligibilityContainer.existingCustomerValue,

  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    setinitialPropertyCount: (data) => dispatch(setinitialPropertyCount(data)),
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
    setInitialBankDetailsCount: (data) => dispatch(setInitialBankDetailsCount(data)),
    // setinitialCount: (data) => dispatch(setinitialCount(data)),
    totalPropertyCount: (data) => dispatch(totalPropertyCount(data)),
  };
};

let machineDetailsWraper = connect(mapStateToProps, mapDispatchToProps)(IndexMachineDetails);

//redux form
const WraperMachineDetails = reduxForm({
  form: "machineAndPropertyDetails",
  destroyOnUnmount: false,
})(machineDetailsWraper);
export default withRouter(WraperMachineDetails);
