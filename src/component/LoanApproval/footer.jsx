import React, { Component } from "react";
import { bindActionCreators } from "redux";

import { connect } from "react-redux";
import { withRouter } from "react-router";
import { Button } from "antd";
import BackButton from "../Helper/BackButton/BackButton";
import SliderStatus from "../Helper/statusBar/Slider";
import "../IncomeVerification/index.css";
import { LoanLanguageStrings } from "../IncomeVerification/LanguageCheck";
import { customeGet } from "../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
export class Footer extends Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
  goGstPage = () => {
    this.props.gotoNextPage();
  };
  render() {
  let language = LoanLanguageStrings( customeGet(this.props,'loginReg.selectLanguage.valueInfo.currentLanguage',"English"));
  
    return (
      <div className="verification_footer">
        <div>
          {this.props.hideBack === true ? null :   <BackButton back={this.props.gotoPreviousPage} />}
        
        </div>
        <div className="slider_income">
          <SliderStatus step={5} value={this.props.footerValue} />
        </div>
        <div>
          {this.props.hideButton === false ? (
            <Button
              type="primary"
              shape="round"
              // className={this.props.disableButton === true ? "full" : "small"}
              style={
                this.props.disableButton === true
                  ? { background: "#989898", width: "180px", height: "40px" }
                  : { background: "#CC363F", width: "180px", height: "40px" }
              }
              onClick={this.goGstPage}
              disabled={this.props.disableButton}
            >
              <div
                style={{
                  display: "flex",

                  justifyContent: "center",
                }}
              >
                <span style={{ color: "#FFFFFF",textAlign:"center",lineHeight:"22px",fontSize:"18px" }}>{this.props.name ? this.props.name :language["accept"]}</span>
              
              </div>
            </Button>
          ) : (
            <div style={{ width: "180px", backgroundColor: "red" }}></div>
          )}
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    //reducer props to state
    loan:state.loan,
    loginReg:state.loginReg
  };
};

const mapDispatchToProps = (dispatch) => {
  return bindActionCreators(
    {
      // actions
    },
    dispatch
  );
};

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Footer));
