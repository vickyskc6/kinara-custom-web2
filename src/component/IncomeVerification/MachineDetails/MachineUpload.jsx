import React, { Component } from "react";
import { Field, getFormValues } from "redux-form";
import Uploader from "../../Helper/Uploader/Uploader";

import { connect } from "react-redux";
import { withRouter } from "react-router";
import SuccessTIckMark from "../../Helper/successTickMark/SuccessTIckMark";
import { LanguageCheck } from "../LanguageCheck";
import {isMobileDevice} from '../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection'
import { setMachineReachedStatus } from "../../../store/actions/MachineActionCreator";
import { addMobileCssStyles } from '../../../chatBot'
export class MachineUpload extends Component {
  constructor(props) {
    super(props);
    this.state = {
      MachineCount: 0,
    };
  }
  componentDidMount() {
    if (this.props.machine) {
      if (this.props.machineCount !== undefined) {
        if (this.props.machineCount.machineAndPropertyDetails) {
          if (this.props.machineCount.machineAndPropertyDetails.machineryCount !== undefined) {
            if (
              this.props.machine.count ===
              this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount.value.Year
            ) {
              this.props.setMachineReachedStatus(true);

              this.setState({
                MachineCount: this.props.machine.count,
              });
            } else if (
              this.props.machine.count <=
              this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount.value.Year
            ) {
              if (this.props.machine.statusForMachineReached === false) {
                this.setState({
                  MachineCount: this.props.machine.count,
                });
              } else {
                this.setState({
                  MachineCount: this.props.machine.count,
                });
              }
            }
          }
        }
      } else {
        this.setState({
          MachineCount: this.props.machine.count,
        });
      }
    }
  }
  render() {
    const mobileDevice = isMobileDevice();
    addMobileCssStyles(mobileDevice)

    let language = LanguageCheck(this.props.loginReg, 'NumberOfMachineIndex', "machine");
    console.log(language)
    let machineUploadText = LanguageCheck(this.props.loginReg, 'IncomeVerificationWelcome',);
    let header = '';
    // language["uploadHeader"].replace("X", `${this.state.MachineCount}`);
    if(this.state.MachineCount) {
      const proofType = `${this.props.machineFormValue.machines[`machineOwnerShip-${this.state.MachineCount}`].value} `;
      header = proofType.includes('Purchase Invoice')?machineUploadText.purchaseInvoice:proofType.includes(' Deed/Sale')?
      machineUploadText.sale_deed_doc:machineUploadText.photograph_doc;
    }
      return (
      <div>
        <div className=" isSliderTopTrue">
          <div
            style={{
              marginTop: "3%",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              width: "350px",
              maxHeight: `${mobileDevice?'50vh':'57vh'}`,
              overflow: 'hidden auto'
            }}
          >
            <span className="_one_header">{header}</span>
            {/* <span className="_one_header"></span> */}
            <br />
            <Field
              name={`Machine-${this.state.MachineCount}-upload`}
              component={Uploader}
              docName={"MachineUploader"}
              type={"withoutParser"}
              hideIcon={false}
              size={"lg-box"}
            />
            <br />

            {this.props.showIcon === true && (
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
            {1>8 && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-start",
                  flexDirection: "column",
                  width: "300px",
                }}
              >
                <span className="_one_header">{`1. ${language["purchase"]}`}</span>
                <span className="_one_header">{`2. ${language["sale"]}`}</span>
                <span className="_one_header">{`3. ${language["photograph"]}`}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
}
const mapStateToProps = (state) => {
  return {
    //reducer props to state
    machineCount: getFormValues("machineAndPropertyDetails")(state),
    machineFormValue: getFormValues("machines")(state),
    machine: state.machine,
    loginReg: state.loginReg
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    setMachineReachedStatus: (data) => dispatch(setMachineReachedStatus(data)),
  };
};

let machineUploadWraper = connect(mapStateToProps, mapDispatchToProps)(MachineUpload);

export default withRouter(machineUploadWraper);
