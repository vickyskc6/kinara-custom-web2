import React, { Component } from "react";
import Button from "../../Helper/Button/Button";
import "./flexloan.css";
import { Link } from "react-router-dom";
import LoanRange from "../../Login-Reg/home/LoanRange/LoanRange";
import LoanFeatures from "../../Login-Reg/home/LoanFeatures/LoanFeatures";
import { startApplication } from "../../../store/actions/loginRegister";
import { connect } from "react-redux";

interface Props {
  appStart?: any;
  startedApp: any;
  history:any
}
interface State {}

class FlexyLoan extends Component<Props, State> {
  state = {};

  appStart = () => {
    this.props.startedApp()
    this.props.history.push('/select-language')
  };

  render() {
    return (
      <>
        <div className="homePage">
          <div className="header">
            <span className="header-txt">Fast & Flexible Loans</span>
          </div>
          <div className="start_end">
            <LoanRange loanRange={1} />
            <span className="to">to</span>
            <LoanRange loanRange={30} />
          </div>

          <div className="flexibility">
            <LoanFeatures text={"No Property Collateral Needed"} />
            <LoanFeatures text={"  Money in your Account in 24hrs"} />
            <LoanFeatures text={"  Personalised Customer Service"} />
          </div>
          <div className="start_app">
            <Button name={"Start Application"} appStart={this.appStart} />
          </div>
        </div>
      </>
    );
  }
}

const mapDispatchToProps = (dispatch: any) => {
  return {
    startedApp: () => dispatch(startApplication()),
  };
};
export default connect(null, mapDispatchToProps)(FlexyLoan);
