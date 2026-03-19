/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState,useMemo } from "react";
import "./businessAddressProofDocs.css";

import { Field, getFormValues } from "redux-form";
import Uploader from "../../Helper/Uploader/Uploader";
import { connect, useDispatch, useSelector } from "react-redux";
import SuccessTIckMark from "../../Helper/successTickMark/SuccessTIckMark";
import {  minLength4, panNumberValidate, required } from "../../Helper/form/Validation/Validate";
import { useHistory, useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import { BusinessReg_Map, BusinessReg_pvtMap } from "../../../assets/languageStrings/BusinessDetails/businessDetialMapingVal";
import { useBusinessDetailsLabels } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import DoNotHave from "../../Helper/Button/DoNotHave";
import { TextBox } from "../../Helper/form/antdRf/antdRF";
import { businessApiUpdateValues } from "../../../store/actions/BusinessDetails";
import { customeGet, rejectAppWhenDocNotHave } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";

interface Props {
  doccumentType?: any;
  flowType?: any
  parentProps?: any
}

const BusinessRegisterProof = ({ doccumentType, flowType = false, parentProps }: Props) => {
  const businessDetailsFormValues: any = useSelector((state) => getFormValues("BusinessDetails")(state));
  const businessDetailsReduxVal: any = useSelector((state: any) => state.businessDetails);
  const mainApplicant = useSelector((state: any) => state.mainApplicant);
  const eligibilityContainerState: any = useSelector((state: object | any) => state.eligibilityContainer);
  const loginRegStateValues: any = useSelector((state: object | any) => state.loginReg);

  let { processVariableUpdateList } = eligibilityContainerState;
  
  let defVal = useMemo(() =>  customeGet(businessDetailsFormValues,'businessDetails.tempGSTCertificate_No.value',null), [businessDetailsFormValues]);

  //set current path in redux store
  let location = useLocation();
  const history = useHistory()
  let currenPath = location.pathname;
  const dispatch = useDispatch()
  useWebLastAccessScreen(currenPath);
  useCustomeButtonControls(true, 57, true);

  let {businessPanNum, registrationProof: { resolutionCert, gstReg, businessPanReg, memorandomReg, associationReg, incorprateReg, partnerShipDeep, certIncorNum,
    articleNum,
    memoNumber,
    resolutionNum, } } = useBusinessDetailsLabels()

  let DynamicValues: any;
  const dataList = mainApplicant && mainApplicant.mainApplicantProcessVarList && mainApplicant.mainApplicantProcessVarList.businessRegistered.value.includes('LC003') ? true : false;
  let dataArr = dataList ? BusinessReg_pvtMap : BusinessReg_Map;
  if (location.pathname === '/businessDetails/gstProofUpload') dataArr = [{ label: 'GST Certificate', value: 'GST_Certificate', regType: "GST No", ImgParam: 'BusReg_GSTCert_Img' },]
  // eslint-disable-next-line array-callback-return
  dataArr.map((value: any, index: any) => {
    if (value.value === doccumentType) return (DynamicValues = value);
  });
  const [labels, setlabels] = useState<any>('');

  const [numberLabel, setnumberLabel] = useState('');



  useEffect(() => {
    if (DynamicValues.regType) {
      switch (DynamicValues.regType) {
        case "GST No":
          DynamicValues.language = gstReg;
          setlabels(gstReg)
          break;
        case 'PAN':
          DynamicValues.language = businessPanReg;
          setnumberLabel(businessPanNum)
          setlabels(businessPanReg)
          break;
        case "Memorandum of Association":
          DynamicValues.language = memorandomReg;
          setnumberLabel(memoNumber)
          setlabels(memorandomReg)
          break;
        case "Articles of Association":
          DynamicValues.language = associationReg;
          setnumberLabel(articleNum)
          setlabels(associationReg)
          break;
        case 'Certificate of Incorporation':
          setnumberLabel(certIncorNum)
          DynamicValues.language = incorprateReg;
          setlabels(incorprateReg)
          break;
        case "partnership_Deed":
          DynamicValues.language = partnerShipDeep;
          setlabels(partnerShipDeep)
          break;
        case 'Board Resolution Certificate':
          DynamicValues.language = resolutionCert;
          setnumberLabel(resolutionNum)
          setlabels('')
          break;
        default:
          DynamicValues.language = incorprateReg;
          setlabels(incorprateReg)
          break;
      }
    }
  }, [DynamicValues])
  let isValidPage = customeGet(businessDetailsFormValues, `businessDetails.${DynamicValues.ImgParam}.value`, null) || customeGet(businessDetailsFormValues, `businessDetails.${DynamicValues.ImgParam}.valueInfo.imageUrl`, null) ? true : false;
  useCustomeButtonControls(true, 60, isValidPage);
  const isPartner = DynamicValues && DynamicValues.regType === 'partnership_Deed' ? true : false;
  const checkUdyogAndGstVal = async () => {
    const isValidForm =  customeGet(businessDetailsReduxVal,`businessDetailsProcessVarList.Applicant_udhyogRegAvailable.value`,false) 
    const msmeCertType =  customeGet(businessDetailsReduxVal,`businessDetailsProcessVarList.Applicant_msmeCertType.value`,false) 
    const resetVal = ['BusReg_GSTCert_Img','GSTCertificate_No','trade_name']
    resetVal.forEach(element => {
      delete businessDetailsFormValues.businessDetails[element]
    });
    if (isPartner) {
      const businessName = processVariableUpdateList && processVariableUpdateList.eligibile_BusinessName.value;
      dispatch(businessApiUpdateValues('Applicant_partnerDeedPresent', 'NO', 'String'))
      const response = await rejectAppWhenDocNotHave('doNotHave', 'partnership deed document not avail', "Business Screening", loginRegStateValues, businessName, history,)
      if (!response || response === 'failed') { return; }
      return;
    }
    if ((currenPath === '/businessDetails/gstProofUpload' || flowType === 'Private' ) && (flowType === 'propertier' && isValidForm === 'YES' && msmeCertType === 'Udyam_RegNo')) {dispatch(businessApiUpdateValues('Applicant_GSTRegCertPresent', 'NO', 'string'));return history.push(`/businessDetails/businessAddress`);}
    if(currenPath === '/businessDetails/gstProofUpload' ) dispatch(businessApiUpdateValues('Applicant_GSTRegCertPresent', 'NO', 'string'))
    if (isValidForm === 'NO' || msmeCertType !== 'Udyam_RegNo') return history.push('/businessDetails/selectBusinessRegistrationProof');
    if (isValidForm  === 'YES') return history.push("/businessDetails/businessAddress");
    

  }
  const validate = DynamicValues.RegNoParam === 'BusReg_PAN_No' ? true : false;
  const addVal = validate ? [panNumberValidate] : [minLength4]
  return (
    <div className="md-height sm-mobileView">
      <Field
        name={DynamicValues.ImgParam}
        labelOne={DynamicValues.language ? DynamicValues.language.labelOne : labels && labels.labelOne}
        labelTwo={DynamicValues.language ? DynamicValues.language.labelTwo : labels && labels.labelTwo}
        component={Uploader}
        type={DynamicValues.ImgParam === "BusReg_GSTCert_Img" ? "BusReg_GSTCert_Img" : "withoutParser"}
        hideIcon={false}
        validate={[required]}
        size={"lg-box"}
        firstPage={true}
        docName={DynamicValues.value}
        regType={DynamicValues.regType}
        PrevNumber={defVal}
      />

      <div className="uploader_labelIconWraper">
        <p className={isValidPage ? "showIcon_addressDocs" : "HideIcon_addressDocs"}>
          {<SuccessTIckMark />}
        </p>
        {/* <p className={1 > 2 ? "HideIcon_addressDocs" : "showIcon_addressDocs"}>
          {businessRegisterProof}
        </p> */}
      </div>
      {DynamicValues.regType !== 'partnership_Deed' && DynamicValues.regType !== "GST No" && <Field
        type="text"
        component={TextBox}
        placeholder="Type here"
        minLength={4}
        maxLength={25}
        labelOne={numberLabel?numberLabel:DynamicValues.label}
        labelTwo={''}
        validate={[required, ...addVal]}
        name={DynamicValues.RegNoParam}
        lineHeightSmall={true}
      />}
      {(DynamicValues.regType === "GST No" || DynamicValues.regType === 'partnership_Deed') && !isValidPage && <div style={{ marginLeft: '-10%' }}>
        <DoNotHave callBack={checkUdyogAndGstVal} name={DynamicValues.regType === "GST No" ? 'Applicant_GSTRegCertPresent' : `${DynamicValues.ImgParam}_notAvail`} size='xxs-card' align={true} />

      </div>
      }
    </div>
  );
};

const mapDispatchToProps = (dispatch: any) => { };
export default connect(null, mapDispatchToProps)(BusinessRegisterProof);
