import React, { useEffect, useState } from "react";
import { Field, getFormValues, getFormSyncErrors, isValid } from "redux-form";
import SelectCardItem from "../../Helper/selectCardItem/SelectCardItem";
import { DocsProof_Mapping, getOvdMapping } from "../../../mapingValue/mapingValue";
import { connect } from "react-redux";
import { containerStatus } from "../../../store/actions/EligibilityCheck";
import { required } from "../../Helper/form/Validation/Validate";

import { useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import { useBusinessDetailsLabels, useMainApplicantMapingValues } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { customeGet } from "../PutRequestForMainApplicant/PutRequestForMainApplicant";



interface Props {
  buttonContainerState: (back: any, status: any, next: any) => void;
  formErrors: any;
  formValues: any;
  formValid: any;
  instanceId: any;
}

interface labels {
  labelOne: string, labelTwo: string
}
const CurrentResidentProof = ({ buttonContainerState, formValues, formValid, formErrors, instanceId }: Props) => {


  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);
  let { currentResiAddressList: { labelOne, labelTwo } } = useMainApplicantMapingValues()
  const [state, setstate] = useState<{ name: string, labels: labels, dataList: any }>({
    name: "Applicant_AddrDocsProof",
    dataList: DocsProof_Mapping,
    labels: {
      labelOne,
      labelTwo
    },
  })

  const {selectOvdAddr} = useBusinessDetailsLabels()

  useEffect(() => {
    if (!currenPath.includes('/currenResidentAddressProof')) {
      setstate({
        name: 'Applicant_otherIdProof',
        dataList: getOvdMapping(),
        labels: { labelOne: '', labelTwo: selectOvdAddr }
      })
    }else {
      const ovdAddr = customeGet(formValues,`mainApplicant.Applicant_otherIdProof.value`,null)
      if(ovdAddr){
        // const fileterData = 
        setstate({
          ...state,
          dataList:DocsProof_Mapping.filter((value:any)=> ovdAddr !== value.label)
        })
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currenPath])



  let isValidCurrentResiAddrrProof = customeGet(formValues,`mainApplicant.${state.name}.value`,null) ? true : false;

  useCustomeButtonControls(true, 35, isValidCurrentResiAddrrProof)



  return (
    <div className='md-height sm-mobileView' style={{ marginLeft: '5%' }}>
      <Field
        name={state.name}
        data={state.dataList}
        dataName={"label"}
        sizeCard={"md-card"}
        component={SelectCardItem}
        labelOne={state.labels.labelOne}
        labelTwo={state.labels.labelTwo}
        validate={[required]}
      />
    </div>
  );
};

const mapDistpatchToPprops = (dispatch: any) => {
  return {
    buttonContainerState: (
      backBtn: boolean,
      statusRng: number,
      nextBtn: boolean
    ) => dispatch(containerStatus(backBtn, statusRng, nextBtn)),
  };
};

const mapStateToProps = (state: any) => {
  return {
    formValues: getFormValues("mainApplicant")(state),
    formErrors: getFormSyncErrors("mainApplicant")(state),
    formValid: isValid("mainApplicant")(state),
    instanceId: state.loginReg.instanceID
  };
};

export default connect(
  mapStateToProps,
  mapDistpatchToPprops
)(CurrentResidentProof);
