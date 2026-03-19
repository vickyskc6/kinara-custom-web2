/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { BusinessTypeHandler } from "../../Helper/form/antdRf/antdRF";
import { serviceApi } from "../../../baseUrl/baseUrl";
import { businessTypes } from "../../../constant/Api";
import { required } from "../../Helper/form/Validation/Validate";
import { Field, getFormSyncErrors, getFormValues } from "redux-form";
import {
  containerStatus,
  eligibilityProcessVarUpdate,
  mdmMapping,
  typesOfBusinessData,
} from "./../../../store/actions/EligibilityCheck";
import { connect, useDispatch } from "react-redux";
import { message } from "antd";
import { useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { useEligibilityCheckSectionString } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import { useUpdateAdjustSDK } from "../../../customeHooks/buttonControls/buttonControls";
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import { /* getBusinessStructure, */ getMdmDatas } from "../PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
// import { getFieldValues } from "../../BusinessDetails/businessDetailsServices/BusinessDetailsServices";

interface Props {
  values: any;
  syncErrors: any;
  containerState: any;
  businessTypeSetGlobalStore: any;
  businessDataState: any[];
  variableName: string
}

const BusinessType = (props: Props) => {
  // business Types
  const [BusinessTypes, setBusinessTypes] = useState<any[]>([]);
  let location = useLocation();
  const dispatch = useDispatch();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);

  const { values } = props;
  const businessPath = currenPath.endsWith('/businessType');
  const isValid = customeGet(values, `eligibilityCheck.${props.variableName}.value`, null)
  const businessType = customeGet(values, `eligibilityCheck.businessType.value`, null);
  const isNewCustomerFlow = customeGet(values, 'eligibilityCheck.customerFlowType.value', 'null').toLowerCase() === 'existing' ? false : true;


  useEffect(() => {
    // get busines sectors data
    if (!businessPath) {

      let businessTypeMapping: any = {
        "BT001": [
          "BA005",
          "BA006"
        ],
        "BT002": [
          "BA004",
          "BA003"
        ],
        "BT003": [
          "BA001",
          "BA002"
        ]
      };


      getMdmDatas({ name: 'a8BusinessStructure', "query_type": 'BUSINESS ACTIVITY', query_category: 'BUSINESS ' }).then(resp => {
        console.log(resp, 'resp')
        const dropdownData = resp.reduce((acc: any, val: any) => {
          // 
          console.log(businessTypeMapping[businessType], 'businessTypeMapping[businessType]', val.code)
          let getItem = businessTypeMapping[businessType] ? businessTypeMapping[businessType].includes(val.value) ? val : "" : "";
          if (getItem) {
            acc.push({
              label: val.label,
              value: val.value
            })
          }
          return acc;
        }, []);
        // console.log(dropdownData,'dropdownData')
        setBusinessTypes(dropdownData);
        // console.log(resp, 'rwesp')
      }).catch(e => console.log(e))

      // (async function () {



      //   const resp = await getBusinessStructure()
      //   if (resp.status) {
      //     const dropDownList = resp.data.reduce((acc: any, val: any) => {
      //       let getItem = val.business_type === businessType ? val :'';
      //       if (getItem) {
      //         acc.push(
      //           // id: getItem.name.split(' ').join('_'),
      //           getItem.name
      //         )
      //       }
      //       return acc;
      //     }, [])
      //     console.log(dropDownList, 'dropDownList')
      //     setBusinessTypes(dropDownList)

      //   }

      // })();
    } else if (businessPath) {
      getBusinessSectors();
    }
    return () => setBusinessTypes([])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currenPath]);



  //set current path in redux store

  //label for multiple languages
  let { businessTypeLabels, businessStructure } = useEligibilityCheckSectionString()


  const getBusinessSectors = async () => {
    try {
      let data = {
        table_name: "business-sectors",
        column_name: "business_type",
      };
      let response = await serviceApi({
        url: businessTypes,
        method: "post",
        data: data,
      });
      if (response.data) {
        setBusinessTypes(response.data.data);
      }
    } catch (error) {
      if (error.message === "Network Error") {
        message.error("Please check your internet connection");
      }
    }
  };

useEffect(()=>{
  const label = BusinessTypes.find(v => v.value === isValid)?.label;
  if(props.variableName === 'businessStructure'){
    dispatch(eligibilityProcessVarUpdate('businessStructureValue',label, 'string'))
    dispatch(mdmMapping({businessStructure:{value:label,code:isValid}}))

  }

},[isValid])
  useEffect(() => {
    props.containerState(true, 30, false);
    if (isValid) {
      props.containerState(true, 30, true);
      window.scroll({
        top: 0,
        left: 0,
        behavior: 'smooth'
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isValid && currenPath]);

  useUpdateAdjustSDK({ mount: isNewCustomerFlow ? 'businesstype_screen' : '', unmount: isValid && isNewCustomerFlow ? 'next_businesstype' : '' })
  // let businessStructure: any = {
  //   Trading: [{ id: 'Retail', label: 'Retail' }, { id: 'Wholesale', label: 'Wholesale' }],
  //   Services: [{ label: 'Business to business', id: 'Business_to_business' }, { label: 'Business to customers', id: 'Business_to_customers' }],
  //   Manufacturing: [{ id: 'Sales', label: 'Sales' }, { id: 'Job_work', label: 'Job work' }],
  // }
  // console.log(isValid, 'valid')
  // // useCustomeButtonControls(true,30,isValid)
  // let structure = businessStructure[businessType]?.map((v: { id: string, label: string }) => v.label);
  // console.log(structure, BusinessTypes, businessType);
  const dropdownList = BusinessTypes ? BusinessTypes.filter(Boolean) : [];
  return (
    <div className="md-height sm-mobileView">
      {currenPath === '/eligibilityCheck/businessType' &&
        <Field
          name={props.variableName}
          component={BusinessTypeHandler}
          labelOne={businessTypeLabels.label ? "" : "Select your"}
          labelTwo={businessTypeLabels.label ? businessTypeLabels.label : "Business Type"}
          validate={[required]}
          businessData={dropdownList}
          typeOfData={"businessType"}

        />}
      {currenPath === '/eligibilityCheck/businessStructure' &&

        <Field
          name={props.variableName}
          component={BusinessTypeHandler}
          labelOne={businessStructure.labelOne}
          labelTwo={businessStructure.labelTwo}
          validate={[required]}
          businessData={dropdownList}
          typeOfData={"businessType"}
        />}
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    values: getFormValues("eligibilityCheck")(state),
    syncErrors: getFormSyncErrors("eligibilityCheck")(state),
    businessDataState: state.eligibilityContainer.businessData,
  };
};

const mapDispatchToProps = (dispatch: any, ownProps: any) => {
  return {
    containerState: (backBtn: boolean, statusRng: any, nextBtn: boolean) =>
      dispatch(containerStatus(backBtn, statusRng, nextBtn)),
    businessTypeSetGlobalStore: (data: any) =>
      dispatch(typesOfBusinessData(data)),
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(BusinessType);


