import React, { Component } from "react";
import SelectCardItem from "../../Helper/selectCardItem/SelectCardItem";

import { Field, getFormValues } from "redux-form";
import { setPropertyName } from "../../../store/actions/PropertyActionCreator.js";
import { connect } from "react-redux";
import { withRouter } from "react-router";
import { LanguageCheck } from '../LanguageCheck'
import { addMobileCssStyles } from '../../../chatBot'
import { isMobileDevice } from '../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection'
import { webLastAccessedScreen } from "../../../store/actions/loginRegister";

class PropertyOwnerShip extends Component {
  constructor(props) {
    super(props);
    this.state = {
      propertyCount: 0,
      propertyList: [
        {
          type: "Sale Deed",
          id: "Sale Deed",
          value: "Sale Deed",


        },
        {
          type: "Khata Certificate",
          id: "Khata Certificate",
          value: "Khata Certificate",


        },
        {
          type: "Latest Tax Paid Receipt",
          id: "Latest Tax Paid Receipt",
          value: "Latest Tax Paid Receipt",


        },
        {
          type: "Allotment Letter",
          id: "Allotment Letter",
          value: "Allotment Letter",


        },
        {
          type: "Possession Certificate",
          id: "Possession Certificate",
          value: "Possession Certificate"

        },
      ],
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
    // switch (this.props.location.pathname) {
    //   case "/propertyDetails/propertySelectionList/":
    //     this.props.history.push("propertyPrice/");
    //     break;
    //   default:
    //     return null;
    // }
  };
  render() {

    const isMobile = isMobileDevice();
    addMobileCssStyles(isMobileDevice);
    let machineUploadText = LanguageCheck(this.props.loginReg, 'IncomeVerificationWelcome',);

    return (
      <div>
        <div className="md-height sm-mobileView" style={{ maxHeight: `${isMobile ? '52vh' : ''}`, overflow: 'auto' }}>
          <div
            style={{
              marginTop: "3%",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-statr",
              width: "280px",
            }}
          >
            <span className="_two_header " style={{ 'max-width': '100%' }}>
              {machineUploadText.ownershipProofForProperty}
            </span>
          </div>

          <div style={{ overflowX: "hidden" }}>
            <div
              style={{
                marginTop: "1%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: "286px",
                // maxHeight:'41vh'
              }}
            >
              <Field
                name={`propertyOwnerShip-${this.state.propertyCount}`}
                type="text"
                component={SelectCardItem}
                data={this.state.propertyList}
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
    propertyList: getFormValues("property")(state),
    loginReg: state.loginReg,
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

let PropertyOwnerShipWraper = connect(mapStateToProps, mapDispatchToProps)(PropertyOwnerShip);

export default withRouter(PropertyOwnerShipWraper);
