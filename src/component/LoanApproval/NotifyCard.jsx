import React, { Component } from "react";
import Modal from "react-modal";
import spinner from "../../assets/images/HighLoan.png";
import BackButton from "../Helper/BackButton/BackButton";
import { Button } from "antd";
import { LoanText } from "../../assets/languageStrings/LoanApproval/loanApproval.js";

import "./NotifyCard.css";
import { connect } from "react-redux";
class NotifyCard extends Component {
  constructor(props) {
    super(props);
    this.state = {
      language:this.props.loginReg.selectLanguage.valueInfo.currentLanguage,
    };
  }
  componentDidMount(){
    this.setState({language:this.props.loginReg.selectLanguage.valueInfo.currentLanguage})
   
  }
  render() {
    let languageSelection = {};
    if (this.state.language !== "") {
      languageSelection = LoanText[this.state.language];
    }
    return (
      <Modal isOpen={this.props.open} contentLabel="" className="Modal">
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
            alignItems: "center",
            marginTop: "10vh",
          }}
        >
          <div className="box-one">
            <div className="box-one-text" style={{marginBottom:'0'}}>
              <p className="innerTextValue">
                {" "}
                <p style={{marginBottom:'0'}}> {this.props.rangeOfText === "high" ? languageSelection['higherText'] :this.props.rangeOfText === "low" ? languageSelection["lowerText"]: null }</p>
                <p style={{marginBottom:'0'}}>{this.props.OrText}</p>
                <p style={{marginBottom:'0'}}>{this.props.clickText}</p>
              </p>
            </div>
            <div className="box-one-circle">
              <img loading='lazy' src={spinner} alt={"spinner.."} />
            </div>
          </div>
          <div className="box-two">
            <BackButton back={this.props.backclick} />
            <Button
              type="primary"
              size="large"
              shape="round"
              style={{ backgroundColor: "#CC363F" }}
              onClick={this.props.acceptClick}
            >
              <span style={{ color: "#FFFFFF" }}>{languageSelection['accept']}</span>
            </Button>
          </div>
        </div>
      </Modal>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    loginReg: state.loginReg
  };
};

export default connect(mapStateToProps,null)(NotifyCard);
