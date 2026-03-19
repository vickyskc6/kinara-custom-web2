import React, { Component } from 'react';
import { connect } from "react-redux";
import { withRouter } from "react-router";
import { LanguageCheck } from '../LanguageCheck';
import BankAccountCounts from "../../Helper/form/incrementDegrement/BankAccountCounts";
import {
    reduxForm,
    Field, getFormValues
} from "redux-form";
import { sectionpopulatore } from '../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection'
class EmployeTypes extends Component {
    constructor(props) {
        super(props);
        this.state = {}
    }
    componentDidMount() {
        let exitValue = this.props.eligibilityContainer
        if (exitValue) {
            if (exitValue.documentUploads&&exitValue.documentUploads[0]) {
                let { noofFemaleEmpoyees, noofMaleEmpoyees } = exitValue.documentUploads[0];
                if (!this.props.employeeCount) {
                    this.props.initialize({})
                    sectionpopulatore('maleEmployeeCount',{value:{Year:noofMaleEmpoyees},type:"String",valueInfo:{}},this.props)
                    sectionpopulatore('femaleEmployeeCount',{value:{Year:noofFemaleEmpoyees},type:"String",valueInfo:{}},this.props)
                }
            }
        }
    }
    render() {
        let language = LanguageCheck(this.props.loginReg,"NumberOfMachineIndex","machine")

        return (
            <div style={{ display: "flex", justifyContent: "center", flexDirection: "column" }}>

                <Field
                    name={"maleEmployeeCount"}
                    component={BankAccountCounts}
                    label={language['male']}
                />
                <div style={{height:'2vh'}}></div>
                <Field
                    name={"femaleEmployeeCount"}
                    component={BankAccountCounts}
                    label={language['female']}
                />
                {/* <Field
                    name={"otherEmployeeCount"}
                    component={BankAccountCounts}
                    label={"Others"}
                /> */}


            </div>);
    }
}

const mapStateToProps = state => {
    return {
        //reducer props to state
        loginReg:state.loginReg,
        eligibilityContainer: state.eligibilityContainer.existingCustomerValue,
        employeeCount: getFormValues("employeeCounts")(state),

    };
};

const mapDispatchToProps = dispatch => {
    return {

    };
};

let EmployeeTypesWraper = connect(mapStateToProps, mapDispatchToProps)(
    EmployeTypes
);

//redux form
const EmployeeTypeDetails = reduxForm({
    form: "employeeCounts",
    destroyOnUnmount: false
})(EmployeeTypesWraper);
export default withRouter(EmployeeTypeDetails);


