import React, { useContext } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { Field, getFormValues } from "redux-form";
import CoAppContext from "../../../Context/CoAppContext";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import { useCoApplicantLabels, useMainApplicantMapingValues } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { required } from "../../Helper/form/Validation/Validate";
import SuccessTIckMark from "../../Helper/successTickMark/SuccessTIckMark";
import Uploader from "../../Helper/Uploader/Uploader";
import { addressProofHandlerLabel, customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import { idProofDocsnames, languageStringSet } from "../putRequestForCoApplicant/putRequestForCoApplicant";

interface Props {
  idProof?: boolean;
  addressProof?: boolean
}

const CoApplicantIdProofDocsSecond = ({
  idProof,
  addressProof,
}: Props) => {
  const coApplicantFormValues: any = useSelector((state: any) => getFormValues("coApplicant")(state));

  const context = useContext(CoAppContext)
  const {coAppCnt,currentCoAppCount,pageHeading} = context;



  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath, currentCoAppCount);
  const {passportImg,voterIdImg} =useMainApplicantMapingValues();

  
  let coApplicantForm = coApplicantFormValues.coApplicant;

  let addressProofProcVarName: any;
  if (addressProof) {
    addressProofProcVarName = customeGet(coApplicantFormValues,`coApplicant.${currentCoAppCount}_AddrDocsProof.value`,null)
      // coApplicantFormValues.coApplicant[`${currentCoAppCount}_AddrDocsProof`] &&
      // coApplicantFormValues.coApplicant[`${currentCoAppCount}_AddrDocsProof`]["value"];
    } else if (idProof) {
    addressProofProcVarName =coApplicantFormValues.coApplicant[`${currentCoAppCount}_otherIdProof`]["value"];
  }

  
  let dynamicSetNames = idProofDocsnames(addressProofProcVarName, currentCoAppCount, coApplicantForm);
  let { coAppaddressProof: { passport, voterID, dl } } = useCoApplicantLabels();
  let { coApp: coAppPass, pvtltd: pvtPass, partnership: partnerPass } = passport;
  let { coApp: coAppVoter, pvtltd: pvtVoter, partnership: partnerVoter } = voterID;
  let { coApp: coAppDl, pvtltd: pvtDl, partnership: partnerDl } = dl;
  let languageStrins: any = {};
  const docType = dynamicSetNames.type === 'passportsecondIdVar'?passportImg:voterIdImg;
  switch (dynamicSetNames.type) {
    case 'dlsecondIdVar':
      {
        let labels = languageStringSet(pageHeading, coAppDl, partnerDl, pvtDl,coAppCnt);
        languageStrins = { ...labels };
      }
      break;
    case 'voterIdsecondIdVar':
      {
        let labels = languageStringSet(pageHeading, coAppVoter, partnerVoter, pvtVoter,coAppCnt);
        languageStrins = { ...labels };

      }
      break;
    case 'passportsecondIdVar':
      {
        let labels = languageStringSet(pageHeading, coAppPass, partnerPass, pvtPass,coAppCnt);
        languageStrins = { ...labels };

      }
      break;

    default:
      {
        let labels = languageStringSet(pageHeading, coAppDl, partnerDl, pvtDl,coAppCnt);
        languageStrins = { ...labels };
      }
      break;
  }
  let {varName,type,Number:fistPageNUm,frontSideVal} = dynamicSetNames;

  let isValidPage = (coApplicantFormValues.coApplicant[varName] && coApplicantFormValues.coApplicant[varName]["value"]) ||
    (coApplicantFormValues.coApplicant[varName] && coApplicantFormValues.coApplicant[varName]["valueInfo"]['imageUrl'])
    ? true
    : false;
  useCustomeButtonControls(true, 54, isValidPage);
  // labelOne={pageHeading  === 'Co-Applicant'?dynamiFieldValue.labels.labelOne :pageHeading}

  //bottom label

  return (
    <div>
      <div className="md-height sm-mobileView">
        <Field
          name={varName}
          labelOne={languageStrins?languageStrins.labelOne:''}
          labelTwo={languageStrins?languageStrins.labelTwo:''}
          component={Uploader}
          type={type}
          hideIcon={false}
          validate={[required]}
          size={"lg-box"}
          initial={false}
          existingDocsValues={[]}
          frontPageDetails={frontSideVal?frontSideVal.valueInfo:''}
          uploaderSide={dynamicSetNames.imageInfo&&dynamicSetNames.imageInfo['valueInfo']['type']}
          PrevNumber={dynamicSetNames.Number ? fistPageNUm: ''}
        />
        <div className="uploader_labelIconWraper" style={{ display: `${isValidPage ? '' : 'none'}` }}>
          <p className="addressProof_docs_label">
            {isValidPage ? <SuccessTIckMark /> : ''}
          </p>
        </div>
        <span className="aadhar_sideMsg">{addressProofHandlerLabel(addressProofProcVarName, dynamicSetNames.imageInfo&&dynamicSetNames.imageInfo['valueInfo']['type'],false,docType)}</span>
      </div>
    </div>
  );
};

export default CoApplicantIdProofDocsSecond;
