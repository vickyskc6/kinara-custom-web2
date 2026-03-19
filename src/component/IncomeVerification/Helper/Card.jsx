import React, { Component } from "react";
import spinner from "../../../assets/images/circleSpinner.gif";
import SuccessTickMark from "../../Helper/successTickMark/SuccessTIckMark";
import { processVariableUpdate } from "../../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
import { connect } from "react-redux";
import { withRouter } from "react-router";
import { Button } from "antd";
import KinaraLogo from '../../../assets/images/kinaralogo.png'
import "./cardLoader.css";
import { LanguageCheck } from "../LanguageCheck";

import {allShotUpdateVariable} from '../../../store/actions/IncomeVerificationActionCreator'
export class CardLoader extends Component {
  constructor(props) {
    super(props);
    this.state = {
      text: {},
      loadStatement: {
        headerOne: "Please wait while we are getting your GST Returns",
        headerTwo: "This process may take",
        headerThree: "a few minutes",
      },
      loadFinish: {
        headerOne: "Process Completed",
        headerTwo: "You can proceed with the",
        headerThree: "application",
      },
      loading: true,
      selectedLanguage:{}
    };
  }

  populateFieldPopulator = async (key, type, value) => {

    await this.props.allShotUpdateVariable({ processVarName: key, type: type, value: value });
  };
  componentDidMount() {
    let language = LanguageCheck(this.props.loginReg,"UploadGst");

    if (this.props.load) {
      this.setState({
        loading: this.props.load,
      });
    }
    this.setState({selectedLanguage:language})
  }
  componentDidUpdate(prevProps) {
    if (prevProps.load !== this.props.load) {
      this.setState({
        loading: this.props.load,
      });
    }
  }

  afterOtporGstbasedLoginCompleted = () => {
 
  
    if(this.props.currentScreen === "OTP"){
      this.props.history.push({pathname:"bankDocumentDetails/Applicant",getPrevPage:"/otploginform"});
    }else if(this.props.currentScreen === "GST"){
      this.props.history.push({pathname:"bankDocumentDetails/Applicant",getPrevPage:"/gstloginform"});
    }
    if (this.props.loginReg) {
      if (this.props.loginReg.instanceID !== "" && this.props.loginReg.data !== "") {
        if (this.props.incomeVerification) {
          if (this.props.incomeVerification.gstResponse) {
            console.log(JSON.stringify(this.props.incomeVerification.gstResponse.data));
            processVariableUpdate(
              this.props.loginReg.instanceID,
              "GSTValidatedResponse",
              JSON.stringify(this.props.incomeVerification.gstResponse.data),
              this.props.loginReg.data
            );
            this.populateFieldPopulator("GSTValidatedResponse", "String", JSON.stringify(this.props.incomeVerification.gstResponse.data))

          }
        }
      }
    }
  };
  render() {

    return (
      <div
        style={{
          backgroundColor: "#FFFFFF",
          width: "350px",
          height: "500px",
          borderRadius: "10px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
            width: "350px",
            height: "140px",
            backgroundColor: "#CC363F",
            borderRadius: "10px 10px 0 0",
          }}
        >
          <br />
          {/* <span className="monthly_emi_num">KINARA</span>
          <span className="monthly_emi_text">Capital</span> */}
          <img className={'kinara_GstLogo'} src={KinaraLogo} alt='Kinara capital'></img>
          <br />
          <span className="monthly_emi_num">{this.state.selectedLanguage["gstVerification"]}</span>
          <br />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
            width: "350px",
            padding: "20px",
          }}
        >
          <span className="body_text">
            {this.state.loading === true
              ? this.state.selectedLanguage['pleaseWait']
              : this.state.loading === false
              ? this.state.selectedLanguage["processComplete"]
              : ""}
          </span>
          {this.state.loading === true ? (
            <img loading='lazy' src={spinner} alt={"Loading ..."} />
          ) : (
            <div
              style={{
                margin: "auto",
              }}
            >
              <SuccessTickMark size={"210px"} />
            </div>
          )}

          <span className="body_text">
            {this.state.loading === true
              ? this.state.selectedLanguage["mayTake"]
              : this.state.loading === false
              ? this.state.selectedLanguage["canProceed"]
              : ""}
          </span>
          <span className="body_text">
            {this.state.loading === true
              ? this.state.selectedLanguage["fewMinutes"]
              : this.state.loading === false
              ? this.state.selectedLanguage["application"]
              : ""}
          </span>
        </div>
        {this.state.loading === false && (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              width: "350px",
              padding: "20px",
            }}
          >
            <Button
              type="primary"
              shape="round"
              size={"large"}
              style={{ background: "#CC363F" }}
              onClick={this.afterOtporGstbasedLoginCompleted}
            >
              <span style={{ color: "#FFFFFF" }}>Next</span>
            </Button>
          </div>
        )}
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    incomeVerification: state.incomeVerification,
    loginReg: state.loginReg,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    allShotUpdateVariable: data => dispatch(allShotUpdateVariable(data))
    //   gstBasedLogin: data => dispatch(GstLogin(data))
  };
};

let CardWraper = connect(mapStateToProps, mapDispatchToProps)(CardLoader);

export default withRouter(CardWraper);
