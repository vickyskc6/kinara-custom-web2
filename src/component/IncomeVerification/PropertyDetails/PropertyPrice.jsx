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
import { LanguageCheck } from "../LanguageCheck";
import { convertNumberToWords } from "../../Helper/numberToLetters/NumbersToLetters";
import { webLastAccessedScreen } from "../../../store/actions/loginRegister";

class PropertyPrice extends Component {
  constructor(props) {
    super(props);
    this.state = {
      propertyCount: 0,
      neededLoanValue: "",
      zeroShowing: true,
      propertyName: "",
    };
  }
  componentDidMount() {
    this.props.webLastAccessedScreen(this.props.location.pathname)

    if (this.props.property) {
      this.setState({
        propertyCount: this.props.property.count,
        propertyName: this.props.property.propertyName[
          `property-Price-${this.props.property.count}`
        ],
      });
    }
    if (this.props.propertyList) {
      if (
        this.props.propertyList.property[
          `property-${
            this.props.property.propertyName[`property-Price-${this.props.property.count}`]
          }-Price-${this.props.property.count}`
        ]
      ) {
        this.setState({
          neededLoanValue: this.props.propertyList.property[
            `property-${
              this.props.property.propertyName[`property-Price-${this.props.property.count}`]
            }-Price-${this.props.property.count}`
          ].value,
          zeroShowing: false,
        });
      }
    }
  }

  componentDidUpdate(prevProps) {
 
    if (prevProps.propertyList !== this.props.propertyList) {
      this.setState({
        propertyName: this.props.property.propertyName[
          `property-Price-${this.state.propertyCount}`
        ],
      });
    }
  }
  propertyPrice = (event, newValue, previousValue, name) => {
    if (event) {
      this.setState({
        neededLoanValue: event.value,
        propertyName: this.props.property.propertyName[
          `property-Price-${this.state.propertyCount}`
        ],
        zeroShowing: false,
      });
    }
  };

  render() {
    let language = LanguageCheck(this.props.loginReg,'NumberOfMachineIndex',"machine")
let priceHeader = language["valueOfProperty"].replace("X",`${this.state.propertyCount}`)
    return (
      
 
          <div
            style={{
              marginTop: "3%",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              width: "350px",
            }}
          >
            {/* <span className="_two_header">What is the Value of Your</span> */}
            <span className="_two_header">{priceHeader}</span>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                width: "286px",
              }}
            >
              <Field
                type="number"
                component={TextBox}
                placeholder="Enter here"
                name={`property-${this.state.propertyName}-Price-${this.state.propertyCount}`}
                validate={[required, minLength4]}
                minLength={5}
                maxLength={40}
                onChange={this.propertyPrice}
                NumberPropertyType={this.state.propertyName}
                // valueInfo={"hoooks"}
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
              <br />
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

let PropertyPriceWraper = connect(mapStateToProps, mapDispatchToProps)(PropertyPrice);

export default withRouter(PropertyPriceWraper);
