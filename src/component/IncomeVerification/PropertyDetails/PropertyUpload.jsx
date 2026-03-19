import React, { Component } from "react";
import { connect } from "react-redux";
import './property.css'
import { withRouter } from "react-router";
import { Field, getFormValues } from "redux-form";
import Uploader from "../../Helper/Uploader/Uploader";
import SuccessTIckMark from "../../Helper/successTickMark/SuccessTIckMark";
import { isMobileDevice } from '../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection'
import { LanguageCheck } from "../LanguageCheck";
import { webLastAccessedScreen } from "../../../store/actions/loginRegister";

import "./property.css";
class PropertyUpload extends Component {
  constructor(props) {
    super(props);
    this.state = { propertyCount: 0,proof:{} };
  }
  componentDidMount() {
    this.props.webLastAccessedScreen(this.props.location.pathname)

    if (this.props.property) {
      if(this.props.propertyList && this.props.propertyList.property && this.props.propertyList.property[`propertyOwnerShip-${this.props.property.count}`]){
        console.log(                  this.props.propertyList.property[`propertyOwnerShip-${this.props.property.count}`])
        this.setState({
          proof:this.props.propertyList.property[`propertyOwnerShip-${this.props.property.count}`]
        })
      } 
      this.setState({
        propertyCount: this.props.property.count,
      });
    }
  }
  // componentDidUpdate() {
  //   window.onpopstate = e => {
  //     //your code...
  //     // alert("no back")
  //     window.location.replace("/propertyDetails/upload/")
  //     // this.props.history.push("/propertyDetails/upload/")
  //  }
  // }
  render() {
     isMobileDevice();
    // let language = LanguageCheck(this.props.loginReg,'NumberOfMachineIndex',"machine")

    // let header = language["upload"].replace("X",`${this.state.propertyCount}`)
    let header = Object.keys(this.state.proof).length > 0 ?`Upload ${this.state.proof.value} Proof` : 'Upload Proof';
    let machineUploadText = LanguageCheck(this.props.loginReg, 'IncomeVerificationWelcome',);
    if(header.includes('Upload Sale Deed Proof')) header = machineUploadText.salesDeed_proof_doc;
    if(header.includes('Khata Certificate')) header = machineUploadText.khata_doc;
    if(header.includes('Tax Paid Receipt')) header = machineUploadText.latestTaxPaid_doc;
    if(header.includes('Allotment Letter')) header = machineUploadText.allotmentLetter; 
    if(header.includes('Possession Certificate')) header = machineUploadText.possion_doc; 

    return (
      <div>
        <div className="isSliderTopTrue">
          <div className='property_container'
            
          >
            {/* <span className="_one_header">Upload ANY ONE</span> */}
            <span className="_two_header">{header}</span>
            <br />
            <Field
              name={`Property-${this.state.propertyCount}-upload`}
              docName={"MachineUploader"}
              type={"withoutParser"}
              hideIcon={false}
              component={Uploader}
              size={"lg-box"}
            />
            <br />
            {this.props.tickMark === true && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  width: "300px",
                }}
              >
                <SuccessTIckMark />
              </div>
            )}
            {/* {this.props.tickMark === false && (
              <div
              style={{
                display: "flex",
                justifyContent:"flex-start",
                flexDirection:"column",
                width: "300px",
              }}
              >
                <span className="header">{`1. ${language["saleDeed"]}`}</span>
                <span className="header">{`2. ${language["khata"]}`}</span>
                <span className="header">{`3. ${language["latest"]}`}</span>
                <span className="header">{`4. ${language["allotment"]}`}</span>
                <span className="header">{`5. ${language["Possession"]}`}</span>
              </div>
            )} */}
          </div>
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    //reducer props to state
    propertyList: getFormValues("property")(state),
    property: state.property,
    loginReg:state.loginReg
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    //   gstBasedLogin: data => dispatch(GstLogin(data))
      webLastAccessedScreen: data => dispatch(webLastAccessedScreen(data))
    
  };
};

let PropertyUploadWraper = connect(mapStateToProps, mapDispatchToProps)(PropertyUpload);

export default withRouter(PropertyUploadWraper);
