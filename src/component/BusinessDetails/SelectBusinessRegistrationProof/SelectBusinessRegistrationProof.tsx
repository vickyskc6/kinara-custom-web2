import React, { useEffect, useState } from "react";
import { Field, getFormValues } from "redux-form";
import { BusinessAddr_Map, selectBusinessRegistrationProofDocs } from "../../../mapingValue/mapingValue";
import SelectCardItem from "../../Helper/selectCardItem/SelectCardItem";
import { useHistory, useLocation } from 'react-router-dom'
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import { useSelector } from "react-redux";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { useBusinessDetailsLabels } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
// import DoNotHave from "../../Helper/Button/DoNotHave";

interface Props {businessType:string }

const SelectBusinessRegistrationProof = (props: Props) => {
  const {businessType} = props;

  let location = useLocation();
  const history = useHistory();

  const [dynamicVarName, setdynamicVarName] = useState('')

  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);
  //language strings
  let { chooseBusinessRegProof: { labelOne, labelTwo }, businessAddProof } = useBusinessDetailsLabels();


  let businessDocsValues: any = selectBusinessRegistrationProofDocs;
  businessDocsValues = businessType.toLowerCase() === 'partnership' ? businessDocsValues.filter((item:any) => item.value === 'Business_Pan'):businessDocsValues;

  if (location.pathname === '/businessDetails/RegistrationProof-forAddr') { businessDocsValues = BusinessAddr_Map; labelOne = businessAddProof.labelOne; labelTwo = businessAddProof.labelTwo }
  // const [data, setdata] = useState([])

  const businessFormVal: any = useSelector(state => getFormValues('BusinessDetails')(state));


  let searchParam = history.location.search || window.location.search;
  let filterData ;
  if (location.pathname.includes('/businessDetails/RegistrationProof-forAddr')&&businessFormVal.businessDetails.Applicant_BusinessRegProof) {
    const addressType = businessFormVal.businessDetails.Applicant_BusinessRegProof.value
    if (businessFormVal.businessDetails && businessFormVal.businessDetails.Applicant_BusinessRegProof) {
      filterData = businessDocsValues.filter((object: any) =>  object.label !== addressType);      
    }
  }


  useEffect(() => {
    if (searchParam === '?addressDocs' || location.pathname.includes('/businessDetails/RegistrationProof-forAddr')) setdynamicVarName('Applicant_BusinessAddrProof');
    else setdynamicVarName('Applicant_BusinessRegProof');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, searchParam]);
  let isValidPage = businessFormVal && businessFormVal.businessDetails && businessFormVal.businessDetails[dynamicVarName] && businessFormVal.businessDetails[dynamicVarName]['value'] ? true : false;
  if(isValidPage) isValidPage = !businessFormVal.businessDetails[dynamicVarName]['value'].includes('Bill') ? true:false;
  useCustomeButtonControls(true, 62, isValidPage);
  return (
    <div>
      <div className="md-height sm-mobileView">
        <Field
          name={dynamicVarName}
          type="text"
          component={SelectCardItem}
          data={filterData ? filterData : businessDocsValues?businessDocsValues:[]}
          dataName={"label"}
          sizeCard={"md-card"}
          labelOne={labelOne}
          labelTwo={labelTwo}
          callbackFun={''}
          smallText={true}

        />
        {/* {location.pathname === '/businessDetails/RegistrationProof-forAddr' && <div style={{ marginTop: '-4%' }}>
          <DoNotHave callBack={() => { }} name='businessRegDocNotAvail' data="Do Not Have" size='md-card' align={false} />
        </div>} */}
      </div>
    </div>
  );
};

export default SelectBusinessRegistrationProof;
