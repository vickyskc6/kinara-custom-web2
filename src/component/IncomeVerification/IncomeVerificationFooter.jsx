import React, { Component } from "react";
import { bindActionCreators } from "redux";
import { IncomeText } from "../../assets/languageStrings/IncomeVerification/incomeText";

import { connect } from "react-redux";
import { withRouter } from "react-router";
import { Button } from "antd";
import { Tooltip } from "antd";

import BackButton from "../Helper/BackButton/BackButton";
import SliderStatus from "../Helper/statusBar/Slider";
import "./index.css";
import { customeGet } from "../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
export class IncomeVerificationFooter extends Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
  goGstPage = () => {
    this.props.gotoNextPage();
  };
  render() {
    const nextBtn = this.props.hideNextBtn? true :false;
    let languageSelection = IncomeText[customeGet(this.props,'loginReg.selectLanguage.valueInfo.currentLanguage',"English")]["IncomeVerificationFooter"];;
    
    return (
      <div className="verification_footer">
        <div>
          {this.props.hideBackButton === undefined ? (
            <BackButton back={this.props.gotoPreviousPage} />
          ) : false ? (
            <BackButton back={this.props.gotoPreviousPage} />
          ) : true ? null : null}
        </div>
        <div className="slider_income">
          <SliderStatus step={5} value={this.props.footerValue} />
        </div>
        <div>
          {this.props.tooltipShow === true && this.props.hideButton === false ? (
            <Tooltip
              title={languageSelection.tradeSkip}
              defaultVisible={true}
              placement="topLeft"
              overlayStyle={{ display: "flex", width: "180px" }}
              overlayClassName="tool-card"
            />
          ) : null}

          {this.props.hideButton === false  && nextBtn === false? (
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

                  justifyContent: "space-between",
                }}
              >
                <span style={{ color: "#FFFFFF" }}>{languageSelection["Next"]}</span>
                <svg
                  width="10"
                  height="16"
                  viewBox="0 0 10 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2.4998 0.5L0.737305 2.2625L6.46231 8L0.737305 13.7375L2.4998 15.5L9.99981 8L2.4998 0.5Z"
                    fill="white"
                  />
                </svg>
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
    loginReg: state.loginReg,
    loan: state.loan,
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

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(IncomeVerificationFooter));
