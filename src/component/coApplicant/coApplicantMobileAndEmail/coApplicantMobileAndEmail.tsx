import React, { useContext, useEffect, useState } from "react";
import { MobileNumber, TextBox } from "../../Helper/form/antdRf/antdRF";
import { Field, getFormSyncErrors } from "redux-form";
import '../../../App.less';
import '../../Login-Reg/MobilNumber/Mobile.css'
import {
  email,
  required,
  validateMobile,
} from "../../Helper/form/Validation/Validate";
import { connect, useSelector } from "react-redux";
import { getFormValues } from "redux-form";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import {
  // useEligibilityCheckSectionString,
  useLoginRegPage,
} from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { message } from "antd";
import { duplicateValuesCheck } from "../../../store/actions/mainApplicantActionCreator";
import { languageStringSet } from "../putRequestForCoApplicant/putRequestForCoApplicant";
import CoAppContext from "../../../Context/CoAppContext";
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";

interface Props {
  duplicateValActionCreator: any; docListType?: any;
}

const CoApplicantMobileAndEmail = ({ docListType }: Props) => {
  const coAppState: any = useSelector((state: any) => getFormValues("coApplicant")(state));
  const context = useContext(CoAppContext)
  const { coAppCnt, currentCoAppCount, pageHeading } = context;

  //get sync error 

  const getSyncErrors: any = useSelector((state: any) => getFormSyncErrors('coApplicant')(state))


  let isValidEmail = (!getSyncErrors.hasOwnProperty('coApplicant') || (getSyncErrors.coApplicant && !getSyncErrors.coApplicant[`${currentCoAppCount}_emailAddress`]))


  let isExistingValues = useSelector((state: any) => state.mainApplicant);
  // let isValidArr = isExistingValues?.duplicateVal ? Object.values(isExistingValues.duplicateVal) : [];



  //button handler 
  const [isValidBtn, setisValidBtn] = useState(false);
  const [mobileNumberUpdate, setmobileNumberUpdate] = useState<any>('');
  console.info(mobileNumberUpdate)
  useEffect(() => { setmobileNumberUpdate(true) }, [currentCoAppCount]);

  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath, currentCoAppCount);


  let {
    coAppMobile: { coApp, partner, pvtLdt },
    coAppEmail: { coAppEmail, pvtltdEmail, partnerEmail }
  } = useLoginRegPage();

  let mobileNumber: any = languageStringSet(pageHeading, coApp, partner, pvtLdt, coAppCnt);
  let emailLabel: any = languageStringSet(pageHeading, coAppEmail, partnerEmail, pvtltdEmail, coAppCnt);
  const coAppReduxStateVal = coAppState && coAppState.coApplicant;
  const mobileNumVal = customeGet(coAppReduxStateVal,`${currentCoAppCount}_mobileNumber.value`,null);
  const emailVal = customeGet(coAppReduxStateVal,`${currentCoAppCount}_emailAddress.value`,null)
  let isValidPage = coAppReduxStateVal && mobileNumVal&& isValidEmail && !validateMobile(mobileNumVal) ? true : false;
  let coApplicantEmail: any;
  if (coAppState && isValidPage && emailVal) {
    coApplicantEmail = emailVal.trim();
  }
  useEffect(() => {
    const duplicationList = isExistingValues?.duplicateVal;
    const duplicateValObj = { ...duplicationList }
    if (isValidPage) {
      let mobileNumb: any;
      mobileNumb = mobileNumVal;
      if (duplicateValObj.hasOwnProperty(`${currentCoAppCount}_mobileNumber`)) delete duplicateValObj[`${currentCoAppCount}_mobileNumber`];
      const getExistMbl = Object.values(duplicateValObj)
      if (getExistMbl.includes(parseInt(mobileNumb)) || getExistMbl.includes(mobileNumb.toString()) ) { setisValidBtn(false); message.warn('mobile number already exists '); return; }
      else setisValidBtn(true)
      if (coApplicantEmail && (duplicateValObj.hasOwnProperty(`${currentCoAppCount}_emailAddress`))) delete duplicateValObj[`${currentCoAppCount}_emailAddress`]
      if (coApplicantEmail && Object.values(duplicateValObj).includes(coApplicantEmail)) { setisValidBtn(false); message.warn('Email address already exists'); return; }
      else setisValidBtn(true)
    }
  }, [isValidPage, coApplicantEmail, coAppReduxStateVal, currentCoAppCount, isExistingValues,mobileNumVal])
  useCustomeButtonControls(true, 48, isValidBtn && isValidPage);


  let isValidMblField = docListType && docListType.mobileNumber ? true : false,
    isValidEmailField = docListType && docListType.coApplicantEmail ? true : false;
  return (
    <div className="md-height sm-mobileView" style={{ marginLeft: '5%' }}>
      <div className={isValidMblField ? 'disPlayNone' : ""}>
        <Field
          name={`${currentCoAppCount}_mobileNumber`}
          component={MobileNumber}
          labelOne={mobileNumber.labelOne&&mobileNumber.labelOne.includes('Type') ? mobileNumber.labelOne : mobileNumber.labelTwo ? mobileNumber.labelTwo : mobileNumber.labelOne}
          labelTwo={mobileNumber.labelOne&&mobileNumber.labelOne.includes('Type') ? mobileNumber.labelTwo : ''}
          validate={[required, validateMobile]}
        />
      </div>
      <div style={{ marginTop: "25px" }} className={isValidEmailField ? 'disPalyNone' : ''}>
        <Field
          name={`${currentCoAppCount}_emailAddress`}
          component={TextBox}
          labelOne={emailLabel.labelOne ? emailLabel.labelOne : ''}
          labelTwo={emailLabel.labelTwo ? emailLabel.labelTwo : ''}
          type="text"
          isEmail={true}
          validate={[email]}
          placeholder={'Type here'}
          minLength={6}
        />
      </div>
    </div>
  );
};

const mapDisPatchToProps = (dispatch: any) => {
  return {
    duplicateValActionCreator: (val: any, varName: string) => dispatch(duplicateValuesCheck(val, varName))
  }
}

export default connect(null, mapDisPatchToProps)(CoApplicantMobileAndEmail);
