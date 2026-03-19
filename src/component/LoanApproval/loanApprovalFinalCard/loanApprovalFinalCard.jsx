import React, { useState, useEffect } from "react";
import "./loanApprovalFinalDetails.css";
import Header from "../../Helper/header/Header";
import { connect } from "react-redux";
import { withRouter, useLocation } from "react-router";
import { webLastAccessedScreen } from "../../../store/actions/loginRegister";
import useWebLastAccessScreen from '../../../customeHooks/lastAccessScreen/useWebLastAccessScreen'
import { LoanLanguageStrings } from "../../IncomeVerification/LanguageCheck";
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
const LoanApprovalFinalCard = (props) => {
  const [cardValues, setCardValue] = useState(null);
  // const [extValues, setExtValue] = useState(null)
  // const [date] = useState({
  //   '01': "January",
  //   '02': "Febraury",
  //   '03': "March",
  //   '04': "April",
  //   '05': "May",
  //   '06': "June",
  //   '07': "July",
  //   '08': "August",
  //   '09': "September",
  //   '10': "October",
  //   '11': "November",
  //   '12': "December"
  // })
  useEffect(() => {
    if (props.loan.decodedValue && props.loan.existingValues && props.loan.existingValues.FirstEMIDate) {

      setCardValue(props.loan.existingValues);
      // setExtValue(props.loan.existingValues.FirstEMIDate.value)
    } else {
      setCardValue({
        average_bank_balance: "0",
        average_bank_deposit: "0",
        deviation_critieria_failed: "NA",
        deviation_matrix_result: "NA",
        dscr: "0",
        error_response_code: "NONE",
        interest_rate: "0",
        kinara_emi: "0",
        loan_amount: "0",
        loan_amount_reason: "",
        loan_decision: "",
        loan_secured: "",
        message: "",
        net_income: "0",
        risk_model_result: "",
        risk_score: 0,
        status: "",
        tenure: "",
        verified_revenue: "60000.0",
      });
    }
  }, [props.loan]);
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);
  console.log(cardValues)
  useEffect(() => {
    window.addEventListener(
      "popstate",
      (event) => {
        if (event.state) {
          //do your code here
          props.webLastAccessedScreen(props.location.pathname);

          // alert("adae")
        }
      },
      false
    );
    window.history.pushState(
      { name: "browserBack" },
      "on browser back click",
      window.location.href
    );
    window.history.pushState(
      { name: "browserBack" },
      "on browser back click",
      window.location.href
    );
  });
  const numberRupee = (num) => {
    let value = num;
    let rupee = value.toLocaleString("en-IN");

    return rupee;
  };
  // let hoook = extValues !== null ? extValues.split("-") : "";
  // let startDate = "";
  // let month = '';
  // let year = '';
  // if (hoook.length === 3) {
  //   startDate = `${hoook[2]}`;
  //   month = `${date[hoook[1]]}`;
  //   year = `${hoook[0]}`
  // }
  let language = LoanLanguageStrings(customeGet(props, 'loginReg.selectLanguage.valueInfo.currentLanguage', 'English'));

  let lan = props.loan.existingValues["eligibilityPrefferedLanguage"].value === "Tamil" ? "Tamil" : "";

  return (
    <div>
      <Header title={language["ApprovedLoanDetails"]} phoneICon={true} />

      <div className="loanApprovalFinalContainer">
        <div className="finalApproval_header">
          <div className="finalApproval_Emi">
            {cardValues !== null ? `₹ ${numberRupee(Math.round(cardValues.KinaraEMI.value))}` : ""}
          </div>
          <div className="finalApp_emiText">{language["monthlyEmi"]}</div>
        </div>
        <div className="finalApproval_body">
          <div style={{marginTop:'19%',flex:'70%'}}>
            <div className="final_loanAmount">
              {cardValues !== null ? `₹ ${numberRupee(Math.round(cardValues.TotalLoanAmount.value))}` : ""}
            </div>
            <div style={{ fontSize: "18px", textAlign: "center" }}>{language["loanAmount"]}</div>
          </div>
          <div className="finalLoanAmtBodytxt">
            <div className="bodyCntr">
              <p className="finalAppBodyValNum">{cardValues !== null ? cardValues.Tenure.value : ""}</p>
              <p className={`finalAppBodyValText-${lan}`}>{language["tenure"]}</p>
              <p className={`finalAppBodyValText-${lan}`}>{language["months"]}</p>
            </div>
            <div className="bodyCntr">
              <p className="finalAppBodyValNum">
                {`${cardValues !== null ? cardValues.InterestRate.value : ""}%`}
              </p>
              <p className={`finalAppBodyValText-${lan}`}>{language['intrest']}</p>
              <p className={`finalAppBodyValText-${lan}`}>{language['rate']}</p>
            </div>
          </div>
        </div>
        {false && <div className="finalApproval_Footer">
          {/* <div className="footerOne">
            <div className="footerMonthValStart">
              <p>{startDate}</p>
              <p>{month}</p>
              <p>{year}</p>
            </div>
            <div>{language["startDate"]}</div>
          </div>
          <div className="footerTwo">
            <div className="footerMonthValStart">
              <p>{startDate}</p>
              <p>{month}</p>
              <p>{year}</p>
            </div>
            <div>{language["endDate"]}</div>
          </div> */}
        </div>}
      </div>
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    loan: state.loan,
    loginReg: state.loginReg,
  };
};
const mapDispatchToProps = (dispatch) => {
  return {
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
  };
};

let ApplicationLoanEndWraper = connect(mapStateToProps, mapDispatchToProps)(LoanApprovalFinalCard);

export default withRouter(ApplicationLoanEndWraper);
