import { Tooltip, message } from "antd";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { Field, getFormValues } from "redux-form";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import { useExistingCustomer } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { combinedLabel, MobileNumber, TextBox } from "../../Helper/form/antdRf/antdRF";
import { email, required, validateMobile } from "../../Helper/form/Validation/Validate";
import Pensil from "../../Helper/successTickMark/pensil";
import "./coAppEmailPhoneEdit.css";
import '../../Helper/form/antdRf/antdRf.less'

interface Props {
  docListType?: any;
  currentCoAppCount: any;
}

const CoAppEmailMobileEditable = ({ docListType, currentCoAppCount }: Props) => {
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath, currentCoAppCount);
  const coAppState: any = useSelector((state: any) => getFormValues("coApplicant")(state));
  let isExistingValues = useSelector((state: any) => state.mainApplicant);

  const { currentCoAppDetail: { belowCurrCoApp, coAppMobileNum, coAppEmail, ifAboveDetails, tabToEdit } } = useExistingCustomer();


  const duplicationList = isExistingValues?.duplicateVal;
  const duplicateValObj = { ...duplicationList }
  const mobileNumVal = coAppState &&
    coAppState.coApplicant &&
    coAppState.coApplicant[`${currentCoAppCount}_mobileNumber`] &&
    coAppState.coApplicant[`${currentCoAppCount}_mobileNumber`]["value"]
  let isValidPage =
    mobileNumVal &&
      !validateMobile(coAppState.coApplicant[`${currentCoAppCount}_mobileNumber`]["value"])
      ? true
      : false;
  if (isValidPage) {
    let mobileNumb: any = mobileNumVal;
    if (duplicateValObj.hasOwnProperty(`${currentCoAppCount}_mobileNumber`)) delete duplicateValObj[`${currentCoAppCount}_mobileNumber`];
    const getExistMbl = Object.values(duplicateValObj)
    if (mobileNumb?.toString()?.length === 10&& (getExistMbl.includes(parseInt(mobileNumb)) || getExistMbl.includes(mobileNumb.toString()))) { isValidPage = false; message.warn('mobile number already exists ');}
  }

  useCustomeButtonControls(true, 52, isValidPage);
  const [currentEditableFieldMobile, setcurrentEditableFieldMobile] = useState(true);
  const [currentEditableFieldEmail, setcurrentEditableFieldEmail] = useState(true);

  let emialValue = docListType.coApplicantEmail,
    mobileNumber = docListType.mobileNumber;
  function EditableHandler(val: any) {
    if (val === "mobile") {
      setcurrentEditableFieldMobile(!currentEditableFieldMobile);
    } else if (val === "email") {
      setcurrentEditableFieldEmail(!currentEditableFieldEmail);
    }
  }
  let sameMobileNum =
    isValidPage && coAppState.coApplicant[`${currentCoAppCount}_mobileNumber`]["value"];
  let isEnglish = belowCurrCoApp.includes('Below') ? true : false
  return (
    <div >
      {combinedLabel(isEnglish ? '' : belowCurrCoApp, isEnglish ? belowCurrCoApp : "")}
      <div className="docListContainer">
        {mobileNumber && (
          <div className={`docList`}>
            <div className="editable DocList_content">
              <div>
                <p className={"verifyBusiness_title"}>{coAppMobileNum}</p>
                <p className={!currentEditableFieldMobile ? "disPlayNone" : ""} style={{ fontSize: '23px' }}>
                  +91 {mobileNumber === sameMobileNum ? sameMobileNum : sameMobileNum}
                </p>
                <div className={currentEditableFieldMobile ? "disPlayNone" : "mobileWraper"}>
                  <Field
                    name={`${currentCoAppCount}_mobileNumber`}
                    component={MobileNumber}
                    validate={[required, validateMobile]}
                  />
                </div>
              </div>
              <Tooltip title={tabToEdit} placement={'topRight'} defaultVisible={true} visible={currentEditableFieldMobile ? true : false}>
                <p onClick={() => EditableHandler("mobile")}>{<Pensil />}</p>
              </Tooltip>
            </div>{" "}
            <div className="businessType_double_circle">
              <span>
                <span></span>
              </span>
            </div>
          </div>
        )}
        {emialValue && (
          <div className={`docList`}>
            <div className="editable DocList_content">
              <div>
                <p className={"verifyBusiness_title"}>{coAppEmail}</p>
                <p className={!currentEditableFieldEmail ? "disPlayNone" : "editEmail"} >{emialValue}</p>
                <div className={currentEditableFieldEmail ? "disPlayNone " : "emailWraper"}>
                  <Field
                    name={`${currentCoAppCount}_emailAddress`}
                    type="text"
                    isEmail={true}
                    component={TextBox}
                    validate={[email]}
                    lebelOne={""}
                    labelTwo={""}
                    minLength={6}
                  />
                </div>
              </div>
              <p onClick={() => EditableHandler("email")}>{<Pensil />}</p>
            </div>{" "}
            <div className="businessType_double_circle">
              <span>
                <span></span>
              </span>
            </div>
          </div>
        )}
      </div>
      <p className='document_label'>{ifAboveDetails} </p>
    </div>
  );
};

export default CoAppEmailMobileEditable;
