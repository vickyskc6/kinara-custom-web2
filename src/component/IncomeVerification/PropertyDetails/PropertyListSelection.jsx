import React, { Component } from "react";
import SelectCardItem from "../../Helper/selectCardItem/SelectCardItem";

import { Field, getFormValues } from "redux-form";
import { setPropertyName } from "../../../store/actions/PropertyActionCreator.js";
import { connect } from "react-redux";
import { withRouter } from "react-router";
import './property.css'
import { webLastAccessedScreen } from "../../../store/actions/loginRegister";

class PropertyListSelection extends Component {
  constructor(props) {
    super(props);
    this.state = {
      propertyCount: 0,
      PropertyName: "",
      propertyList: [
        {
          type: "Land",
        },
        {
          type: "Business Premise",
        },
        {
          type: "Residential Premise",
        },
      ],
      propertys: {},
    };
  }
  componentDidMount() {

    this.props.webLastAccessedScreen(this.props.location.pathname)

    let propertyList = this.state.propertyList;
    if (this.props.property && false) {
      if (this.props.property.propertyName !== undefined) {
        if (
          this.props.property.propertyName[`property-Price-${this.props.property.count - 1}`] !==
          undefined
        ) {
          let newList = propertyList.filter((data) => {
            return (
              data.type !==
              this.props.property.propertyName[`property-Price-${this.props.property.count - 1}`]
            );
          });

          this.setState({
            propertyList: newList,
          });
        }
        this.setState({ propertys: this.props.property.propertyName });
      }
    }
    this.setState({
      propertyCount: this.props.property.count,
    });
  }

  navigateToNextPage = (value) => {
    // this.props.setPropertyName(value.type)
    let propertys = this.state.propertys;

    propertys[`property-Price-${this.state.propertyCount}`] = value.type;

    this.props.setPropertyName(propertys);

    switch (this.props.location.pathname) {
      case "/propertyDetails/propertySelectionList/":
        this.props.history.push("propertyPrice/");
        break;
      default:
        return null;
    }
    this.setState({
      PropertyName: value.type,
      propertys,
    });
  };
  render() {
    return (
      <div className="md-height sm-mobileView propertySelectList">
        <span className="_two_header">{this.props.title}</span>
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
            name={`propertyType-${this.state.propertyCount}`}
            type="text"
            component={SelectCardItem}
            data={this.state.propertyList}
            dataName={"type"}
            sizeCard={"md-card"}
            callbackFun={this.navigateToNextPage}
          />
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    //reducer props to state
    propertyList: getFormValues("property")(state),
    machineCount: getFormValues("machineAndPropertyDetails")(state),
    property: state.property,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    //   gstBasedLogin: data => dispatch(GstLogin(data))
    setPropertyName: (data) => dispatch(setPropertyName(data)),
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
  };
};

let propertyListWraper = connect(mapStateToProps, mapDispatchToProps)(PropertyListSelection);

export default withRouter(propertyListWraper);
