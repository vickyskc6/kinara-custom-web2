import React, { Component } from "react";
import { withRouter } from "react-router";
import Header from "../../Helper/header/Header";
import { reduxForm, Field, FormSection, getFormValues } from "redux-form";
import { webLastAccessedScreen } from "../../../store/actions/loginRegister";
import { required } from "../../Helper/form/Validation/Validate";
import { connect } from "react-redux";
import NomineeList from "./nomineeList.jsx";
import NomineeDob from "./NomineeDOB.jsx";
import { TextBox } from "../../Helper/form/antdRf/antdRF";
import "../../IncomeVerification/index.css";
import IncomeVerificationFooter from "../../IncomeVerification/IncomeVerificationFooter";
import "./indexNominee.css";
import { LoanLanguageStrings } from "../../IncomeVerification/LanguageCheck";
class NomineeDetails extends Component {
  constructor(props) {
    super(props);
    this.state = {
      disableButton: true,
      hideButton: false,
    };
  }
  componentDidMount() {
    if (this.props.loginReg) {
      let path = this.props.loginReg.webLast_accessed_screen;
      if (path !== this.props.location.pathname) {
        this.props.webLastAccessedScreen(this.props.location.pathname);
      }
    }

    if (this.props.nomineeFillDetails !== undefined) {
      if (this.props.nomineeFillDetails.nomineeDetails !== undefined) {
        this.enableNextButton();
      }
    }
  }

  getDetailsValues = () => {
    // let data = {};
    if (this.props.nomineeDetails === undefined) {
      this.props.initialize({ nomineeDetails: {} });
    } else {

    }
  }
  componentDidUpdate(prevprops) {
    if (prevprops.nomineeFillDetails !== this.props.nomineeFillDetails) {
      this.enableNextButton();
    }
  }

  enableNextButton = () => {
    if (this.props.nomineeFillDetails.nomineeDetails !== undefined) {
      if (
        this.props.nomineeFillDetails.nomineeDetails.nominee_type &&
        this.props.nomineeFillDetails.nomineeDetails.Nominee_name &&
        this.props.nomineeFillDetails.nomineeDetails.Nominee_Dob
      ) {
        if (
          this.props.nomineeFillDetails.nomineeDetails.nominee_type.value !== "" &&
          this.props.nomineeFillDetails.nomineeDetails.Nominee_name.value !== "" &&
          this.props.nomineeFillDetails.nomineeDetails.Nominee_Dob.value !== ""
        ) {
          this.setState({
            disableButton: false,
          });
        } else {
          this.setState({
            disableButton: true,
          });
        }
      }
    }
  };
  gotoPreviousPage = () => {
    switch (this.props.location.pathname) {
      case "/nomineeFillDetails":
        this.props.history.push("nomineeDetails");
        break;
      default:
        return null;
    }
  };
  gotoNextPage = () => {
    switch (this.props.location.pathname) {
      case "/nomineeFillDetails":
        this.props.history.push("/nomineeAddress");
        break;
      default:
        return null;
    }
  };
  render() {
    let language = LoanLanguageStrings(this.props.loan.existingValues["eligibilityPrefferedLanguage"].value);
    // let language = LoanLanguageStrings("Tamil")

    let cssdescider = this.props.loan.existingValues['eligibilityPrefferedLanguage'].value === "Tamil" ? "Tamil" :""
    // let cssdescider = "Tamil"
    return (
      <div>
        <Header title={language['nomineeDetailsHeader']} phoneICon={true} />
        <div className="document_container isSliderTopTrue">
          <div
           className={`based-language-${cssdescider}`}
            
          >
            <span className= {`Nomi-one-${cssdescider}`} >{language["selectNominee"]}</span>

            <form>
              <FormSection name="nomineeDetails" className='nomineeDetailsContainer'>
                <Field name="nominee_type" component={NomineeList} />
                <span className= {`Nomi-one-${cssdescider}`}>{language["nomineeName"]}</span>
                <Field
                  type="text"
                  component={TextBox}
                  placeholder="Type here"
                  name="Nominee_name"
                  validate={[required]}
                  minLength={3}
                  maxLength={20}
                />
                <span className= {`Nomi-one-${cssdescider}`}>{language['nomineeDob']}</span>
                <Field component={NomineeDob} name="Nominee_Dob" />
              </FormSection>
            </form>
          </div>
        </div>
        <div className="hell">
          <IncomeVerificationFooter
            hideButton={this.state.hideButton}
            disableButton={this.state.disableButton}
            gotoNextPage={this.gotoNextPage}
            gotoPreviousPage={this.gotoPreviousPage}
            footerValue={49}
          />
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    propertyList: getFormValues("property")(state),
    changedAmount: getFormValues("changeLoanAmount")(state),
    nomineeFillDetails: getFormValues("nomineeDetails")(state),
    loginReg: state.loginReg,
    loan:state.loan
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
  };
};
let NomineeDetailsWraper = connect(mapStateToProps, mapDispatchToProps)(NomineeDetails);

//redux form
const Nominee = reduxForm({
  form: "nomineeDetails",
  destroyOnUnmount: false,
})(NomineeDetailsWraper);

export default withRouter(Nominee);
