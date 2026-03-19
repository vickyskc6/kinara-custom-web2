import React, { Component } from "react";
// import { BusinessTypeHandler } from "../../Helper/form/antdRf/antdRF";
// import { required } from "../../Helper/form/Validation/Validate";
import SelectCardItem from "../../Helper/selectCardItem/SelectCardItem";

import { Field, getFormValues } from "redux-form";
import { connect } from "react-redux";
import { withRouter } from "react-router";
import {LanguageCheck } from '../LanguageCheck'
import { isMobileDevice } from '../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection'
// import { machineDetails } from '../../../mapingValue/mapingValue';
// import sectionpopulatore from '../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection'

// import { Button } from "antd";
export class MachineOwnerShipProof extends Component {
  constructor(props) {
    super(props);
    this.state = {
      MachineCount: 0,
      machineryTypeValue: "",
      machineProof: [
        {
          type: "Purchase Invoice",
        },
        {
          type: "Sale Deed/Sale Agreement",
        },
        {
          type: "Photograph of Machinery",
        },
      ],
    };
  }
  componentDidMount() {
    if (this.props.machine) {
      if (this.props.machineCount !== undefined) {
        if (this.props.machineCount.machineAndPropertyDetails) {
          if (
            this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount !== undefined
          ) {
            if (
              this.props.machine.count ===
              this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount.value.Year
            ) {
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

  navigateToNextPage = (value) => {
    // switch (this.props.location.pathname) {
    //   case "/machineDetails/propertySelectionList/":
    //     this.props.history.push("propertyPrice/");
    //     break;
    //   default:
    //     return null;
    // }
  };

  render() {
    const mobileDevice = isMobileDevice();
    let machineUploadText = LanguageCheck(this.props.loginReg, 'IncomeVerificationWelcome',);
    return (
      <div>
        <div className=" isSliderTopTrue" style={{maxHeight:`${mobileDevice?'52vh':''}`,overflow:'auto'}}>
          <div
            style={{
              marginTop: "3%",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-statr",
              width: "280px",
            }}
          >
            <span className="_two_header" style={{'max-width':'100%'}}>
             {machineUploadText.ownershipProofForMachine}
            </span>
          </div>

          <div className="md-height sm-mobileView" style={{ overflowX: "hidden" }}>
            <div
              style={{
                marginTop: "1%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: "286px",
              }}
            >
              <Field
                                name={`machineOwnerShip-${this.state.MachineCount}`}
                                type="text"
                                component={SelectCardItem}
                                data={this.state.machineProof}
                                dataName={"type"}
                                sizeCard={"md-card"}
                                callbackFun={this.navigateToNextPage}
                            />
            </div>
          </div>
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    //reducer props to state
    machineList: getFormValues("machines")(state),
    formValue: getFormValues("GstUserDetails")(state),
    exitingMachineCount: state.eligibilityContainer.existingCustomerValue,
    gstNumber: getFormValues("GstDetails")(state),
    bankCounts: getFormValues("bankDetails")(state),
    machineCount: getFormValues("machineAndPropertyDetails")(state),
    machine: state.machine,
    loginReg:state.loginReg
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    //   gstBasedLogin: data => dispatch(GstLogin(data))
  };
};

let machineProofWraper = connect(mapStateToProps, mapDispatchToProps)(MachineOwnerShipProof);

export default withRouter(machineProofWraper);
