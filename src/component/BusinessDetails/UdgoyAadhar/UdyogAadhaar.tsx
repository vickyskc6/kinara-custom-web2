/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState } from "react";
import { Field, getFormSyncErrors, getFormValues } from "redux-form";
import Uploader from "../../Helper/Uploader/Uploader";
import { required, udyogRegistration } from "../../Helper/form/Validation/Validate";
import { useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import { TextBox } from "../../Helper/form/antdRf/antdRF";
import { useSelector } from "react-redux";
import { useBusinessDetailsLabels } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import Button from "antd/lib/button/button";
import { message } from "antd";
// import { sectionpopulatore } from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";


interface Props {
  formValues?: any;
  formValid?: any;
  buttonControls?: any;
  parent: any
  callBack?: any,
  btnText?: any
}

const UdyogAadhaar = ({ formValues, formValid, buttonControls, parent, callBack, btnText }: Props) => {
  //set current path in redux store
  const [maxLinkCnt,setmaxLinkCnt ]=useState(0)
  const location = useLocation(),
    currenPath = location.pathname,
    businessDetailsFormValues: any = useSelector((state: any) => getFormValues("BusinessDetails")(state)),
    formSyncErr: any = useSelector((state: any) => getFormSyncErrors("BusinessDetails")(state));
  useWebLastAccessScreen(currenPath);
  const documentType = currenPath === '/businessDetails/udyogAadhar' ? 'Udyam_RegNo_' : 'UdyamAcknowledgment';
  const imageVariName = `Applicant_${documentType}Img`;

  let variables = ['Applicant_UdhyamRegNo', 'Applicant_UdyamAcknowledgmentNo'];
  if (documentType === 'Udyam_RegNo_') variables.splice(1, 1)
  else variables.splice(0, 1)

  const [img, number] = [
    customeGet(businessDetailsFormValues, `businessDetails.${imageVariName}.valueInfo.imageUrl`, null),
    customeGet(businessDetailsFormValues, `businessDetails.${variables[0]}.value`, null),
  ];
  const makeAllFieldValid = [imageVariName, variables[0]].some(v => formSyncErr.businessDetails && formSyncErr.businessDetails.hasOwnProperty(v));
  useCustomeButtonControls(true, 57, img && number && !makeAllFieldValid);

  let { udyogAckNum, udyogAckDoc, udyamRegNum, udyamRegDoc } = useBusinessDetailsLabels();
  const center = {
    display: 'flex',
    justifyContent: "center",
    alignItem: 'center'
  }
  return (
    <div className="md-height sm-mobileView" id={'udyamcontainer'}>
      <Field
        name={imageVariName}
        labelOne={documentType === 'Udyam_RegNo_' ? udyogAckDoc : udyamRegDoc}
        labelTwo={documentType === 'Udyam_RegNo_' ? '' : ""}
        component={Uploader}
        type={"withoutParser"}
        hideIcon={true}
        validate={[required]}
        size={"md-box"}
        firstPage={true}
        docName={imageVariName}
        regType={"udyodAadhar"}
      />
      <div className={'udyogAadharOr'}></div>
      {documentType !== 'Udyam_RegNo_' ? <Field
        name={variables[0]}
        placeholder="Type here"
        type={"text"}
        component={TextBox}
        validate={[required, udyogRegistration]}
        labelOne={udyogAckNum}
        labelTwo={''}
        minLength={16}
        maxLength={20}
      /> : <Field
        name={variables[0]}
        placeholder="Type here"
        type={"text"}
        component={TextBox}
        labelOne={udyamRegNum}
        labelTwo={''}
        validate={[required, udyogRegistration]}
        minLength={16}
        maxLength={19}
      />}
      {currenPath === '/businessDetails/udyogAadharNumber' &&
        <div style={center}>
          <Button onClick={() => {
            if (maxLinkCnt < 5) {setmaxLinkCnt(prev=> prev+1); callBack();  }
            else message.info('Maximum count exceed')
          }
          } shape={"round"} type="primary" size={'large'}  >
            {btnText}</Button></div>}
      {/* {documentType !== 'Udyog_AadhaarNo' && (!isValidPage||(!udyogAadharImage && !udyogRegistrationNum)) &&
        <div style={{ textAlign: 'center' }}>
          <Button onClick={() => history.push(`/businessDetails/udyogAadharNumber`)} shape={"round"} type="primary" size={'large'}  >
            {doNotHave}</Button>
        </div>} */}
    </div>
  );
};

export default UdyogAadhaar;