import React, { Component } from "react";
import Header from "../../Helper/header/Header";
import spinner from "../../../assets/images/circleSpinner.gif";
import "./employee.css";
class IncomeConclusion extends Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
  render() {
    return (
      <div style={{backgroundColor:"#FFFFFF",height:"90vh"}}>
        <Header title={"Income Verification"} phoneICon={true} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            marginTop: "30px",
      
          }}
        >
          <span className="complete_Header">Please wait while we verify</span>
          <span className="complete_Header">the details</span>
          <div style={{ marginTop: "30px",background:"red" }}>
            <img loading='lazy' src={spinner} alt={"Loading ..."} />
          </div>
        </div>
      </div>
    );
  }
}

export default IncomeConclusion;






