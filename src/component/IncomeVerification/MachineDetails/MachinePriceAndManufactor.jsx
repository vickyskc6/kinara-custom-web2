import React, { Component } from "react";
import { Field, getFormValues } from "redux-form";
import { TextBox } from "../../Helper/form/antdRf/antdRF";
import {
  required,
  //   minLength6,
  minLength4,
} from "../../Helper/form/Validation/Validate";
import { connect } from "react-redux";
import { withRouter } from "react-router";
import { Row, Col } from "antd";
import { calculateHypothecatedCount } from "../../../store/actions/MachineActionCreator";
import { LanguageCheck } from "../LanguageCheck";
import { convertNumberToWords } from "../../Helper/numberToLetters/NumbersToLetters";
import "./machine.css";
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
export class MachinePriceAndManufactor extends Component {
  constructor(props) {
    super(props);
    this.state = {
      MachineCount: 0,
      neededLoanValue: "",
      zeroShowing: true,
      machineType: "",
      maxBasedOnHypothecateCount: 0,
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
              if (this.props.machineList.machines[`machineType_${this.props.machine.count}`]) {
                this.props.calculateHypothecated(
                  this.props.machineList.machines[`machineType_${this.props.machine.count}`].value
                );
              }

              this.setState({
                MachineCount: this.props.machine.count,
                machineType: this.props.machineList.machines[
                  `machineType_${this.props.machine.count}`
                ]
                  ? this.props.machineList.machines[`machineType_${this.props.machine.count}`]
                      .value
                  : this.props.machineList.machines[
                      `machineOthersType_${this.props.machine.count}`
                    ].value,
              });
            } else if (
              this.props.machine.count <=
              this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount.value.Year
            ) {
              if (this.props.machine.statusForMachineReached === false) {
                if (this.props.machineList !== undefined) {
                  if (this.props.machineList.machines !== undefined) {
                    if (
                      this.props.machineList.machines[`machineType_${this.props.machine.count}`]
                    ) {
                      this.props.calculateHypothecated(
                        this.props.machineList.machines[`machineType_${this.props.machine.count}`]
                          .value
                      );
                      this.setState({
                        machineType: this.props.machineList.machines[
                          `machineType_${this.props.machine.count}`
                        ].value,
                      });
                    } else if (
                      this.props.machineList.machines[
                        `machineOthersType_${this.props.machine.count}`
                      ]
                    ) {
                      this.props.calculateHypothecated(
                        this.props.machineList.machines[
                          `machineOthersType_${this.props.machine.count}`
                        ].value
                      );
                      this.setState({
                        machineType: this.props.machineList.machines[
                          `machineOthersType_${this.props.machine.count}`
                        ].value,
                      });
                    }
                  }
                }
                this.setState({
                  MachineCount: this.props.machine.count,
                });
              } else {
                if (this.props.machineList !== undefined) {
                  if (this.props.machineList.machines !== undefined) {
                    if (
                      this.props.machineList.machines[`machineType_${this.props.machine.count}`]
                    ) {
                      this.props.calculateHypothecated(
                        this.props.machineList.machines[`machineType_${this.props.machine.count}`]
                          .value
                      );
                      this.setState({
                        machineType: this.props.machineList.machines[
                          `machineType_${this.props.machine.count}`
                        ].value,
                      });
                    } else if (
                      this.props.machineList.machines[
                        `machineOthersType_${this.props.machine.count}`
                      ]
                    ) {
                      this.props.calculateHypothecated(
                        this.props.machineList.machines[
                          `machineOthersType_${this.props.machine.count}`
                        ].value
                      );
                      this.setState({
                        machineType: this.props.machineList.machines[
                          `machineOthersType_${this.props.machine.count}`
                        ].value,
                      });
                    }
                  }
                  this.setState({
                    MachineCount: this.props.machine.count,
                  });
                }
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

  componentDidUpdate(prevProps) {
    
    if (prevProps.machine.HypothecatedCount !== this.props.machine.HypothecatedCount) {
      this.setState({
        maxBasedOnHypothecateCount: this.props.machine.HypothecatedCount,
      });
    }
  }

  machinePrice = (event, newValue, previousValue, name) => {
    if (event) {
      this.setState({
        neededLoanValue: event.value,

        zeroShowing: false,
        // neededLoanValueInWords: toWords
      });
    }

    this.props.calculateHypothecated(this.state.machineType);
  };

  // getMaxVal = (event, newValue, previousValue, name) => {
  //   this.props.updatehypocount(newValue.value);
  // };

  render() {
    let language = LanguageCheck(this.props.loginReg,'NumberOfMachineIndex',"machine");
    let machineType = LanguageCheck(this.props.loginReg,'secureSemiSecure',"machine");
    
    let currentValue = language['currentValue'].replace("XXX",`${this.state.machineType || 'Other'}`);
    let manufacturer = language['manufacturer'].replace("XXX",`${this.state.machineType || 'Other'}`);
    const getmachineType = customeGet(this.props.machineList, `machines.machineType_${this.state.MachineCount}.value`, null);
    return (
      <div
      className="md-height sm-mobileView" 
      style={{
        maxHeight: "58vh",
        minWidth: "325px",
        marginTop: "3%",
        overflowY:"scroll",
        overflowX:"hidden"
      }}>
        {!getmachineType || getmachineType === 'OtherMachine' ?<Field
          type="text"
          component={TextBox}
          placeholder={language['enter']}
          labelTwo={machineType.otherMachineType}
          name={`otherMachineType_${this.state.MachineCount}`}
          minLength={5}
          maxLength={50}
          onChange={this.getMaxVal}
          maxVal={this.props.machine.HypothecatedCount}
          errorMsg={language["checkCount"]}
        />:null}

        <Field
          type="number"
          component={TextBox}
          labelTwo={currentValue}
          placeholder={language['enter']}
          name={`machinePrice-${this.state.MachineCount}`}
          validate={[required, minLength4]}
          minLength={5}
          maxLength={9}
          onChange={this.machinePrice}
        />
        <Row style={{ display: "flex", justifyContent: "center" }}>
          <Col>
            <span
              style={{
                textAlign: "center",
                fontStyle: "normal",
                fontSize: "30px",
                fontWeight: "800px",
                lineHeight: "30px",
                color: "#484848",
              }}
            >
              ₹
            </span>
          </Col>
        </Row>

        {this.state.zeroShowing === true || this.state.neededLoanValue === "" ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Row style={{ display: "block" }}>
              <Col>
                <span className="rupee_symbol">Zero</span>
              </Col>
            </Row>
            <br />
            <Row>
              <Col>
                <span className="rupee_symbol">₹</span>
              </Col>
            </Row>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              flexWrap:"wrap",
              width:330
              // width:"800px"
            }}
          >
            <Row style={{ display: "block" }}>
              <Col>
                <span className="rupee_symbol">
                  {convertNumberToWords(this.state.neededLoanValue)}
                </span>
              </Col>
            </Row>
            <br />
            <Row>
              <Col>
                <span className="rupee_symbol">₹</span>
              </Col>
            </Row>
          </div>
        )}

        <Field
          type="text"
          component={TextBox}
          placeholder={language['enter']}
          name={`machineManufacturer-${this.state.MachineCount}`}
          labelTwo={manufacturer}
          validate={[required, minLength4]}
          minLength={5}
          maxLength={40}
        />
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    //reducer props to state
    machineList: getFormValues("machines")(state),
    machineCount: getFormValues("machineAndPropertyDetails")(state),
    machine: state.machine,
    loginReg:state.loginReg
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    calculateHypothecatedCount: (data) => dispatch(calculateHypothecatedCount(data)),
  };
};

let machinePriceWraper = connect(mapStateToProps, mapDispatchToProps)(MachinePriceAndManufactor);

export default withRouter(machinePriceWraper);
