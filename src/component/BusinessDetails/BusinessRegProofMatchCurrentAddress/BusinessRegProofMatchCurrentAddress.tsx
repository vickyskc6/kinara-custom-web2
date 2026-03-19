import React, { useEffect, useState } from "react";
import './businessRegProofAddress.css'
import { Field, getFormValues } from "redux-form";
import { addressProofType, isYourCurrentAddress } from "../../../mapingValue/mapingValue";
import SelectCardItem from "../../Helper/selectCardItem/SelectCardItem";
import { useSelector } from "react-redux";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import { useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { useBusinessDetailsLabels, useCoApplicantLabels } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";

interface Props { }

const BusinessRegProofMatchCurrentAddress = (props: Props) => {
  let {  matchBusinessAdd, addrProofType } = useBusinessDetailsLabels();
  const mainApplicantFormValues: any = useSelector((state) => getFormValues("mainApplicant")(state));

  let businessType = mainApplicantFormValues?.mainApplicant?.businessRegistered?.value;
  let { reporteeDetails: {businessRegProof } } = useCoApplicantLabels()
  const { labelOne: lblOne, labelTwo: lblTwo } = businessType === "LC003" ? {labelOne:businessRegProof,labelTwo:''} : matchBusinessAdd;

  const businesDetailsReduxStore: any = useSelector((state: any) => state.businessDetails),
    processVariableList = businesDetailsReduxStore.businessDetailsProcessVarList;

  const fomrValues: object | any = useSelector((state: any) => getFormValues('BusinessDetails')(state));

  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);

  const [basicData, setbasicData] = useState<any>({
    varName: 'Applicant_businessAddrMatch',
    data: isYourCurrentAddress,
    size: 'xxs-card',
    labels: { labelOne: lblOne, labelTwo: lblTwo }
  });
  const addrTypePage = currenPath.includes('/selectBusinessAddrType') ? true : false;
  useEffect(() => {

    if (addrTypePage) {
      const getUdyamType = customeGet(processVariableList, 'Applicant_msmeCertType.value', null);
      let msmeType = '';
      if (getUdyamType) msmeType = getUdyamType.includes("Udyam_RegNo") ? 'Udyam' : "Udyog Aadhaar";
      const gstAvail = customeGet(processVariableList, `Applicant_GSTRegCertPresent.value`, null)
      const regAvail = (gstAvail && gstAvail.toLowerCase() === 'yes' ? 'GST' : '');
      const getAddtype = addressProofType.filter((value => value.id === msmeType || value.id === regAvail))

      setbasicData({ varName: 'Applicant_BusinessAddrDocument', data: getAddtype, size: 'md-card', labels: { labelOne: '', labelTwo: addrProofType } })
    } else {
      setbasicData({
        varName: 'Applicant_businessAddrMatch',
        data: isYourCurrentAddress,
        size: 'xxs-card',
        labels: { labelOne: lblOne, labelTwo: lblTwo }
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currenPath])
  const getFormValue = customeGet(fomrValues, `businessDetails.${basicData.varName}.value`, null)
  let isValidPage: string | any = getFormValue ? true : false;


  useCustomeButtonControls(true, 83, isValidPage)
  return (
    <div className="md-height sm-mobileView">
      {/* <div className={'topSingleLabel'}>
        {labelOne?labelOne:labelTwo}
      </div> */}
      <div className="showAddress_Button">
        <Field
          name={basicData.varName}
          component={SelectCardItem}
          sizeCard={basicData.size}
          labelOne={basicData.labels.labelOne}
          labelTwo={`${basicData.labels.labelTwo}`}
          data={basicData.data}
          dataName={"select"}
          centerAlignCard={"centerAlign"}
        />
      </div>
    </div>
  );
};

export default BusinessRegProofMatchCurrentAddress;
