/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import "./addressProofDocs.css";
import { Field, getFormValues, isValid } from "redux-form";
import Uploader from "../../Helper/Uploader/Uploader";
import { connect, useSelector } from "react-redux";
import { addressProofDocs } from "../../../mapingValue/mapingValue";
import SuccessTIckMark from "../../Helper/successTickMark/SuccessTIckMark";
import { required } from "../../Helper/form/Validation/Validate";
// import { containerStatus } from "../../../store/actions/EligibilityCheck";
import { useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import {
  /* otherProofDocsDuplicateCheck */ useCustomeButtonControls,
} from "../../../customeHooks/buttonControls/buttonControls";
import { useAdressCardString, useBusinessDetailsLabels, useMainApplicantMapingValues } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { addressProofHandlerLabel, customeGet } from "../PutRequestForMainApplicant/PutRequestForMainApplicant";
import { Checkbox } from "antd";

interface Props {
  formValues: any;
  formValid: any;
  buttonControls: any;
}

const AddressProofDocument = ({ formValues, formValid }: Props) => {
  const [addressProofDocState, setaddressProofDoc] = useState<| { name: string; proofType: string; labelOne?: string; labelTwo?: string; bottomLabel?: string; } | any>();
  // let addressProofDocState:any;

  //dynamic values
  let {
    bankStatementBottomLabel,
    UploadYour,
    rendalAgreementBottomLabel,
    voterIdUpload,
    dlUpload,
    passportUpload, passportImg,
    bankUpload, rendalAgreUpload, voterIdImg
  } = useMainApplicantMapingValues();
  const { missingDocumentValues: { dlToolTipAdd } } = useAdressCardString()
  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);
  const ovdFlow = currenPath.includes('/ovdaddressProofDocuments') ? true : false;

  useEffect(() => {
    const docType = ovdFlow ? 'Applicant_otherIdProof' : 'Applicant_AddrDocsProof';

    let documentProof = formValues.mainApplicant[docType].value;
    addressProofDocs.map((value: any) => {
      if (value["proofVal"] === documentProof) return setaddressProofDoc(value);
      return false;
    });
  }, [formValid]);

  let isExistingValues = useSelector((state: any) => state.mainApplicant);
  let exitingValues = isExistingValues.duplicateVal;
  let exitingDocsValue = Object.values(exitingValues);


  //utility bill language
  const {
    telephoneBillBottom,
    phoneBill,
    waterBillBottom,
    waterBill,
    gasBillBottom,
    gasBill,
    electricBillBottom,
    electricBill } = useBusinessDetailsLabels()

  //button comtrols
  // const [buttonEnabled, setbuttonEnabled] = useState(false);

  // button controls
  let isValid =
    (addressProofDocState && customeGet(formValues, `mainApplicant.${addressProofDocState["name"]}.value`, null))
    || (addressProofDocState && customeGet(formValues, `mainApplicant.${addressProofDocState["name"]}.valueInfo.imageUrl`, null));

  let secondLabel: any,
    bottomLabelAddressProofDoc: any = {};
  let labelTwo = addressProofDocState?.labelTwo;

  if (labelTwo === "Latest Bank Statement") {
    secondLabel = UploadYour === 'Upload your' ? "Latest Bank Statement" : bankUpload;
    bottomLabelAddressProofDoc.BottomLabel = bankStatementBottomLabel;
  } else if (labelTwo === "Valid Latest Property Tax Receipt") {
    secondLabel = UploadYour === 'Upload your' ? "Valid Rental Agreement" : rendalAgreUpload;
    bottomLabelAddressProofDoc.BottomLabel = rendalAgreementBottomLabel;
  } else if (labelTwo === "Valid Voter ID") {
    secondLabel = UploadYour === 'Upload your' ? "Valid Voter ID" : voterIdUpload;
    bottomLabelAddressProofDoc.BottomLabel = "";
  } else if (labelTwo === "Valid Passport") {
    secondLabel = UploadYour === 'Upload your' ? "Valid Passport" : passportUpload;
  } else if (labelTwo === "Valid Driver’s Licence") secondLabel = UploadYour === 'Upload your' ? "Valid Driver’s Licence" : dlUpload;
  else if (labelTwo === "Valid Telephone bill") {
    secondLabel = phoneBill;
    UploadYour = '';
    bottomLabelAddressProofDoc.BottomLabel = telephoneBillBottom;
  } else if (labelTwo === "Valid Gas bill") {
    secondLabel = gasBill;
    UploadYour = '';
    bottomLabelAddressProofDoc.BottomLabel = gasBillBottom;

  } else if (labelTwo === "Valid Water bill") {
    secondLabel = waterBill;
    UploadYour = '';
    bottomLabelAddressProofDoc.BottomLabel = waterBillBottom;

  } else if (labelTwo === "Valid Electricity bill") {

    secondLabel = electricBill;
    UploadYour = '';
    bottomLabelAddressProofDoc.BottomLabel = electricBillBottom;
  }
  const isPassport = addressProofDocState?.labelTwo === "Valid Passport" ? passportImg : voterIdImg;
  let parserType = addressProofDocState?.parsertype ? addressProofDocState.parsertype : addressProofDocState?.name

  const [Iaccept, setIaccept] = useState(false);
  const updateApplicantAddToCoApp = (e: any) => { setIaccept(e.target.checked); }
  const findOvdFlow = labelTwo && (labelTwo.includes('bill') || labelTwo.includes('Statement') || labelTwo.includes('Agreement'))
  if (findOvdFlow) isValid = Iaccept && isValid;
  useEffect(() => { if (findOvdFlow) isValid = Iaccept && isValid }, [isValid, Iaccept])
  useCustomeButtonControls(true, 35, isValid);
  console.log(addressProofDocState)
  const docType = addressProofDocState && formValues.mainApplicant[addressProofDocState["name"]] && formValues.mainApplicant[addressProofDocState["name"]]['valueInfo'] && formValues.mainApplicant[addressProofDocState["name"]]['valueInfo']['type']
  return (
    <div className="md-height sm-mobileView">
      <Field
        name={addressProofDocState?.name}
        labelOne={UploadYour === 'Upload your' ? UploadYour : secondLabel}
        labelTwo={UploadYour === 'Upload your' ? secondLabel : ''}
        component={Uploader}
        type={parserType}
        hideIcon={false}
        validate={[required]}
        size={"lg-box"}
        specificType={`${addressProofDocState?.name}_mainApplicant`}
        firstPage={true}
        existingDocsValues={exitingDocsValue}
      />

      <div className="uploader_labelIconWraper">
        <p className={formValid ? "showIcon_addressDocs" : "HideIcon_addressDocs"}>
          {formValid && <SuccessTIckMark />}
        </p>
        <p className={formValid ? "HideIcon_addressDocs" : "showIcon_addressDocs"}>
          {bottomLabelAddressProofDoc ? bottomLabelAddressProofDoc.BottomLabel : ""}
        </p>
      </div>

      {addressProofDocState?.name === 'dlsecondIdVar' && (
        <span style={{ width: '48vh', display: 'block', fontSize: '15px', margin: 'auto' }}>
          {dlToolTipAdd}
        </span>
      )}

      {addressProofDocState?.name !== 'dlsecondIdVar' && (
        <span className="aadhar_sideMsg">
          {addressProofDocState && formValid && !bottomLabelAddressProofDoc.BottomLabel ?
            addressProofHandlerLabel(addressProofDocState.proofType, docType, true, isPassport) :
            addressProofDocState && !formValid && !bottomLabelAddressProofDoc.BottomLabel ?
              addressProofHandlerLabel(addressProofDocState.proofType, '', true, isPassport) : ""}
        </span>
      )}

      {findOvdFlow && (
        <div style={{ maxWidth: '350px', marginTop: '2%' }}>
          <Checkbox checked={Iaccept} disabled={Iaccept} onChange={updateApplicantAddToCoApp} className={'typeAddrcheckBox'}>
            I hereby confirm updated Officially Valid Document (OVD) with current address will be submitted within 90 days
          </Checkbox>
        </div>
      )}

    </div>
  );
};
const mapStateToProps = (state: any) => {
  return {
    formValues: getFormValues("mainApplicant")(state),
    formValid: isValid("mainApplicant")(state),
  };
};
export default connect(mapStateToProps, null)(AddressProofDocument);
