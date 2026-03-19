import React from "react";

import { Button } from "antd";
import { connect } from "react-redux";
import "./indexLoan.css";
import { getFormValues } from "redux-form";
const NetBankingForm = (props) => {
  const yesClicked = (type) => {
    props.input.onChange({ type: "string", value: type, valueInfo: {} });
  };

  const noClicked = (type) => {
    props.input.onChange({ type: "string", value: type, valueInfo: {} });
  };

  return (
    <>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-evenly",
          height: "100px",
          width: "100px",
        }}
      >
        <Button
          id={props.id}
          type="primary"
          shape="round"
          size="small"
          style={{
            height: "40px",
            border: "1.5px solid #CC363F",

            backgroundColor:
              props.activeCards.NetBankingCard[props.id].value === "yes" ? "#87C89E" : "#ffffff",
          }}
          onClick={(type) => {
            yesClicked((type = "yes"));
          }}
        >
          <span
            style={{
              color:
                props.activeCards.NetBankingCard[props.id].value === "yes" ? "#ffffff" : "#484848",
            }}
          >
            Yes
          </span>
        </Button>
        <Button
          id={props.id}
          type="primary"
          shape="round"
          size="small"
          style={{
            height: "40px",
            border: "1.5px solid #CC363F",
            backgroundColor:
              props.activeCards.NetBankingCard[props.id].value === "no" ? "#87C89E" : "#ffffff",
          }}
          onClick={(type) => {
            noClicked((type = "no"));
          }}
        >
          <span
            style={{
              color:
                props.activeCards.NetBankingCard[props.id].value === "no" ? "#ffffff" : "#484848",
            }}
          >
            No
          </span>
        </Button>
      </div>
    </>
  );
};

const mapStateToProps = (state) => {
  return {
    activeCards: getFormValues("NetbankingCard")(state),
  };
};

const mapDispatchToProps = (dispatch) => {
  return {};
};
let NetBankingFormWraper = connect(mapStateToProps, mapDispatchToProps)(NetBankingForm);

export default NetBankingFormWraper;
