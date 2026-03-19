import React, { useState, useEffect } from "react";
import Header from "../../Helper/header/Header";
import { connect } from "react-redux";
import IncomeVerificationFooter from "../../IncomeVerification/IncomeVerificationFooter.jsx";
import SliderStatus from "../../Helper/statusBar/Slider";
import "./Tenure.css";

import { webLastAccessedScreen } from "../../../store/actions/loginRegister";
import { getFormValues, reduxForm, Field, FormSection } from "redux-form";
import { BusinessTypeHandler } from "../../Helper/form/antdRf/antdRF";
import { required } from "../../Helper/form/Validation/Validate";
import { LoanText } from '../../../assets/languageStrings/LoanApproval/loanApproval';
import { customeGet } from '../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant';
import { loanApprovalProcessVarUpdate } from "../../../store/actions/loanApprovalActionCreator.js";
const TenureList = (props) => {
  const [tenureList, setTenureList] = useState([]);
  const [disable, setDisable] = useState(true);
  const [listOfTenure, setList] = useState([]);

  const language = customeGet(props.loginReg, 'selectLanguage.valueInfo.currentLanguage', 'English');
  const { selectNewTenure, changeTenure,kinaraEmi } = LoanText[language]
  useEffect(() => {
    let path = props.loginReg.webLast_accessed_screen;
    if (path !== props.location.pathname) {
      props.webLastAccessedScreen(props.location.pathname);
    }
  
    if (
      props.loan &&
      props.loan.decodedValue &&
      props.loan.decodedValue.available_tenures
    ) {
      let list = (`${props.loan.decodedValue.available_tenures}`);
      // list = list.replace(/'/g, '"');
      let tenureData = typeof list === 'string' ? JSON.parse(list.replace(/([0-9.]+)(?=:)/g, '"$1"')) : list;
      console.log(tenureData,'tenure data....')
      let valueForTenure = [];
      let tenureDataList = {};
      for(let keyVal in tenureData){
        const strKey = Math.round(keyVal).toString();
        
        valueForTenure.push(`${strKey}, ${kinaraEmi}: ${tenureData[keyVal]}`);
        tenureDataList[strKey]= tenureData[keyVal]
      }
      setTenureList(tenureDataList);
      setList(valueForTenure);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props]);

  useEffect(() => {
    if (
      props.tenureChoosen &&
      props.tenureChoosen.tenureList &&
      props.tenureChoosen.tenureList.tenureChoosed
    ) {
      setDisable(false);
    } else if (props.tenureChoosen &&props.tenureChoosen.tenureList &&props.tenureChoosen.tenureList.tenureChoosed.value === "") {
      setDisable(true);
    }
  }, [props.tenureChoosen]);
  const populateFieldPopulator = (key, type, value) => {
    props.loanApprovalProcessVarUpdate({ processVarName: key, type: type, value: value });
  };
  const tenureOnChange = async (e) => {
    let Tenure = e.value;
    let splitTenure = parseInt(Tenure.split(",")[0]);
    const emiVal = tenureList[splitTenure];
   
    await populateFieldPopulator("revisedTenure", "String", splitTenure);
    await populateFieldPopulator("revisedEmi", "String", emiVal);


  };
  const nextPage = async () => {
    props.history.push("/tenureCard")
   
  };

  return (
    <div>
      <Header title={changeTenure} phoneICon={true} />
      <div className="document_container isSliderTopTrue">
        <div className="status_slider_top">
          <SliderStatus step={10} value={25} />
        </div>
        <div
          style={{
            marginTop: "2%",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <form>
            <FormSection name="tenureList">
              <Field
                name={"tenureChoosed"}
                component={BusinessTypeHandler}
                labelOne={language !== 'English' ? selectNewTenure : "Choose your"}
                labelTwo={language === 'English' && "New Loan Tenure"}
                validate={[required]}
                businessData={listOfTenure}
                typeOfData={"tenure"}
                onChange={(e) => {
                  tenureOnChange(e);
                }}
              />
            </FormSection>
          </form>
        </div>
      </div>
      <div className="hell">
        <IncomeVerificationFooter
          hideButton={false}
          disableButton={disable}
          gotoNextPage={nextPage}
          gotoPreviousPage={() => {
            props.history.push("/changeTenure");
          }}
          footerValue={10}
        />
      </div>
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    tenureChoosen: getFormValues("tenureList")(state),
    loan: state.loan,
    loginReg: state.loginReg,
  };
};
const mapDispatchToProps = (dispatch) => {
  return {
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
    loanApprovalProcessVarUpdate: (data) => dispatch(loanApprovalProcessVarUpdate(data)),
  };
};

let tenureListWrapper = connect(mapStateToProps, mapDispatchToProps)(TenureList);
const ListOfTenure = reduxForm({
  form: "tenureList",
  destroyOnUnmount: false,
})(tenureListWrapper);
export default ListOfTenure;
