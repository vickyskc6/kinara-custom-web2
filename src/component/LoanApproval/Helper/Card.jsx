import React, { Component } from "react";
import { Row, Col, Card } from "antd";
import { withRouter } from "react-router";
import { connect } from "react-redux";
import GridTemplateDesign from "./GridTemplateDesign.jsx";
import { LoanText } from "../../../assets/languageStrings/LoanApproval/loanApproval.js";

import ButtonToBeUsed from "./Button.jsx";
import "../LoanApproval.css";

export class ApprovedLoanCard extends Component {
  constructor(props) {
    super(props);
    this.state = {
      cardValues: null,
      herVikas: null,
      language: this.props.loginReg && this.props.loginReg.selectLanguage && this.props.loginReg.selectLanguage.value ? this.props.loginReg.selectLanguage.valueInfo.currentLanguage : 'English',
    };
  }
  componentDidUpdate(prevProps) {
    if (prevProps.loan !== this.props.loan) {
      this.setState({
        cardValues: this.props.loan.decodedValue,
        herVikas: this.props.loan.herVikasValues,
        // language:this.props.loan.existingValues !== undefined ? this.props.loan.existingValues.eligibilityPrefferedLanguage.value :"English"

      });
    }
  }

  changeBehaviour = (name) => {

    this.props.onPathNameChange(name, this.state.cardValues.tenure_reduction_possible);

  };

  numberRupee = (num) => {
    let value = num;
    let rupee = value.toLocaleString("en-IN");

    return rupee;
  };
  render() {
    let languageSelection = {};
    if (this.state.language !== "") {
      languageSelection = LoanText[this.state.language];
    }
    const fundInsurence = this.state?.cardValues?.kinara_fund_insurance?.toLowerCase() === 'yes';
    const emiValue = this.numberRupee(Math.round(fundInsurence ? this.state?.cardValues?.final_kinara_emi : this.state?.cardValues?.kinara_emi))
    const loanAmount = this.numberRupee(this.numberRupee(Math.round(fundInsurence?this.state?.cardValues?.final_loan_amount:this.state?.cardValues?.loan_amount)))
    return (
      <>
        {this.state.cardValues && this.state.cardValues.loan_amount ? <Card
          className="ard"
          cover={
            <div
              style={{ width: "100%", backgroundColor: "yellow", borderRadius: "10px 10px 0px 0px" }}
            >
              <div className="_inner">
                <div className="_depth_inner_card">
                  <br />
                  <span className="monthly_emi_num">
                    {this.state.cardValues !== null
                      ? `₹ ${emiValue}`
                      : ""}
                  </span>
                  <span className="monthly_emi_text">{languageSelection["monthlyEmi"]}</span>
                </div>
              </div>
              {this.state.herVikas !== null && this.state.herVikas.hervikas_flag === "TRUE" ? (
                <GridTemplateDesign
                  span={24}
                  Color={"#484848"}
                  template={<span className="name_text">{languageSelection["discountApplied"]}</span>}
                />
              ) : null}
            </div>
          }
        >
          <div className="_start">
            <GridTemplateDesign
              span={24}
              Color={"#FFFFFF"}
              template={
                <span className="overall_loan_amount">
                  {this.state.cardValues !== null
                    ? `₹ ${loanAmount}`
                    : ""}
                </span>
              }
            />
            <GridTemplateDesign
              span={24}
              Color={"#FFFFFF"}
              template={<span className="overall_loan_text">{languageSelection["loanAmount"]}</span>}
            />

            <br />

            <Row style={{ padding: "2%" }}>
              <Col span={10} style={{ textAlign: "center" }}>
                <div className="_start">
                  <span className="overall_loan_amount">
                    {this.state.cardValues !== null ? this.state.cardValues.tenure : ""}
                  </span>
                  <span className="mini_text">{languageSelection["tenure"]}</span>
                  <span className="mini_text">{languageSelection["months"]}</span>
                </div>
              </Col>
              <Col span={14} style={{ textAlign: "center" }}>
                <div className="_start">
                  <span className="overall_loan_amount">{`${this.state.cardValues !== null ? this.state.cardValues.interest_rate : ""
                    }%`}</span>
                  <span className="mini_text">{languageSelection["intrest"]}</span>
                  <span className="mini_text">{languageSelection["rate"]}</span>
                </div>
              </Col>
            </Row>

            <br />
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                flexWrap: "nowrap",
                justifyContent: "center",
                alignItems: "center",

              }}
            >
              <ButtonToBeUsed
                styles={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  background: "#CC363F",
                  border: "1.5px solid #CC363F",
                  borderRadius: "30px",
                  width: "100%",
                  height: "50px", fontSize: '18px'

                }}
                spanClassName={"accept_text"}
                text={languageSelection["acceptAmount"]}
                clickChange={() => this.changeBehaviour('Accept Amount')}
              />
              <br />
              {this.props.isShowChangeLoan && <ButtonToBeUsed
                styles={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  background: "#FFFFFF",
                  border: "1.5px solid #CC363F",
                  borderRadius: "30px",
                  width: "100%",
                  height: "50px", fontSize: '18px'

                }}
                spanClassName={"accept_change_text"}
                text={languageSelection["change"]}
                clickChange={() => this.changeBehaviour('Change Amount')}
              />}
            </div>
          </div>
        </Card> : "Loading..."}
      </>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    loan: state.loan,
    loginReg: state.loginReg,
  };
};
const mapDispatchToProps = (dispatch) => {
  return {};
};

let ApprovedLoanCardWraper = connect(mapStateToProps, mapDispatchToProps)(ApprovedLoanCard);

export default withRouter(ApprovedLoanCardWraper);

