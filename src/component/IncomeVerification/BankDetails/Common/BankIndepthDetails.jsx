import React, { useState, useEffect } from "react";
import Header from "../../../Helper/header/Header";
import { connect } from "react-redux";
import { withRouter } from "react-router";

import { getFormValues, reduxForm, FormSection } from "redux-form";
import { IncomeText } from "../../../../assets/languageStrings/IncomeVerification/incomeText";
import { Field } from "redux-form";

import { webLastAccessedScreen } from "../../../../store/actions/loginRegister";

import SliderStatus from "../../../Helper/statusBar/Slider";
import IncomeVerificationFooter from "../../IncomeVerificationFooter.jsx";
import AccountTypeList from "./AccountTypeList.jsx";
import { TextBox } from "../../../Helper/form/antdRf/antdRF";
import "./bank.css";
import "../../index.css";
const BankIndepthDetails = (props) => {
  const [selectLanguage, setSelectLanguage] = useState({});
  const [currentBankCount, setCurrentBankCount] = useState("");
  const [typeOfApplicant, setTypeOfApplicant] = useState("");
  const [hideButton] = useState(false);
  const [disableButton, setDisableButton] = useState(true);
  const [overAllBankCount, setOverAllBankCount] = useState("");
  console.log(overAllBankCount);
  useEffect(() => {
    if (props.loginReg !== undefined) {
      if (props.loginReg.selectLanguage.valueInfo) {
        if (props.loginReg.selectLanguage.valueInfo.currentLanguage) {
          setSelectLanguage(
            IncomeText[props.loginReg.selectLanguage.valueInfo.currentLanguage][
              "BankIndepthDetails"
            ]
          );
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    switch (props.location.pathname) {
      case "/bankDetails/mainApplicant/indepth":
        if (props.bank) {
          if (props.bankCounts !== undefined) {
            if (props.bankCounts.bankDetails["mainApplicant"]) {
              if (props.bankCounts.bankDetails["mainApplicant"].value.Year) {
                if (
                  props.bank.mainCount === props.bankCounts.bankDetails["mainApplicant"].value.Year
                ) {
                  setCurrentBankCount(props.bank.mainCount);
                } else if (
                  props.bank.mainCount <= props.bankCounts.bankDetails["mainApplicant"].value.Year
                ) {
                  if (props.bank.statusMainApplicantReached === false) {
                    setCurrentBankCount(props.bank.mainCount);
                  } else {
                    setCurrentBankCount(props.bank.mainCount);
                  }
                }
                setOverAllBankCount(props.bank.mainApplicantBankCount);
              }
            }
          } else {
            setCurrentBankCount(props.bank.mainCount);
          }
        }
        setTypeOfApplicant("Main Applicant");

        if (props.loginReg !== undefined) {
          let path = props.loginReg.webLast_accessed_screen;
          if (path !== props.location.pathname) {
            props.webLastAccessedScreen(props.location.pathname);
          }
        }
        break;
      case "/bankDetails/coApplicant/indepth":
        if (props.bank) {
          if (props.bankCounts !== undefined) {
            if (props.bankCounts.bankDetails["coApplicant"]) {
              if (props.bankCounts.bankDetails["coApplicant"].value.Year) {
                if (props.bank.coCount === props.bankCounts.bankDetails["coApplicant"].value.Year) {
                  setCurrentBankCount(props.bank.coCount);
                } else if (
                  props.bank.coCount <= props.bankCounts.bankDetails["coApplicant"].value.Year
                ) {
                  if (props.bank.statusCoApplicantReached === false) {
                    setCurrentBankCount(props.bank.coCount);
                  } else {
                    setCurrentBankCount(props.bank.coCount);
                  }
                }
                setOverAllBankCount(props.bank.coApplicantBankCount);
              }
            }
          } else {
            setCurrentBankCount(props.bank.coCount);
          }
        }
        setTypeOfApplicant("Co-Applicant");
        if (props.loginReg !== undefined) {
          let path = props.loginReg.webLast_accessed_screen;
          if (path !== props.location.pathname) {
            props.webLastAccessedScreen(props.location.pathname);
          }
        }
        break;
      case "/bankDetails/business/indepth":
        if (props.bank) {
          if (props.bankCounts !== undefined) {
            if (props.bankCounts.bankDetails["business"]) {
              if (props.bankCounts.bankDetails["business"].value.Year) {
                if (
                  props.bank.businessCount === props.bankCounts.bankDetails["business"].value.Year
                ) {
                  setCurrentBankCount(props.bank.businessCount);
                } else if (
                  props.bank.businessCount <= props.bankCounts.bankDetails["business"].value.Year
                ) {
                  if (props.bank.statusBusinessReached === false) {
                    setCurrentBankCount(props.bank.businessCount);
                  } else {
                    setCurrentBankCount(props.bank.businessCount);
                  }
                }
                setOverAllBankCount(props.bank.businessBankCount);
              }
            }
          } else {
            setCurrentBankCount(props.bank.businessCount);
          }
        }
        setTypeOfApplicant("Business");

        if (props.loginReg !== undefined) {
          let path = props.loginReg.webLast_accessed_screen;
          if (path !== props.location.pathname) {
            props.webLastAccessedScreen(props.location.pathname);
          }
        }
        break;
      default:
        return null;
    }
  }, [props]);

  const gotoNextPage = () => {
    switch (props.location.pathname) {
      case "/bankDetails/mainApplicant/indepth":
        props.history.push("/bankDetails/mainApplicant/bankCount/upload");
        // props.history.push("/bankDetails/mainApplicant/bankCount");
        break;
      case "/bankDetails/coApplicant/indepth":
        props.history.push("/bankDetails/coApplicant/bankCount/upload");
        // props.history.push("/bankDetails/coApplicant/bankCount");
        break;
      case "/bankDetails/business/indepth":
        props.history.push("/bankDetails/business/bankCount/upload");
        // props.history.push("/bankDetails/business/bankCount");
        break;
      default:
        return null;
    }
  };

  const updateEnableButton = (typeOfApplicantCount, typeOfApplicant) => {
    if (props.bankCounts !== undefined) {
      if (
        props.bankCounts.BankNameForMainAndCoAppAndBusiness[
          `Bank-${typeOfApplicantCount}-Details-${typeOfApplicant}-type`
        ] !== undefined &&
        props.bankCounts.BankNameForMainAndCoAppAndBusiness[
          `Bank-${typeOfApplicantCount}-Details-${typeOfApplicant}-type`
        ].value !== "" &&
        props.bankCounts.BankNameForMainAndCoAppAndBusiness[
          `Bank-${typeOfApplicantCount}-Details-${typeOfApplicant}-stmtType`
        ] !== undefined &&
        props.bankCounts.BankNameForMainAndCoAppAndBusiness[
          `Bank-${typeOfApplicantCount}-Details-${typeOfApplicant}-stmtType`
        ].value !== ""
      ) {
        setDisableButton(false);
        // if (
        //   props.bankCounts.BankNameForMainAndCoAppAndBusiness[
        //     `Bank-${typeOfApplicantCount}-Details-${typeOfApplicant}-type`
        //   ].value !== "" &&
        //   props.bankCounts.BankNameForMainAndCoAppAndBusiness[
        //     `Bank-${typeOfApplicantCount}-Details-${typeOfApplicant}-password`
        //   ].value !== ""
        // ) {
        //   setDisableButton(false);
        // } else {
        //   setDisableButton(true);
        // }
        // Bank-${currentBankCount}-Details-${typeOfApplicant}-stmtType
      }
    } else {
      setDisableButton(true);
    }
  };

  useEffect(() => {
    if (props.bankCounts !== undefined) {
      if (props.bankCounts.BankNameForMainAndCoAppAndBusiness !== undefined) {
        switch (props.location.pathname) {
          case "/bankDetails/mainApplicant/indepth":
            updateEnableButton(props.bank.mainCount, "Main Applicant");

            break;
          case "/bankDetails/coApplicant/indepth":
            updateEnableButton(props.bank.coCount, "Co-Applicant");
            break;
          case "/bankDetails/business/indepth":
            updateEnableButton(props.bank.businessCount, "Business");
            break;
          default:
            return null;
        }
      }
    } else {
      setDisableButton(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    props.bankCounts,
    props.location.pathname,
    props.bank.mainCount,
    props.bank.coCount,
    props.bank.businessCount,
  ]);

  // [props.bankCounts, props.bank, props.location.pathname]

  const gotoPreviousPage = () => {
    console.log(props.location.pathname);
    switch (props.location.pathname) {
      case "/bankDetails/mainApplicant/indepth":
        props.history.push("/bankDetails/bankName/mainApplicant/bankCount");
    

        break;
      case "/bankDetails/coApplicant/indepth":
        props.history.push("/bankDetails/bankName/coApplicant/bankCount");
     

        break;
      case "/bankDetails/business/indepth":
        props.history.push("/bankDetails/bankName/business/bankCount");
     

        break;
      default:
        return null;
    }
  };

  return (
    <div>
      <Header title={selectLanguage["header"]} phoneICon={true} />
      <div className="document_container isSliderTopTrue">
        <div className="status_slider_top">
          <SliderStatus step={5} value={25} />
        </div>
        <div className="">
        <div className='bankIndepthContainer'>
          <span className="second_Account_type">{selectLanguage["headerBankAccountType"]}</span>
          <form>
            <FormSection name="BankNameForMainAndCoAppAndBusiness">
              <Field
                name={`Bank-${currentBankCount}-Details-${typeOfApplicant}-type`}
                props={{
                  type: [
                    {
                      id: 1,
                      name: "Saving",
                    },
                    {
                      id: 2,
                      name: "Cash Credit",
                    },
                    {
                      id: 3,
                      name: "Current",
                    },
                    {
                      id: 4,
                      name: "Over Draft",
                    },
                  ],
                }}
                component={AccountTypeList}
              />
              <div style={{ marginTop: "10px" }}>
                <span className="second_Account_type">
                  {selectLanguage["bnkStatementPassword"]}
                </span>
                {/* <Field
                  name={`Bank-${currentBankCount}-Details-${typeOfApplicant}-password`}
                  props={{
                  type: [
                    {
                      id: 1,
                      name: "Yes",
                    },
                    {
                      id: 2,
                      name: "No",
                    },
                   
                  ],
                }}
                component={AccountTypeList}
              /> */}
                <Field
                  type="text"
                  component={TextBox}
                  name={`Bank-${currentBankCount}-Details-${typeOfApplicant}-password`}
                />
              </div>
              <span className="second_Account_type">{selectLanguage["selectBankStmtType"]}</span>
              <Field
                name={`Bank-${currentBankCount}-Details-${typeOfApplicant}-stmtType`}
                props={{
                  type: [
                    {
                      id: 1,
                      name: "E-Statement",
                    },
                    {
                      id: 2,
                      name: "Scanned",
                    },
                  ],
                }}
                component={AccountTypeList}
              />
            </FormSection>
          </form>
        </div>
        {/* <div
          style={{
            marginTop: "2%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: "330px",
            height:"50px",
          }}
        >
          <span className="second_Account_type">{selectLanguage["headerBankAccountType"]}</span>
         
        </div> */}
        </div>
      </div>
      <div className="hell">
        <IncomeVerificationFooter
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
    bankCounts: getFormValues("bankDetails")(state),
    loginReg: state.loginReg,
    bank: state.bank,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
  };
};

let BankIndepthDetailsWraper = connect(mapStateToProps, mapDispatchToProps)(BankIndepthDetails);

// redux form
const BankIndepth = reduxForm({
  form: "bankDetails",
  destroyOnUnmount: false,
})(BankIndepthDetailsWraper);
export default withRouter(BankIndepth);
