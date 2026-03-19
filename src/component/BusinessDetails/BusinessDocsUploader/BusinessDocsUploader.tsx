
import React, { useEffect, useState, } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { Field, getFormValues } from "redux-form";
// import { BusinessReg_soloMap } from "../../../assets/languageStrings/BusinessDetails/businessDetialMapingVal";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import { useBusinessDetailsLabels } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { BusinessAddr_Map, selectBusinessRegistrationProofDocs } from "../../../mapingValue/mapingValue";
import { TextBox } from "../../Helper/form/antdRf/antdRF";
import { minLength4, required } from "../../Helper/form/Validation/Validate";
import SuccessTIckMark from "../../Helper/successTickMark/SuccessTIckMark";
import Uploader from "../../Helper/Uploader/Uploader";


interface Props {
  currentCoAppCount: any;
  pageHeading: any
}

const BusinessDocsUploader = (props: Props) => {
  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);


  //language string
  let { uploadGstCertificate, businessPan, shopEstables,
    tradeLicence, factoryRegCert, smaillScale,
    regNumAreaCod, salesTaxNum,
    salesTaxUpload,
    industCertUpload,
    districIndCert,
    smallScall,
    facRegCert,
    tradelicenseCert,
    businessPanNum,
  } = useBusinessDetailsLabels()

  const formValues: any = useSelector((state: any) =>
    getFormValues("BusinessDetails")(state)
  );

  let dynamicProcVarName: any
  let businesRegProof: any;
  if (location.pathname === '/businessDetails/businessDocsUpload-addrProofDoc') businesRegProof = formValues['businessDetails']['Applicant_BusinessAddrProof']['valueInfo']['value']
  else businesRegProof = formValues['businessDetails']['Applicant_BusinessRegProof']['valueInfo']['value'];
  // const [variableName, setvariableName] = useState('');
  // useEffect(() => {
  //   setvariableName()
  //   else setvariableName()
  // }, [])

  let dropdownList: any = selectBusinessRegistrationProofDocs;
  if (location.pathname === '/businessDetails/businessDocsUpload-addrProofDoc') dropdownList = BusinessAddr_Map;

  dropdownList.map((value: any) => {
    if (value.value === businesRegProof) {
      return dynamicProcVarName = value;
    }
    return '';
  })

  const [numberLabel, setnumberLabel] = useState('')

  useEffect(() => {

    switch (dynamicProcVarName.regType) {
      case "GST No":
        dynamicProcVarName.languageStr = uploadGstCertificate
        break;
      case "PAN":
        setnumberLabel(businessPanNum);
        dynamicProcVarName.languageStr = businessPan
        break;
      case "S & E":
        dynamicProcVarName.languageStr = shopEstables
        break;
      case "Trade License Certificate":
        setnumberLabel(tradelicenseCert);
        dynamicProcVarName.languageStr = tradeLicence
        break;
      case "Factory Registration Certificate":
        setnumberLabel(facRegCert);
        dynamicProcVarName.languageStr = factoryRegCert
        break;
      case "SSI No":
        setnumberLabel(smallScall);
        dynamicProcVarName.languageStr = smaillScale
        break;
      case "District/Industrial Certificate":
        setnumberLabel(districIndCert);
        dynamicProcVarName.languageStr = { labelOne: '', labelTwo: industCertUpload }
        break;
      case "Sales Tax Certificate":
        setnumberLabel(salesTaxNum);
        dynamicProcVarName.languageStr = { labelOne: '', labelTwo: salesTaxUpload }
        break;
      default:
        dynamicProcVarName.languageStr = { labelOne: 'Upload Your', labelTwo: dynamicProcVarName.label }
        break;
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dynamicProcVarName])

  let isValidPage = formValues['businessDetails'][dynamicProcVarName.ImgParam] && formValues['businessDetails'][dynamicProcVarName.ImgParam]['valueInfo'] && (dynamicProcVarName.regType !== "S & E" ||
    (formValues['businessDetails'][dynamicProcVarName.RegNoParam] && formValues['businessDetails'][dynamicProcVarName.RegNoParam]['value'] &&
      formValues['businessDetails']['ShopEstablishmentCertificate_areaCode'] && formValues['businessDetails']['ShopEstablishmentCertificate_areaCode']['value']))
    ? true : false;

  useCustomeButtonControls(true, 54, isValidPage);
  return (
    <div className="md-height sm-mobileView">
      <Field
        name={dynamicProcVarName.ImgParam}
        labelOne={dynamicProcVarName.languageStr ? dynamicProcVarName.languageStr.labelOne : ''}
        labelTwo={dynamicProcVarName.languageStr ? dynamicProcVarName.languageStr.labelTwo : ''}
        component={Uploader}
        type={dynamicProcVarName.ImgParam === 'BusReg_GSTCert_Img' ? 'BusReg_GSTCert_Img' : 'withoutParser'}
        hideIcon={false}
        firstPage={true}
        validate={[required]}
        size={dynamicProcVarName.regType === "S & E" ? 'md-box' : "lg-box"}
        docName={dynamicProcVarName.ImgParam}
        regType={dynamicProcVarName.regType}
      />
      <div className="uploader_labelIconWraper">
        <p className={isValidPage ? "showIcon_addressDocs" : "HideIcon_addressDocs"}>
          {<SuccessTIckMark />}
        </p>

      </div>
      <div>
        <Field
          type="text"
          component={TextBox}
          placeholder="Type here"
          minLength={4}
          maxLength={25}
          labelOne={dynamicProcVarName.regType === "S & E" ? regNumAreaCod.regNum : numberLabel}
          labelTwo={''}
          validate={[required, minLength4]}
          name={dynamicProcVarName.RegNoParam}
          lineHeightSmall={true}
        />
        {dynamicProcVarName.regType === "S & E" && <Field
          type="text"
          lineHeightSmall={true}
          component={TextBox}
          placeholder="Type here"
          minLength={4}
          maxLength={25}
          labelOne={regNumAreaCod.areaCode}
          labelTwo={''}
          validate={[required, minLength4]}
          name="ShopEstablishmentCertificate_areaCode"
        />}
      </div>
    </div>
  );
};

export default BusinessDocsUploader;
