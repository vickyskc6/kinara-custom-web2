import React, { useEffect, useState } from "react";
import { withRouter } from "react-router";
import NetBankingForm from "./NetBankingForm.jsx";
import { reduxForm, Field, FormSection, getFormValues } from "redux-form";
import Header from "../../Helper/header/Header";
import { connect } from "react-redux";
import Footer from "../footer.jsx";
import "../../IncomeVerification/index.css";
import "./indexLoan.css";
const NetBankingActive = (props) => {
  const [hideButton] = useState(false);
  const [disableButton, setDisableButton] = useState(true);
  useEffect(() => {
    if (props.getCardValue !== undefined) {
      if (props.getCardValue.NetBankingCard !== undefined) {
        if (
          props.getCardValue.NetBankingCard.debitbankActive !== undefined &&
          props.getCardValue.NetBankingCard.netBankingActive !== undefined
        ) {
          if (
            props.getCardValue.NetBankingCard.debitbankActive.value !== undefined &&
            props.getCardValue.NetBankingCard.netBankingActive.value !== undefined
          ) {
            setDisableButton(false);
          } else {
            setDisableButton(true);
          }
        }
      }
    }
  }, [props.getCardValue]);
  const gotoNextPage = () => {
    switch (props.location.pathname) {
      case "/netBanking":
        props.history.push("/indexLoanSanctionDetails");
        break;

      default:
        return null;
    }
  };
  const gotoPreviousPage = () => {
    switch (props.location.pathname) {
      case "/netBanking":
        props.history.goBack();
        break;
      default:
        return null;
    }
  };
  return (
    <div>
      <Header title={"Loan Disbursement Bank "} phoneICon={true} />

      <div className="document_container isSliderTopTrue">
        <div className="netBanking">
          <div style={{ padding: "20px", display: "flex", flexDirection: "column" }}>
            <span className="sanction_second_text">Is your </span>
            <span className="sanction_text">Netbanking Active?</span>
          </div>
        </div>
        <form style={{ display: "flex", justifyContent: "flex-end" }}>
          <FormSection name="NetBankingCard">
            <Field name="netBankingActive" component={NetBankingForm} id="netBankingActive" />
          </FormSection>
        </form>
        <div className="netBanking">
          <div style={{ padding: "20px", display: "flex", flexDirection: "column" }}>
            <span className="sanction_second_text">Is your </span>
            <span className="sanction_text">Debit Card Active??</span>
          </div>
        </div>
        <form style={{ display: "flex", justifyContent: "flex-end" }}>
          <FormSection name="NetBankingCard">
            <Field name="debitbankActive" component={NetBankingForm} id="debitbankActive" />
          </FormSection>
        </form>
      </div>
      <div className="hell">
        <Footer
          hideButton={hideButton}
          disableButton={disableButton}
          gotoNextPage={gotoNextPage}
          gotoPreviousPage={gotoPreviousPage}
          footerValue={10}
        />
      </div>
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    getCardValue: getFormValues("NetbankingCard")(state),
  };
};

const mapDispatchToProps = (dispatch) => {
  return {};
};
let NetBankingActiveWraper = connect(mapStateToProps, mapDispatchToProps)(NetBankingActive);

//redux form
const NetBankingCard = reduxForm({
  form: "NetbankingCard",
  destroyOnUnmount: false,
})(NetBankingActiveWraper);

export default withRouter(NetBankingCard);
