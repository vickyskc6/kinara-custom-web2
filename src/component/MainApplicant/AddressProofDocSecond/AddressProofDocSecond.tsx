import React, { useEffect, useState } from "react";
import { connect, useSelector } from "react-redux";
import '../AddressProofDocument/addressProofDocs.css'
import { useLocation } from "react-router-dom";
import { Field, getFormValues } from "redux-form";
import { useMainApplicantMapingValues } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { addressProofDocs } from "../../../mapingValue/mapingValue";
import { containerStatus } from "../../../store/actions/EligibilityCheck";
import { documentProofDataUpdateHandler } from "../../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
import { required } from "../../Helper/form/Validation/Validate";
import SuccessTIckMark from "../../Helper/successTickMark/SuccessTIckMark";
import Uploader from "../../Helper/Uploader/Uploader";
import { addressProofHandlerLabel, customeGet } from "../PutRequestForMainApplicant/PutRequestForMainApplicant";

interface Props {
  buttonControls: any;
  pageHeading: any;
}


const AddressProofDocSecond = ({ buttonControls, pageHeading }: Props) => {


  const loginRegStateValues: any = useSelector((state: object | any) => state.loginReg);
  let { instanceID, data } = loginRegStateValues;


  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);

  const [addressProofDocState, setaddressProofDoc] = useState<any>();


  let {
    UploadYour,
    voterIdUpload,
    dlUpload,
    passportUpload, passportImg, voterIdImg

  } = useMainApplicantMapingValues();

  const formValues: any = useSelector((state: any) =>
    getFormValues("mainApplicant")(state)
  );
  const isOvdFlow = currenPath.includes('ovdaddressProofDocSecond');
  const variable = isOvdFlow ? 'Applicant_otherIdProof' : 'Applicant_AddrDocsProof';

  let documentProof = formValues.mainApplicant[variable].value;
  useEffect(() => {

    addressProofDocs.map((value: any) => {
      if (value["proofVal"] === documentProof) {
        return setaddressProofDoc(value);
      }
      return false;
    });
  }, [documentProof]);

  let dynamicSetNames: any = {},
    currentUpdateImage: any = '';
console.log(addressProofDocState?.name,'addressProofDocState?.name')
  let secondLabel: any;
  switch (addressProofDocState?.name) {
    case "dlsecondIdVar":
    case "dl":
      dynamicSetNames.frontSideVal = ''
      dynamicSetNames.varName = "dlsecondBackIdVar";
      dynamicSetNames.Number =
        formValues.mainApplicant["dlsecondIdVar"]["value"];
      let dlType = formValues.mainApplicant["dlsecondIdVar"]['valueInfo']['type']
      dynamicSetNames.type = dlType;
      currentUpdateImage = addressProofHandlerLabel('Driver’s Licence', dlType)
      secondLabel = UploadYour === 'Upload your' ? "Valid Driver’s Licence" : dlUpload;

      break;
    case "voterIdsecondIdVar":

      dynamicSetNames.frontSideVal = ''
      dynamicSetNames.varName = "voterIdsecondBackIdVar";
      dynamicSetNames.Number =
        formValues.mainApplicant["voterIdsecondIdVar"]["value"];
      let voterImageType = formValues.mainApplicant["voterIdsecondIdVar"]["valueInfo"]['type'];
      dynamicSetNames.type = voterImageType;
      currentUpdateImage = addressProofHandlerLabel('Voter ID', voterImageType, false, voterIdImg)
      secondLabel = UploadYour === 'Upload your' ? "Valid Voter ID" : voterIdUpload;

      break;
    case "passportsecondIdVar":
      dynamicSetNames.varName = "passportBacksecondIdVar";
      dynamicSetNames.Number = formValues.mainApplicant["passportsecondIdVar"]["value"];
      let { type: passportType, ...firstPageValue } = formValues.mainApplicant["passportsecondIdVar"]["valueInfo"];
      dynamicSetNames.type = passportType;
      dynamicSetNames.frontSideVal = firstPageValue;
      currentUpdateImage = addressProofHandlerLabel('Passport', passportType, false, passportImg)
      secondLabel = UploadYour === 'Upload your' ? "Valid Passport" : passportUpload;
      break;
    default:
      dynamicSetNames.varName = "passportBacksecondIdVar";
      break;
  }

  let isValidPage = dynamicSetNames.varName && customeGet(formValues, `mainApplicant.${dynamicSetNames["varName"]}.valueInfo.imageUrl`, null) ? true : false;


  useEffect(() => {

    buttonControls(true, 35, isValidPage);
    if (isValidPage) {
      let isValidFun = async () => {

        documentProofDataUpdateHandler(
          instanceID,
          dynamicSetNames["varName"],
          formValues.mainApplicant[dynamicSetNames["varName"]],
          data
        );

        buttonControls(true, 35, isValidPage);
      }
      isValidFun()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isValidPage]);
  console.log(pageHeading)
  let { varName, type, frontSideVal, Number: frontPageNum } = dynamicSetNames;
  return (
    <div className="md-height sm-mobileView">
      <Field
        name={varName}
        labelOne={UploadYour === 'Upload your' ? UploadYour : secondLabel}
        labelTwo={UploadYour === 'Upload your' ? secondLabel : ''}
        component={Uploader}
        type={addressProofDocState?.name}
        hideIcon={false}
        validate={[required]}
        size={"lg-box"}
        uploaderSide={type}
        initial={false}
        PrevNumber={frontPageNum}
        frontPageDetails={frontSideVal}
        existingDocsValues={[]}
      />
      <div className="uploader_labelIconWraper" style={{ display: `${isValidPage ? '' : 'none'}` }}>
        <p className="addressProof_docs_label">
          {isValidPage ? <SuccessTIckMark /> : ''}
        </p>
      </div>
      <span className="aadhar_sideMsg">{currentUpdateImage ? currentUpdateImage : ''}</span>
    </div>
  );
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    buttonControls: (backBtn: boolean, statusRng: any, nextBtn: boolean) =>
      dispatch(containerStatus(backBtn, statusRng, nextBtn)),
  };
};

export default connect(null, mapDispatchToProps)(AddressProofDocSecond);
