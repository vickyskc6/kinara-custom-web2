import { Checkbox } from "antd";
import React, { useContext, useState } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { Field, getFormValues } from "redux-form";
import CoAppContext from "../../../Context/CoAppContext";
import {
  // otherProofDocsDuplicateCheck,
  useCustomeButtonControls,
} from "../../../customeHooks/buttonControls/buttonControls";
import { useAdressCardString, useBusinessDetailsLabels, useCoApplicantLabels, useMainApplicantMapingValues } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { required } from "../../Helper/form/Validation/Validate";
import SuccessTIckMark from "../../Helper/successTickMark/SuccessTIckMark";
// import SuccessTIckMark from '../../Helper/successTickMark/SuccessTIckMark'
import Uploader from "../../Helper/Uploader/Uploader";
import { addressProofHandlerLabel, customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import { idProofFirstPageNames, languageStringSet } from "../putRequestForCoApplicant/putRequestForCoApplicant";
import "./coApplicatnAddressDocs.css";

interface Props {
  imageCapture?: boolean;
  baseProcessVarName?: any;
}

const CoApplicantAddressProofDocs = ({
  imageCapture = false, baseProcessVarName = ''
}: Props) => {
  //set current path in redux store

  const context = useContext(CoAppContext)
  const { coAppCnt, currentCoAppCount, pageHeading } = context;

  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath, currentCoAppCount);
  const getCoApplicantFormVal: any = useSelector((state: any) => getFormValues("coApplicant")(state));
  const coAppReduxVal = useSelector((state: any) => state.coApplicant),
    coApplicantProcessVariables = coAppReduxVal.coAppProcessVarList

  let { coAppaddressProof: { passport, voterID, dl, bankStatement, rendalAggrement } } = useCoApplicantLabels()
  let { bankStatementBottomLabel, rendalAgreementBottomLabel } = useMainApplicantMapingValues()

  let dynamicProcessVarNames =
    getCoApplicantFormVal["coApplicant"][`${currentCoAppCount}_AddrDocsProof`] &&
    getCoApplicantFormVal["coApplicant"][`${currentCoAppCount}_AddrDocsProof`]["value"];

  let { coApp: coAppPass, pvtltd: pvtPass, partnership: partnerPass } = passport;
  let { coApp: coAppVoter, pvtltd: pvtVoter, partnership: partnerVoter } = voterID;
  let { coApp: coAppDl, pvtltd: pvtDl, partnership: partnerDl } = dl;
  let { coApp: coAppBank, pvtltd: pvtBank, partnership: partnerBank } = bankStatement;
  let { coApp: coAppRendal, pvtltd: pvtRendal, partnership: partnerRendal } = rendalAggrement;


  const isAddress = currenPath.includes('coApplicantResiAddressProofDocs')
  let dynamicNameType = idProofFirstPageNames(dynamicProcessVarNames, currentCoAppCount, isAddress ? 'addr' : 'id');
  const { passportImg, voterIdImg } = useMainApplicantMapingValues()

  const { missingDocumentValues: { dlToolTipAdd } } = useAdressCardString()
  let idProofVal = coApplicantProcessVariables[baseProcessVarName] && coApplicantProcessVariables[baseProcessVarName][`${baseProcessVarName}_otherIdProof`]['value']
  if (idProofVal) dynamicNameType.type = idProofVal === 'voterId' ? 'voterIdsecondIdVar' : ''

  let labels: any, addrImage = false;
  let bottomLabel: string = '';


  //utility bill language
  const {
    telephoneBillBottom,
    phoneBill,
    waterBillBottom,
    waterBill,
    gasBillBottom,
    gasBill,
    electricBillBottom,
    electricBill } = useBusinessDetailsLabels();
  const dynamicNameVal = dynamicNameType?.type.toLowerCase().replace(/\s/g,'') ;
  switch (dynamicNameVal) {
    case 'dlsecondidvar':
      labels = languageStringSet(pageHeading, coAppDl, partnerDl, pvtDl, coAppCnt)
      break;
    case 'voteridsecondidvar':

      labels = languageStringSet(pageHeading, coAppVoter, partnerVoter, pvtVoter, coAppCnt)
      break;
    case 'passportsecondidvar':

      labels = languageStringSet(pageHeading, coAppPass, partnerPass, pvtPass, coAppCnt)
      break;
    case 'bankstatement':
      bottomLabel = bankStatementBottomLabel
      labels = languageStringSet(pageHeading, coAppBank, partnerBank, pvtBank, coAppCnt);
      addrImage = true
      break;
    case 'propertytaxreceipt':
      bottomLabel = rendalAgreementBottomLabel
      labels = languageStringSet(pageHeading, coAppRendal, partnerRendal, pvtRendal, coAppCnt)
      addrImage = true
      break;
    case "waterbill":
      bottomLabel = waterBillBottom;
      labels = { labelOne: '', labelTwo: waterBill };
      addrImage = true
      break;
    case 'telephonebill':
      bottomLabel = telephoneBillBottom;
      labels = { labelOne: '', labelTwo: phoneBill };
      addrImage = true;
      break;
    case "electricbill":
      bottomLabel = electricBillBottom;
      labels = { labelOne: '', labelTwo: electricBill };
      addrImage = true
      break;
    case "gasbill":
      addrImage = true;
      labels = { labelOne: '', labelTwo: gasBill };
      bottomLabel = gasBillBottom
      break;
    default:
      labels = languageStringSet(pageHeading, coAppRendal, partnerRendal, pvtRendal, coAppCnt)
      break;
  }
  let isValidPage = customeGet(getCoApplicantFormVal, `coApplicant.${dynamicNameType.processName}.value`, null) || customeGet(getCoApplicantFormVal, `coApplicant.${dynamicNameType.processName}.valueInfo.imageUrl`, null) ? true : false;

  let isExistingValues = useSelector((state: any) => state.mainApplicant);
  let exitingValues = isExistingValues.duplicateVal;
  let existingDocsValues = Object.values(exitingValues);
  if (imageCapture) {
    let coApp = getCoApplicantFormVal["coApplicant"];
    dynamicNameType.processName = 'existingIdProofImg';
    bottomLabel = '';
    if (coApp && coApp['existingIdProofImg'] && coApp['existingIdProofImg'].value) isValidPage = true;
    else isValidPage = false;
  }

  const isPassport = dynamicNameType.type === 'passportsecondIdVar' ? passportImg : voterIdImg;

  const [Iaccept, setIaccept] = useState(false);
  const updateApplicantAddToCoApp = (e: any) => setIaccept(e.target.checked)
  const findOvdFlow = dynamicNameType.type && (dynamicNameType.type.includes('Bill') || dynamicNameType.type.includes('RentalAgreement') || dynamicNameType.type.includes('BankStatement'))
  if (findOvdFlow) isValidPage = isValidPage && Iaccept
  useCustomeButtonControls(true, 57, isValidPage);
  // const coAppCount = currentCoAppCount.includes('CoApp_Family')? 1 :currentCoAppCount.slice(-1)
  return (
    <div className="md-height sm-mobileView">
      <Field
        name={dynamicNameType.processName}
        labelOne={labels ? labels.labelOne : ''}
        labelTwo={labels ? labels.labelTwo : ''}
        component={Uploader}
        type={!imageCapture && !addrImage ? dynamicNameType.type : "withoutParser"}
        hideIcon={false}
        validate={[required]}
        size={"lg-box"}
        firstPage={true}
        docName={imageCapture ? 'otherIdProof' : ''}
        existingDocsValues={existingDocsValues}
      />
      <div className="uploader_labelIconWraper">
        <p className={`addressProof_docs_label ${isValidPage ? 'isValidcoAppAddrDoc' : ''}`}>
          {isValidPage ? <SuccessTIckMark /> : bottomLabel}
        </p>
      </div>

      {dynamicNameType.type === "dlsecondIdVar" && <span style={{ width: '48vh', display: 'block', fontSize: '15px', margin: 'auto' }}>{dlToolTipAdd}</span>}

      {dynamicNameType.type !== 'dlsecondIdVar' && <span className="aadhar_sideMsg">
        {/* {isValidPage&&imageCapture && (bottomLabel === "" || !bottomLabel ) ? addressProofHandlerLabel(dynamicProcessVarNames, */}
        {isValidPage && (bottomLabel === "" || !bottomLabel) ? addressProofHandlerLabel(dynamicProcessVarNames,
          getCoApplicantFormVal["coApplicant"][dynamicNameType.processName]["valueInfo"]['type'], true, isPassport) :
          !isValidPage && !imageCapture && !bottomLabel ? addressProofHandlerLabel(dynamicProcessVarNames, '', true, isPassport) : ''}</span>}
      {findOvdFlow &&
        <div style={{ maxWidth: '350px', marginTop: '2%' }}> <Checkbox checked={Iaccept} disabled={Iaccept} onChange={updateApplicantAddToCoApp} className={'typeAddrcheckBox'}>
          I hereby confirm updated Officially Valid Document (OVD) with current address will be submitted within 90 days
        </Checkbox></div>}
    </div>
  );
};


export default CoApplicantAddressProofDocs;
