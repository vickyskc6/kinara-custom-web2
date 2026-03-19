import React, { useState, useEffect } from "react";
import Header from "../../../Helper/header/Header";
import { connect } from "react-redux";
import { withRouter } from "react-router";
import { getFormValues, reduxForm, FormSection } from "redux-form";
import { BusinessTypeHandler } from "../../../Helper/form/antdRf/antdRF";
import { required } from "../../..//Helper/form/Validation/Validate";
import { Field } from "redux-form";
import { message } from "antd";
import {
  DecreaseBankDetailsCount,
  setInitialBankDetailsCount,
  setReachedStatus,
  setCoApplicantReachedStatus,
  setBusinessReachedStatus,
  updateBankDetailsCount,
  setMainCount,
  setCoCount,
  setBusiCount,
  BankNameAction,
} from "../../../../store/actions/BankDetailsActionCreator.js";
import { webLastAccessedScreen } from "../../../../store/actions/loginRegister";
import { IncomeText } from "../../../../assets/languageStrings/IncomeVerification/incomeText";
import { serviceApi } from "../../../../baseUrl/baseUrl";
import { bankNames } from "../../../../constant/Api";
import SliderStatus from "../../../Helper/statusBar/Slider";
import IncomeVerificationFooter from "../../IncomeVerificationFooter.jsx";
import "./bank.css";
import "../../index.css";
const BankNameDetails = (props) => {
  const [selectLanguage, setSelectLanguage] = useState({});
  const [currentBankCount, setCurrentBankCount] = useState("");
  const [typeOfApplicant, setTypeOfApplicant] = useState("");
  const [bankNameList, setBankNameList] = useState([]);
  const [overAllBankCount, setOverAllBankCount] = useState("");
  const [hideButton] = useState(false);
  const [disableButton, setDisableButton] = useState(true);

  useEffect(() => {
    if (props.loginReg !== undefined) {
      if (props.loginReg.selectLanguage.valueInfo) {
        if (props.loginReg.selectLanguage.valueInfo.currentLanguage) {
          setSelectLanguage(
            IncomeText[props.loginReg.selectLanguage.valueInfo.currentLanguage]["BankNameDetails"]
          );
        }
      }
    }
  }, [props.loginReg]);

  useEffect(() => {
    if (bankNameList.length === 0) {
      if(props.bank.bankName &&props.bank.bankName.length ){
        let nameOfBank = [];
        props.bank.bankName.forEach((bank) => {

          if (bank.bankName && nameOfBank.indexOf(bank.bankName) === -1) nameOfBank.push(`${bank.bankName}`);
          if (bank && nameOfBank.indexOf(bank) === -1) nameOfBank.push(`${bank}`);
        });
        setBankNameList(nameOfBank)
      } else getBankName();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bankNameList.length]);

  //to check bank name is selected and enable button
  const enableButton = (typeOfApplicantCount, applicant) => {
    if (props.bankCounts !== undefined) {
      if (
        props.bankCounts.BankNameForMainAndCoAppAndBusiness[
        `Bank-${typeOfApplicantCount}-Details-${applicant}-bankName`
        ] !== undefined
      ) {
        if (
          props.bankCounts.BankNameForMainAndCoAppAndBusiness[
            `Bank-${typeOfApplicantCount}-Details-${applicant}-bankName`
          ].value !== ""
        ) {
          setDisableButton(false);
        } else {
          setDisableButton(true);
        }
      }
    } else {
      setDisableButton(true);
    }
  };
  useEffect(() => {
    if (props.bankCounts !== undefined) {
      if (props.bankCounts.BankNameForMainAndCoAppAndBusiness !== undefined) {
        switch (props.location.pathname) {
          case "/bankDetails/bankName/mainApplicant/bankCount":
            enableButton(props.bank.mainCount, "Main Applicant");
            break;
          case "/bankDetails/bankName/coApplicant/bankCount":
            enableButton(props.bank.coCount, "Co-Applicant");
            break;
          case "/bankDetails/bankName/business/bankCount":
            enableButton(props.bank.businessCount, "Business");
            break;
          default:
            return null;
        }
      }
    }
  });
  const getBankName = async () => {
    try {
      let response = await serviceApi({
        url: bankNames,
        method: "get",
      });
      if (response.data) {
        let nameOfBank = [];
        response.data.data.forEach((bank) => {
          if (nameOfBank.indexOf(bank.bankName) === -1) nameOfBank.push(`${bank.bankName}`);
        });

        setBankNameList(nameOfBank);
        await props.BankNameAction(response.data.data);
      }
    } catch (error) {
      if (error.message === "Network Error") {
        message.error("Please check your internet connection");
      }
    }
  };

  const gotoNextPage = () => {
    switch (props.location.pathname) {
      case "/bankDetails/bankName/mainApplicant/bankCount":
        props.history.push({ pathname: "/bankDetails/mainApplicant/indepth" });
        break;
      case "/bankDetails/bankName/coApplicant/bankCount":
        props.history.push("/bankDetails/coApplicant/indepth");
        break;
      case "/bankDetails/bankName/business/bankCount":
        props.history.push("/bankDetails/business/indepth");
        break;
      default:
        return null;
    }
  };
  const gotoPreviousPage = () => {
    switch (props.location.pathname) {
      case "/bankDetails/bankName/mainApplicant/bankCount":
        if (overAllBankCount) {
          if (currentBankCount) {
            if (currentBankCount <= overAllBankCount) {
              if (currentBankCount === 1) {
                props.history.push("/bankDetails/mainApplicant");
              } else {
                props.setMainCount(props.bank.mainCount - 1);
                props.history.push("/bankDetails/mainApplicant/bankCount/upload/conclude");
              }
            }
          }
        }

        break;
      case "/bankDetails/bankName/coApplicant/bankCount":
        if (overAllBankCount) {
          if (currentBankCount) {
            if (currentBankCount <= overAllBankCount) {
              if (currentBankCount === 1) {
                props.history.push("/bankDetails/coApplicant");
              } else {
                props.setCoCount(props.bank.coCount - 1);
                props.history.push("/bankDetails/coApplicant/bankCount/upload/conclude");
              }
            }
          }
        }

        break;
      case "/bankDetails/bankName/business/bankCount":
        if (overAllBankCount) {
          if (currentBankCount) {
            if (currentBankCount <= overAllBankCount) {
              if (currentBankCount === 1) {
                props.history.push("/bankDetails/business");
              } else {
                props.setBusiCount(props.bank.businessCount - 1);
                props.history.push("/bankDetails/business/bankCount/upload/conclude");
              }
            }
          }
        }

        break;
      default:
        return null;
    }
  };
  useEffect(() => {
    switch (props.location.pathname) {
      case "/bankDetails/bankName/mainApplicant/bankCount":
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
      case "/bankDetails/bankName/coApplicant/bankCount":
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
      case "/bankDetails/bankName/business/bankCount":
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



  return (
    <div>
      <Header title={selectLanguage["header"]} phoneICon={true} />
      <div className="document_container isSliderTopTrue">
        <div className="status_slider_top">
          <SliderStatus step={5} value={25} />
        </div>
        <div
          style={{
            marginTop: "2%",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <form>
            <div className='md-height sm-mobileView'>
              <FormSection name="BankNameForMainAndCoAppAndBusiness" >
                <Field
                  name={`Bank-${currentBankCount}-Details-${typeOfApplicant}-bankName`}
                  component={BusinessTypeHandler}
                  // labelOne={"Select your Bank Name"}
                  labelTwo={selectLanguage["selectBankName"]}
                  validate={[required]}
                  businessData={bankNameList ? bankNameList : []}
                  typeOfData={"bankNameType"}
                />
              </FormSection>
            </div>
          </form>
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
    DecreaseBankDetailsCount: (data) => dispatch(DecreaseBankDetailsCount(data)),
    setInitialBankDetailsCount: (data) => dispatch(setInitialBankDetailsCount(data)),
    setReachedStatus: (data) => dispatch(setReachedStatus(data)),
    setCoApplicantReachedStatus: (data) => dispatch(setCoApplicantReachedStatus(data)),
    setBusinessReachedStatus: (data) => dispatch(setBusinessReachedStatus(data)),
    updateBankDetailsCount: (data) => dispatch(updateBankDetailsCount(data)),
    setMainCount: (data) => dispatch(setMainCount(data)),
    setCoCount: (data) => dispatch(setCoCount(data)),
    setBusiCount: (data) => dispatch(setBusiCount(data)),
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
    BankNameAction: (data) => dispatch(BankNameAction(data)),
  };
};

let BankNameDetailsWraper = connect(mapStateToProps, mapDispatchToProps)(BankNameDetails);

// redux form
const BankName = reduxForm({
  form: "bankDetails",
  destroyOnUnmount: false,
})(BankNameDetailsWraper);
export default withRouter(BankName);
