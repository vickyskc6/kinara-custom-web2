import React, { Component } from "react";
import Header from "../Helper/header/Header";

import { FormSection, reduxForm, getFormValues, Field } from "redux-form";
import IncomeVerificationFooter from "./IncomeVerificationFooter.jsx";
import {
  processVariableUpdate,
  documentProofDataUpdateHandler,
} from "../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
import { serviceApi } from "../../baseUrl/baseUrl";
import { gstPdfBasedLogin } from "../../constant/Api";
import { connect } from "react-redux";
import { withRouter } from "react-router";
import SliderStatus from "../Helper/statusBar/Slider";
import Uploader from "../Helper/Uploader/Uploader";
import { IncomeText } from "../../assets/languageStrings/IncomeVerification/incomeText";
import { TextBox } from "../Helper/form/antdRf/antdRF";
import { allShotUpdateVariable } from "../../store/actions/IncomeVerificationActionCreator";
import "./UploadGstReturns.css";
import { imageUpdateFormateHandler } from '../BusinessDetails/businessDetailsServices/BusinessDetailsServices';
import { webLastAccessedScreen } from "../../store/actions/loginRegister";

export class UploadGstReturns extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hideButton: false,
      disableButton: true,
      fileList: null,
      password: null,
      GstIn: "",
    };
  }
  componentDidMount() {
    if (
      this.props.gstNumber &&
      this.props.gstNumber.GstDetails &&
      this.props.gstNumber.GstDetails.Gst_Number
    ) {
      this.setState({
        GstIn: this.props.gstNumber.GstDetails.Gst_Number.value,
      });
    }
    this.props.webLastAccessedScreen(this.props.location.pathname);
    if (
      this.props.uploading &&
      this.props.uploading.GstUploader !== undefined &&
      this.props.uploading.GstUploader.LastGStReturns !== undefined &&
      this.props.uploading.GstUploader.Gst_Pdf_Password !== undefined
    ) {
      this.setState({
        fileList: this.props.uploading.GstUploader.LastGStReturns,
        password: this.props.uploading.GstUploader.Gst_Pdf_Password,
        disableButton: false,
      });
    }
  }
  componentDidUpdate(prevProps) {
    if (prevProps.uploading !== this.props.uploading) {
      if (this.props.uploading.GstUploader !== undefined) {
        if (
          this.props.uploading.GstUploader.LastGStReturns !== undefined &&
          this.props.uploading.GstUploader.Gst_Pdf_Password !== undefined
        ) {
          this.setState({
            fileList: this.props.uploading.GstUploader.LastGStReturns,
            password: this.props.uploading.GstUploader.Gst_Pdf_Password,
            disableButton: false,
          });
        }
      }
    }
  }
  populateFieldPopulator = (key, type, value) => {
    this.props.allShotUpdateVariable({ processVarName: key, type: type, value: value });
  };

  uploadProcessPdf = async (value) => {
    if (value === true) {
      if (this.props.loginReg) {
        if (this.props.loginReg.instanceID !== "" && this.props.loginReg.data !== "") {
          processVariableUpdate(
            this.props.loginReg.instanceID,
            "haveGst",
            "YES",
            this.props.loginReg.data
          );
          await this.populateFieldPopulator("haveGst", "String", "YES");
          processVariableUpdate(
            this.props.loginReg.instanceID,
            "GSTUserPassword",
            this.state.password.value !== undefined ? this.state.password.value : "",
            this.props.loginReg.data
          );
          await this.populateFieldPopulator("GSTUserPassword", "String", this.state.password);
          processVariableUpdate(
            this.props.loginReg.instanceID,
            "GSTNumber",
            this.state.GstIn,
            this.props.loginReg.data
          );
          await this.populateFieldPopulator("GSTNumber", "String", this.state.GstIn);

          processVariableUpdate(
            this.props.loginReg.instanceID,
            "GSTAccessType",
            "PDF",
            this.props.loginReg.data
          );
          await this.populateFieldPopulator("GSTAccessType", "String", "PDF");
          processVariableUpdate(
            this.props.loginReg.instanceID,
            "manual_GSTInfoCheck",
            false,
            this.props.loginReg.data,"Boolean"
          );
          await this.populateFieldPopulator("manual_GSTInfoCheck", "Boolean", false);
          documentProofDataUpdateHandler(this.props.loginReg.instanceID, "parseDocs_GSTFileImg", this.state.fileList, this.props.loginReg.data);
          await this.populateFieldPopulator("parseDocs_GSTFileImg", "String", this.state.fileList);
          this.props.history.push({
            pathname: "bankDocumentDetails/Applicant",
            getPrevPage: "/gstVerification/uploadGstReturns",
          });
        }
      }
    } else {
      if (this.props.loginReg) {
        if (this.props.loginReg.instanceID !== "" && this.props.loginReg.data !== "") {
          processVariableUpdate(
            this.props.loginReg.instanceID,
            "haveGst",
            "YES",
            this.props.loginReg.data
          );
          await this.populateFieldPopulator("haveGst", "String", "YES");
          processVariableUpdate(
            this.props.loginReg.instanceID,
            "GSTUserPassword",
            this.state.password.value !== undefined ? this.state.password.value : "",
            this.props.loginReg.data
          );
          await this.populateFieldPopulator("GSTUserPassword", "String", this.state.password);

          processVariableUpdate(
            this.props.loginReg.instanceID,
            "GSTNumber",
            this.state.GstIn,
            this.props.loginReg.data
          );
          await this.populateFieldPopulator("GSTNumber", "String", this.state.GstIn);

          processVariableUpdate(
            this.props.loginReg.instanceID,
            "GSTAccessType",
            "PDF",
            this.props.loginReg.data
          );
          await this.populateFieldPopulator("GSTAccessType", "String", "PDF");
          processVariableUpdate(
            this.props.loginReg.instanceID,
            "manual_GSTInfoCheck",
            true,
            this.props.loginReg.data, "Boolean"
          );
          await this.populateFieldPopulator("manual_GSTInfoCheck", "Boolean", true);
          documentProofDataUpdateHandler(
            this.props.loginReg.instanceID,
            "parseDocs_GSTFileImg",
            this.state.fileList,
            this.props.loginReg.data
          );
          await this.populateFieldPopulator("parseDocs_GSTFileImg", "String", imageUpdateFormateHandler(this.state.fileList));
          
          this.props.history.push({
            pathname: "/bankDocumentDetails/Applicant",
            getPrevPage: "/gstVerification/uploadGstReturns",
          });
        }
      }
    }
  };

  validateGstCredentials = async () => {
    let value =
      this.state.fileList.valueInfo !== undefined ? this.state.fileList.valueInfo.imageUrl : "";
    try {
      let gstUploadPdfType = {
        gstin: this.state.GstIn,
        gstin_file: value,
        password: this.state.password.value !== undefined ? this.state.password.value : "",
      };
      if (Object.values(gstUploadPdfType).length) {
        let gstPdfLogin = await serviceApi({
          method: "post",
          url: `${gstPdfBasedLogin}`,
          data: gstUploadPdfType,
        });
        console.log(gstPdfLogin);
        if (gstPdfLogin.data) {
          if (gstPdfLogin.data.status === false) {
            await this.uploadProcessPdf(false);
          } else {
            await this.uploadProcessPdf(true);
          }
        }
      }
    } catch (err) {
      console.log(err, "err gst credentials");
    }
  };

  gotoNextPage = async () => {
    switch (this.props.location.pathname) {
      case "/gstVerification/uploadGstReturns":
        this.validateGstCredentials();

        // if (this.props.loginReg) {
        //   if (this.props.loginReg.instanceID !== "" && this.props.loginReg.data !== "") {
        //     processVariableUpdate(
        //       this.props.loginReg.instanceID,
        //       "haveGst",
        //       "YES",
        //       this.props.loginReg.data
        //     );
        //     await this.populateFieldPopulator("haveGst", "String", "YES");

        //     processVariableUpdate(
        //       this.props.loginReg.instanceID,
        //       "GSTNumber",
        //       this.state.GstIn,
        //       this.props.loginReg.data
        //     );
        //     await this.populateFieldPopulator("GSTNumber", "String",this.state.GstIn);

        //     processVariableUpdate(
        //       this.props.loginReg.instanceID,
        //       "GSTAccessType",
        //       "PDF",
        //       this.props.loginReg.data
        //     );
        //     await this.populateFieldPopulator("GSTAccessType", "String", "PDF");
        //     processVariableUpdate(
        //       this.props.loginReg.instanceID,
        //       "manual_GSTInfoCheck",
        //       true,
        //       this.props.loginReg.data
        //     );
        //     await this.populateFieldPopulator("manual_GSTInfoCheck", "String", true);
        //     documentProofDataUpdateHandler(
        //       this.props.loginReg.instanceID,
        //       "parseDocs_GSTFileImg",
        //       this.state.fileList,
        //       this.props.loginReg.data
        //     );
        //     await this.populateFieldPopulator(
        //       "parseDocs_GSTFileImg",
        //       "String",
        //       this.state.fileList
        //     );
        //   }
        // }
        // this.props.history.push({
        //   pathname: "/bankDetails/mainApplicant",
        //   getPrevPage: "/gstVerification/uploadGstReturns",
        // });
        break;
      default:
        return null;
    }
  };
  gotoPreviousPage = () => {
    switch (this.props.location.pathname) {
      case "/gstVerification/uploadGstReturns":
        this.props.history.push({
          pathname: "/gstVerification/otp",
          params: { type: "otpBasedLogin" },
        });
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
            IncomeText[this.props.loginReg.selectLanguage.valueInfo.currentLanguage]["UploadGst"];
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
              marginTop: "3%",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              minWidth: "300px",
              height: '60vh',
              maxHeight: '69%',
              overflow: 'hidden auto'
            }}
          >
            {/* <span className="_one_header">Upload Your Latest GST Returns</span> */}
            <span className="_two_header" style={{ maxWidth: '44vh' }}>{languageSelection["uploadHeader"]}</span>
            <br />
            <form style={{ margin: "auto" }}>
              <FormSection name="GstUploader">
                <Field
                  name="LastGStReturns"
                  // type={"GST"}
                  component={Uploader}
                  docName={"GST_File_Login"}
                  type={"withoutParser"}
                  size={"lg-box"}
                />
                <br />
                <Field
                  type="text"
                  component={TextBox}
                  placeholder="Enter here"
                  minLength={15}
                  maxLength={15}
                  labelTwo={languageSelection["gstPdfPassword"]}
                  name="Gst_Pdf_Password"
                />
              </FormSection>
            </form>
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
      </div>
    );
  }
}
const mapStateToProps = (state) => {
  return {
    //reducer props to state
    formValue: getFormValues("GstUserDetails")(state),

    gstNumber: getFormValues("GstDetails")(state),
    uploading: getFormValues("GstUploader")(state),
    loginReg: state.loginReg,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    //   gstBasedLogin: data => dispatch(GstLogin(data))
    allShotUpdateVariable: (data) => dispatch(allShotUpdateVariable(data)),
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
  };
};
let gstUploadDetailsWraper = connect(mapStateToProps, mapDispatchToProps)(UploadGstReturns);

//redux form
const uploaderGstUserWraper = reduxForm({
  form: "GstUploader",
  destroyOnUnmount: false,
})(gstUploadDetailsWraper);
export default withRouter(uploaderGstUserWraper);
