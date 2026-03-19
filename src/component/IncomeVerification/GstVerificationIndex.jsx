import React, { Component } from "react";
import Header from "../Helper/header/Header";

import { connect } from "react-redux";
import { withRouter } from "react-router";
import { Button } from "antd";
import SliderStatus from "../Helper/statusBar/Slider";
import { FormSection, getFormValues, reduxForm, Field } from "redux-form";
import { TextBox } from "../Helper/form/antdRf/antdRF";
import { required } from "../Helper/form/Validation/Validate";
import IncomeVerificationFooter from "./IncomeVerificationFooter.jsx";
import { processVariableUpdate } from "../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
import { IncomeText } from "../../assets/languageStrings/IncomeVerification/incomeText";
import { webLastAccessedScreen } from "../../store/actions/loginRegister";
import { allShotUpdateVariable } from "../../store/actions/IncomeVerificationActionCreator";
import { sectionpopulatore } from "../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";

export class GstVerificationIndex extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hideButton: false,
      disableButton: true,
      disableDonotHave: false,
      //Needed for proccessVariable Update
      haveGst: "",
      GSTNumber: "",
      defaultGstValue: "",
    };
  }
  componentDidMount() {
    if (this.props.location) {
      if (this.props.loginReg !== undefined) {
        if (this.props.loginReg.webLast_accessed_screen !== undefined) {
          let path = this.props.loginReg.webLast_accessed_screen;
          if (path !== this.props.location.pathname) {
            this.props.webLastAccessedScreen(this.props.location.pathname);
          }
        }
      }
    }
    this.getGstValues()
    if (this.props.formValue) {
      if (this.props.formValue.GstDetails !== undefined) {
        if (this.props.formValue.GstDetails.Gst_Number !== undefined) {
          let value = this.props.formValue.GstDetails.Gst_Number.value;

          if (value.length === 15) {
            this.setState({
              disableButton: false,
              haveGSt: "YES",
              GSTNumber: value,
              disableDonotHave: true,
            });
          } else {
            this.setState({
              disableButton: true,
              disableDonotHave: false,
            });
          }
        }
      }
      if (this.props.getGstValue !== undefined) {
        if (this.props.getGstValue.businessDetails !== undefined) {
          if (this.props.getGstValue.businessDetails.BusReg_GSTCert_Img !== undefined) {
            console.log(this.props.getGstValue.businessDetails.BusReg_GSTCert_Img.value, "gst val");
            const defaultGstValue= this.props.getGstValue.businessDetails.BusReg_GSTCert_Img.value;
            this.setState({defaultGstValue });
            sectionpopulatore('GstDetails',{Gst_Number:{value:defaultGstValue,type:"String",valueInfo:{existingCustoVal:true}}},this.props)
            processVariableUpdate(this.props.loginReg.instanceID,'gstTrxnInfoValidated',true,this.props.loginReg.data,'boolean')
            sectionpopulatore('GstDetails',{gstTrxnInfoValidated:{value:true,type:"boolean",valueInfo:{existingCustoVal:true}}},this.props)
            
          }
        }
      }
    }
  }

  getGstValues = () => {
    let data = {};
    if (this.props.GstDetails === undefined) {
      this.props.initialize({ GstDetails: {} });
    }

    if (this.props.getGstValue !== undefined) {
      if (this.props.getGstValue.businessDetails !== undefined) {
        if (this.props.getGstValue.businessDetails.BusReg_GSTCert_Img !== undefined) {
          console.log(this.props.getGstValue.businessDetails.BusReg_GSTCert_Img.value, "gst val");
          // this.setState({
          //   defaultGstValue: this.props.getGstValue.businessDetails.BusReg_GSTCert_Img.value,
          // });
          data = {
            Gst_Number: {
              type: "string",
              value: this.props.getGstValue.businessDetails.BusReg_GSTCert_Img.value,
              valueInfo: { existingCustoVal: true },
            },
          };
        }
      }
    }


    this.props.change("GstDetails", data);
  };

  componentDidUpdate(prevProps,prevState) {

    if (prevProps.formValue !== this.props.formValue) {
      if (this.props.formValue.GstDetails !== undefined) {
        if (this.props.formValue.GstDetails.Gst_Number !== undefined) {
          if (this.props.formValue.GstDetails.Gst_Number.value.length === 15) {
            this.setState({
              disableButton: false,
              haveGSt: "YES",
              GSTNumber: this.props.formValue.GstDetails.Gst_Number.value,
              disableDonotHave: true,
            });
          } else {
            this.setState({
              disableButton: true,
              disableDonotHave: false,
            });
          }
        }
      }
    }
  }

  goToUploadGstPage = async () => {
    switch (this.props.location.pathname) {
      case "/gstVerification":
        this.setState({
          haveGSt: "NO",
        });
        processVariableUpdate(
          this.props.loginReg.instanceID,
          "haveGst",
          "NO",
          this.props.loginReg.data
        );
        
        await this.populateFieldPopulator("haveGst", "String", "NO");

        this.props.history.push({
          pathname: "/bankDocumentDetails/Applicant",
          getPrevPage: "/gstVerification",
        });
        break;
      default:
        return null;
    }
  };

  gotoNextPage = () => {
    switch (this.props.location.pathname) {
      case "/gstVerification":
        processVariableUpdate(this.props.loginReg.instanceID,'gstTrxnInfoValidated',true,this.props.loginReg.data,'boolean')

        this.props.history.push({
          pathname: "/gstVerification/start",
          params: { type: "gstBasedLogin" },
        });
        break;
      default:
        return null;
    }
  };
  gotoPreviousPage = () => {
    switch (this.props.location.pathname) {
      case "/gstVerification":
        this.props.history.push("/incomeVerification");
        break;
      default:
        return null;
    }
  };
  populateFieldPopulator = (key, type, value) => {
    this.props.allShotUpdateVariable({ processVarName: key, type: type, value: value });
  };

  render() {
    let languageSelection = {};
    if (this.props.loginReg !== undefined) {
      if (this.props.loginReg.selectLanguage.valueInfo) {
        if (this.props.loginReg.selectLanguage.valueInfo.currentLanguage) {
          languageSelection =
            IncomeText[this.props.loginReg.selectLanguage.valueInfo.currentLanguage][
              "GstVerificationIndex"
            ];
        }
      }
    }
    return (
      <div>
        <Header title={languageSelection["verifyHeader"]} phoneICon={true} />
        <div className="document_container isSliderTopTrue">
          <div className="status_slider_top">
            <SliderStatus step={5} value={5} />
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              // width: "286px",
              marginTop: "3%",
            }}
          >
            <form style={{ margin: "auto" }}>
              <FormSection name="GstDetails">
                <Field
                  type="text"
                  component={TextBox}
                  placeholder="Enter here"
                  minLength={15}
                  maxLength={15}
                  labelOne={languageSelection["gstNumber"]}
                  name="Gst_Number"
                  validate={[required]}
                />
              </FormSection>
            </form>
          </div>
          <br />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              // width: "286px",
            }}
          />
          <div style={{ marginTop: "8%" }}>
            <Button
              type="primary"
              shape="round"
              size={"large"}
              style={{
                backgroundColor: "#FFFFFF",
                border: "1.5px solid #CC363F",
                boxSizing: "border-box",
              }}
              onClick={this.goToUploadGstPage}
              disabled={this.state.disableDonotHave}
            >
              <span
                style={{
                  color: "#484848",
                }}
              >
                {languageSelection["doNotHave"]}
              </span>
            </Button>
          </div>
        </div>
        <div className="hell">
          <IncomeVerificationFooter
            hideButton={this.state.hideButton}
            disableButton={this.state.disableButton}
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
    formValue: getFormValues("GstDetails")(state),
    getGstValue: getFormValues("BusinessDetails")(state),
    loginReg: state.loginReg,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    // actions
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
    allShotUpdateVariable: (data) => dispatch(allShotUpdateVariable(data)),
  };
};

let connectWraper = connect(mapStateToProps, mapDispatchToProps)(GstVerificationIndex);

//redux form
const ChangeGstWraper = reduxForm({
  form: "GstDetails",
  destroyOnUnmount: false,
})(connectWraper);

export default withRouter(ChangeGstWraper);
