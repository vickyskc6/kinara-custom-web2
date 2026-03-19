import React, { Component } from "react";
import { connect } from 'react-redux';
import Header from "../Helper/header/Header";
import man from "../../assets/images/Call Center_Man.png";
import "./FieldOfficer.css";
import { LoanText} from '../../assets/languageStrings/LoanApproval/loanApproval'
import { customeGet } from "../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
class FieldOfficer extends Component {
  constructor(props) {
    super(props);
    this.state = {
      language:  customeGet(this.props, 'loginReg.selectLanguage.valueInfo.currentLanguage', null) || this.props.loan.existingValues?this.props.loan.existingValues.eligibilityPrefferedLanguage.value:'English'
    };
  }
  render() {
    const { changeAmount, fieldOfficerMessage} = LoanText[this.state.language]
    return (
      <div>
        <Header title={changeAmount} phoneICon={true} />

        <div className="field-officer">
          <div className="field-pic">
            <img loading='lazy' src={man} alt={"Loading"}/>
          </div>
          <div className="field-pic">
            <div style={{ width: "350px" }}>
              <span className="fieldOfficerMessage">
              {fieldOfficerMessage}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return{
    loan:state.loan,
    loginReg: state.loginReg,
  }
}
export default connect(mapStateToProps,null)(FieldOfficer);
