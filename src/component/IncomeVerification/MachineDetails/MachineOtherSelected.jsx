import React, { Component } from "react";
import { Field } from "redux-form";
import { TextBox } from "../../Helper/form/antdRf/antdRF";
import {
  required,
  //   minLength6,
  minLength4,
} from "../../Helper/form/Validation/Validate";
import { connect } from "react-redux";
import { withRouter } from "react-router";
export class MachineOtherSelected extends Component {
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
  render() {
    return (
      <div style={{ display: "flex", flexDirection: "column", width: "286px" }}>
        <Field
          type="text"
          component={TextBox}
          placeholder="Enter here"
          name={`otherMachineType_${this.state.MachineCount}`}
          validate={[required, minLength4]}
          minLength={5}
          maxLength={40}
          defaultValue={'OtherMachine'}
          disabled={true}
        />
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    //reducer props to state

    machine: state.machine,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    //   gstBasedLogin: data => dispatch(GstLogin(data))
  };
};

let machineOthersWraper = connect(mapStateToProps, mapDispatchToProps)(MachineOtherSelected);

export default withRouter(machineOthersWraper);
