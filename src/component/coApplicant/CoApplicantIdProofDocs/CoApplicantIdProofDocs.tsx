import React, { useContext } from "react";
import { connect, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { Field, getFormValues } from "redux-form";
import CoAppContext from "../../../Context/CoAppContext";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import { useAdressCardString, useCoApplicantLabels, useMainApplicantMapingValues } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { required } from "../../Helper/form/Validation/Validate";
import SuccessTIckMark from "../../Helper/successTickMark/SuccessTIckMark";
import Uploader from "../../Helper/Uploader/Uploader";
import { addressProofHandlerLabel, customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import { idProofFirstPageNames, languageStringSet, OvdIdProof } from "../putRequestForCoApplicant/putRequestForCoApplicant";

interface Props { }

const CoApplicantIdProofDocs = (props: Props) => {
  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  const context = useContext(CoAppContext)
  const { coAppCnt, currentCoAppCount, pageHeading } = context;
  useWebLastAccessScreen(currenPath, currentCoAppCount);



  const formValues: any = useSelector((state: any) => getFormValues("coApplicant")(state));


  let isExistingValues = useSelector((state: any) => state.mainApplicant),
    exitingValues = isExistingValues.duplicateVal,
    existingDocValud = Object.values(exitingValues)
  //dynamic process var name generate


  const idType = OvdIdProof(currenPath)

  let processVarNameGet = customeGet(formValues, `coApplicant.${currentCoAppCount}_${idType}.value`, null);
  let dynamiFieldValue: any = idProofFirstPageNames(processVarNameGet, currentCoAppCount);
  console.log(dynamiFieldValue,'dynamiFieldValue')
  const { missingDocumentValues: { dlToolTipAdd } } = useAdressCardString()
  let { coAppaddressProof: { passport, voterID, dl } } = useCoApplicantLabels();
  let { passportImg, voterIdImg } = useMainApplicantMapingValues();
  let { coApp: coAppPass, pvtltd: pvtPass, partnership: partnerPass } = passport;
  let { coApp: coAppVoter, pvtltd: pvtVoter, partnership: partnerVoter } = voterID;
  let { coApp: coAppDl, pvtltd: pvtDl, partnership: partnerDl } = dl;
  let languageStrins: any = {};
  switch (dynamiFieldValue.type) {
    case 'dlsecondIdVar': {
      let labels = languageStringSet(pageHeading, coAppDl, partnerDl, pvtDl, coAppCnt);
      languageStrins = { ...labels };
    }
      break;
    case 'voterIdsecondIdVar':
      {
        let labels = languageStringSet(pageHeading, coAppVoter, partnerVoter, pvtVoter, coAppCnt);
        languageStrins = { ...labels };
      }
      break;
    case 'passportsecondIdVar':
      {
        let labels = languageStringSet(pageHeading, coAppPass, partnerPass, pvtPass, coAppCnt);
        languageStrins = { ...labels };
      }
      break;
    default:
      {
        let labels = languageStringSet(pageHeading, coAppPass, partnerPass, pvtPass, coAppCnt);
        languageStrins = { ...labels };
      }
      break;
  }


  const docType = dynamiFieldValue.type === 'passportsecondIdVar' ? passportImg : voterIdImg;


  let isValidPage = customeGet(formValues, `coApplicant.${dynamiFieldValue.processName}.value`, null) || customeGet(formValues, `coApplicant.${dynamiFieldValue.processName}.valueInfo.imageUrl`, null) ? true : false;

  useCustomeButtonControls(true, 54, isValidPage);
  // let dynamicGenerateName = `${currentCoAppCount}`
  return (
    <div className="md-height sm-mobileView">
      <Field
        name={dynamiFieldValue.processName}
        labelOne={languageStrins ? languageStrins.labelOne : ''}
        labelTwo={languageStrins ? languageStrins.labelTwo : ''}
        component={Uploader}
        type={dynamiFieldValue.type}
        hideIcon={false}
        firstPage={true}
        validate={[required]}
        size={"lg-box"}
        existingDocsValues={existingDocValud}
      />
      <div className="uploader_labelIconWraper" style={{ display: `${isValidPage ? '' : 'none'}` }}>
        <p className="addressProof_docs_label">
          {isValidPage ? <SuccessTIckMark /> : ''}
        </p>
      </div>
      {dynamiFieldValue.type === "dlsecondIdVar" && <span style={{ width: '48vh', display: 'block', fontSize: '15px', margin: '7%' }}>{dlToolTipAdd}</span>}
      {dynamiFieldValue.type !== "dlsecondIdVar" && <span className="aadhar_sideMsg">{isValidPage ? addressProofHandlerLabel(processVarNameGet, formValues.coApplicant[`${dynamiFieldValue.processName}`]["valueInfo"]['type'], true, docType) :
        !isValidPage ? addressProofHandlerLabel(processVarNameGet, '', true, docType) : ''}</span>}
    </div>
  );
};

const mapDisPatchToProps = (dispatch: any) => { }

export default connect(null, mapDisPatchToProps)(CoApplicantIdProofDocs);
