import React, { Component } from "react";
import { BusinessTypeHandler } from "../../Helper/form/antdRf/antdRF";
import { required } from "../../Helper/form/Validation/Validate";
import { Field, getFormValues } from "redux-form";
import { connect } from "react-redux";
import { withRouter } from "react-router";
import './machine.css'
import { isMobileDevice, sectionpopulatore } from '../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection'
// import { machineDetails } from '../../../mapingValue/mapingValue';

import { Button } from "antd";
export class MachineListSelection extends Component {
  constructor(props) {
    super(props);
    this.state = {
      MachineCount: 1,
      machineryTypeValue: "",
      backColor: "#FFFFFF",
      border: "1px solid #CC363F",
      textColor: "#484848",
      hideButton: false,
      disableButton: true
    };
  }
  componentDidMount() {

    if (this.props.machine) {

      if (this.props.machineCount !== undefined) {
        if (this.props.machineCount.machineAndPropertyDetails) {
          if (this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount !== undefined) {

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
                  MachineCount: this.props.machine.count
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

    //existing customer values set
    //  if(this.props.exitingMachineCount){



    //   if(this.props.exitingMachineCount.machineDetails){
    //     let machineCountValue = this.props.exitingMachineCount.machineDetails;
    //     machineCountValue.map((processVarName)=> {
    //      return Object.keys(processVarName).map((dynamicProcVarName)=> {

    //         if([machineDetails[dynamicProcVarName]]){
    //         let  fiedlValue = processVarName[dynamicProcVarName];
    //         if(machineDetails[dynamicProcVarName] === 'machineryCount'){

    //           fiedlValue ={'Year':processVarName[dynamicProcVarName]};
    //           }
    //           sectionpopulatore('machines',{[machineDetails[dynamicProcVarName]]:{'value':fiedlValue,type:'String',valueInfo:{ existingCustoVal: true }}},this.props)
    //         }
    //         return'';
    //       })

    //     })
    //   }
    // }



  }

  gotoPreviousPage = () => {
    switch (this.props.location.pathname) {
      case "/machineDetails/machineSelectionList/":
        this.props.history.push("/machineDetails/notHypothecated/");
        break;

      default:
        return null;
    }
  };

  entering = () => {
    this.setState({
      backColor: "#87C89E",
      border: "1px solid #87C89E",
      textColor: "#FFFFFF"
    });
    this.props.hidingNextButton(true);
  };

  leave = () => {
    this.setState({
      backColor: "#FFFFFF",
      border: "1px solid #CC363F",
      textColor: "#484848"
    });
    this.props.hidingNextButton(false);
  };
  otherOptionClicked = async () => {
    switch (this.props.location.pathname) {
      case "/machineDetails/machineSelectionList/":
        // this.props.history.push("/machineDetails/machineOthersSelected/");
        if (!this.props.machineList) { this.props.parentProps.initialize({ machines: {} }) }
        sectionpopulatore("machines", {
           [`machineryOthersType-${this.state.MachineCount}`]: { value: 'OtherMachine', type: "String", valueInfo: {}, },
           [`machineType_${this.state.MachineCount}`]:{}
           }, this.props.parentProps)
        setTimeout(() => this.props.history.push('/machineDetails/machineSelectionList/cntUniqueMachine'), 1000)
        break;

      default:
        return null;
    }
  };
  render() {
    const disabled = this.state.MachineCount > 0 && this.props.machineList && this.props.machineList.machines && this.props.machineList.machines[`machineryType-${this.state.MachineCount}`] && this.props.machineList.machines[`machineryType-${this.state.MachineCount}`].value ? true : false;
    const mobileDevice = isMobileDevice();
    return (
      <div className="md-height sm-mobileView" >
        <div className="machineList">
          <Field
            name={`machineType_${this.state.MachineCount}`}
            component={BusinessTypeHandler}
            validate={[required]}
            businessData={this.props.types}
          />
          <div
            style={{
              marginTop: "1%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: `${mobileDevice ? '' : '380px'}`
            }}
          >
            <Button
              type="primary"
              shape="round"
              size={"large"}
              onMouseEnter={this.entering}
              onMouseLeave={this.leave}
              disabled={disabled}
              style={{
                background: this.state.backColor,
                border: this.state.border
              }}
              onClick={this.otherOptionClicked}
            >
              <span style={{ color: this.state.textColor }}>Other</span>
            </Button>
          </div>
        </div>
      </div>
    );
  }
}

const mapStateToProps = state => {

  return {
    //reducer props to state
    machineList: getFormValues("machines")(state),
    formValue: getFormValues("GstUserDetails")(state),
    exitingMachineCount: state.eligibilityContainer.existingCustomerValue,
    gstNumber: getFormValues("GstDetails")(state),
    bankCounts: getFormValues("bankDetails")(state),
    machineCount: getFormValues("machineAndPropertyDetails")(state),
    machine: state.machine
  };
};

const mapDispatchToProps = dispatch => {
  return {
    //   gstBasedLogin: data => dispatch(GstLogin(data))
  };
};

let machineListWraper = connect(mapStateToProps, mapDispatchToProps)(
  MachineListSelection
);

export default withRouter(machineListWraper);
