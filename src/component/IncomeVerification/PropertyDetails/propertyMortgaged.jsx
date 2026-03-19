import React, { Component } from 'react';
import SelectCardItem from "../../Helper/selectCardItem/SelectCardItem";
import { LanguageCheck } from '../LanguageCheck';
import { Field, getFormValues } from "redux-form";
import { setPropertyName } from '../../../store/actions/PropertyActionCreator.js'
import { connect } from "react-redux";
import { withRouter } from "react-router";
import { webLastAccessedScreen } from "../../../store/actions/loginRegister";

class PropertyMortgaged extends Component {
    constructor(props) {
        super(props);
        this.state = {
            propertyCount: 0,
            propertyMortgagedList: [
                {
                    type: "Yes",
                    value: "Yes",
                    id: "Yes",

                },
                {
                    type: "No",
                    value:'No',
                    id:'no'
                },

            ]

        }
    }
    componentDidMount() {
        this.props.webLastAccessedScreen(this.props.location.pathname)

        if (this.props.property) {
            this.setState({
                propertyCount: this.props.property.count
            });
        }
    }

    render() {
        let language = LanguageCheck(this.props.loginReg, 'NumberOfMachineIndex', "machine")

        return (<div>

            <div className="md-height sm-mobileView">
                <div
                    style={{
                        marginTop: "3%",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-statr",
                        width: "280px"
                    }}
                >
                    <span className="_two_header">{language["propertyMort"]}</span>
                    {/* <span className="_two_header">Mortgaged to any</span>
                    <span className="_two_header">Financier?</span> */}
                </div>
                <div className="">
                    <div
                        style={{
                            marginTop: "1%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            // width: "286px"
                        }}
                    >
                        <Field

                            name={`propertyMortgaged-${this.state.propertyCount}`}
                            type="text"
                            component={SelectCardItem}
                            data={this.state.propertyMortgagedList}
                            dataName={"id"}
                            sizeCard={"xs-card"}
                        // callbackFun={this.navigateToNextPage}
                        />

                    </div>
                </div>
            </div>

        </div>);
    }
}


const mapStateToProps = state => {

    return {
        //reducer props to state
        propertyList: getFormValues("property")(state),
        machineCount: getFormValues("machineAndPropertyDetails")(state),
        property: state.property,
        loginReg: state.loginReg
    };
};

const mapDispatchToProps = dispatch => {
    return {
        //   gstBasedLogin: data => dispatch(GstLogin(data))
        setPropertyName: data => dispatch(setPropertyName(data)),
        webLastAccessedScreen: data => dispatch(webLastAccessedScreen(data))
    };
};

let propertyMortgagedWraper = connect(mapStateToProps, mapDispatchToProps)(
    PropertyMortgaged
);

export default withRouter(propertyMortgagedWraper);