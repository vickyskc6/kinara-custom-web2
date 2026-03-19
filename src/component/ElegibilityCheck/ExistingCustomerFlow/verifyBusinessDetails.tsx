import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useLocation, useHistory } from "react-router-dom";
import { Field, getFormValues } from "redux-form";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import { useExistingCustomer } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { eligibilityProcessVarUpdate, mdmMapping } from "../../../store/actions/EligibilityCheck";
import { DocList } from "../../Helper/DocList/DocList";
import { combinedLabel } from "../../Helper/form/antdRf/antdRF";
import './ExistingCustomer.css'
// import { getFieldValues } from "../../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
// import { IsJsonString } from "../../../store/actions/loanApprovalActionCreator";
// import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import { getBusinessSectors } from "../PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import { storeItem } from "../../IncomeVerification/Helper/helper";

interface Props { toggleModal?:any}

const VerifyBusinessDetails = (props: Props) => {
  let location = useLocation();
  let history = useHistory()
  let currenPath = location.pathname;
  const dispatch = useDispatch()

  useWebLastAccessScreen(currenPath);
  const [buttonEnable, setbuttonEnable] = useState(false);
  const formValue: any = useSelector((state: any) => getFormValues("eligibilityCheck")(state));
  const [businessTypeVal, setBusinessTypeVal] = useState({
    businessType: '',
    sector: '',
    subSector: '',
  })


  useCustomeButtonControls(false, 20, buttonEnable);
  let { verifyBusinessDetail: { pleaseVerify, businessName, businessRegAs, businessType, businessSector, businessSubSector } } = useExistingCustomer();
  let existingCustomerValues: any = useSelector((state: any) => state.eligibilityContainer),
    existingCustomerEntityValues = existingCustomerValues.existingCustomerValue.businessEntity;
  // entityKey = Object.keys(existingCustomerEntityValues);
  let { businessName: business_nameVal = "", businessTypeCode = "", /* pincodeofBusiness = "", */ sectorCode = "", subSectorCode = ""/* , email = "" */, businessRegisteredAs } = existingCustomerEntityValues;
  useEffect(() => {
    props.toggleModal(true);
    dispatch(eligibilityProcessVarUpdate('currentStage', "Eligibility Check", 'String'));
    let data = ['businessType', 'sector', 'subSector'];
    (async function () {
      for (let count = 0; count < data.length; count++) {
        const dataType = `get${data[count][0].toUpperCase() + data[count].slice(1)}`;
        const resp = await getBusinessSectors({ dataType, formValue: formValue['eligibilityCheck'] });
        if (['getBusinessType'].includes(dataType)) {
          storeItem({ item: '', name: 'getSector' })
          storeItem({ item: '', name: 'getSubSector' })
        }
        const getCode:any = {
          getBusinessType: businessTypeCode,
          getSector: sectorCode,
          getSubSector: subSectorCode
        }
        const getlabel =  resp.find((item: any) => item.value === getCode[dataType])?.label;
        if((getlabel && dataType === 'getSubSector') || !getCode[dataType] ){ props.toggleModal(false);setbuttonEnable(true)}
        let variable = data[count] === 'subSector'?'subSector':data[count];
        dispatch(eligibilityProcessVarUpdate(`${variable}Value`,getlabel,'string'))
        dispatch(mdmMapping({[variable]:{value:getlabel,code:getCode[dataType]}}))

        setBusinessTypeVal((prev) => {
          return {
            ...prev,
            [data[count]]:getlabel
          }
        });
      }
    })()

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);



  let entityData = [
    <>
      <p className='verifyBusiness_title'>{businessName}</p>
      <p>{business_nameVal}</p>
    </>,
    <>
      <p className='verifyBusiness_title'>{businessRegAs}</p>
      <p>{businessRegisteredAs}</p>
    </>,
    <>
      <b className='verifyBusiness_title'>{businessType}</b>
      <span></span>
      <p>{businessTypeVal.businessType}</p>
    </>,
    <>
      <b className='verifyBusiness_title'>{businessSector}</b>
      <p>{businessTypeVal.sector}</p>
    </>,
    <>
      <b className='verifyBusiness_title'>{businessSubSector}</b>
      <p>{businessTypeVal.subSector}</p>
    </>
  ]
  // entityKey.map((value, index) => {

  //   if (value === 'subsector' || value === 'sector' || value === 'businessType') {
  //     let businessTypeInd = value === 'businessType' ? 2 : value === 'sector' ? 3 : 4;
  //     const toolTip = value === 'businessType' ?  : '';
  //     return entityData[businessTypeInd] = (<>
  //       <b className='verifyBusiness_title'>{value === 'subsector' ? businessSubSector :
  //         value === 'sector' ? businessSector : value === 'businessType' ? businessType : ''
  //       }</b>
  //       {toolTip}
  //       <p>{existingCustomerEntityValues[value] ? existingCustomerEntityValues[value] : ''}</p>
  //     </>)
  //   } else {
  //     if (value === 'businessName' || value === 'businessRegisteredAs') {
  //       let pushIndex = value === 'businessName' ? 0 : 1
  //       return entityData[pushIndex] = (
  //         <><p className='verifyBusiness_title'>{value === 'businessName' ? businessName : businessRegAs}</p>
  //           <p >{existingCustomerEntityValues[value] ? existingCustomerEntityValues[value] : ''}</p>
  //         </>)
  //     }
  //   }
  //   return '';
  // })

  //sector and sub sector values editor

  function BusinessTypeEditorHandler(val: any, index = 0) {
    console.log(val, index)
    const regex = /^[a-zA-Z]*$/;
    let editableValue = val.props.children[0].props.children;
    const businessTypeStr = ["Business Type", "Main Business Sector", 'Specific Business Sector'];
    editableValue = regex.test(editableValue) ? editableValue : businessTypeStr[index - 2];
    const [businessType, sector, subSector] = businessTypeStr;
    if ([subSector, sector, businessType].includes(editableValue)) {
      // let historyPushVal = editableValue === sector ? "mainSector" : editableValue === subSector ? 'specificSector' : 'businessType';
      let historyPushVal = editableValue === sector ? "sector" : editableValue === subSector ? 'subSector' : 'businessType';

      history.push(`/eligibilityCheck/${historyPushVal}`)
    }
  }

  let isEnglish = pleaseVerify.includes('Please') ? true : false;

  return (
    <div className="md-height sm-mobileView">
      <>
        {combinedLabel(isEnglish ? '' : pleaseVerify, isEnglish ? pleaseVerify : "")}
      </>
      <Field
        name={"documentList"}
        component={DocList}
        type={"text"}
        businessData={entityData}
        assentingOrder={false}
        typeOfData={"documentList"}
        cllBack={BusinessTypeEditorHandler}
        visibleCheck={()=>{}}
        toolTipVisible={true}
      />
    </div>
  );
};

export default VerifyBusinessDetails;
