import React, { useContext, useEffect, useState } from "react";
import SelectCardItem from "../../Helper/selectCardItem/SelectCardItem";
import { Field } from "redux-form";
import { useDispatch } from "react-redux";
import { required } from "../../Helper/form/Validation/Validate";
import { useMainApplicantMapingValues } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { mainApplicantProcessVarList, reporteeCountUpdate } from "../../../store/actions/mainApplicantActionCreator";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import { MainAppContext } from "../../../Context/CoAppContext";
import { getMdmDatas } from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import { mdmMapping } from "../../../store/actions/EligibilityCheck";

interface Props {
  formValues: any;
  syncError: object | any;
  history: any;
  buttonControlState: any;
  getIntanceId: any | string;
}

const BusinessRegistered = (props: Props) => {
  const [businessRegistration, setBusinessRegistration] = useState([])
  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);
  const { formValue }: any = useContext(MainAppContext);
  let { businessRegisteredAsLabel: { labelOne, labelTwo }, } = useMainApplicantMapingValues();
  //use dispatch
  const dispatch = useDispatch()
  //navigate next page when user select the type
  let isValidpage = false;
  if (formValue && formValue.businessRegistered) isValidpage = true;
  const navigateEducationLevelSection = (SelectValue: any) => {

    dispatch(mdmMapping({ businessRegistered: { value: SelectValue.label, code: SelectValue.value } }))
    dispatch(reporteeCountUpdate(SelectValue.value === 'LC003' ? 1 : 0))
    let value = SelectValue.id || SelectValue.value;
    let procVar: any = {}
    console.log(SelectValue)
    if (value) {
      //show co applicant values update redux

      const boolValInfo = { valueInfo: {}, type: 'boolean' }
      const strValInfo = { valueInfo: {}, type: 'String' }
      if (SelectValue.value === 'LC001') {
        procVar.showPartner_CoApp1 = { value: false, ...boolValInfo }
        procVar.showCoApplicantCard = { value: false, ...boolValInfo }
        procVar.Co_Applicant_Count = { value: '1', ...strValInfo }
        procVar.No_Of_Partner = { value: '0', ...strValInfo }
      } else procVar.showPartner_CoApp1 = { value: true, ...boolValInfo }

      procVar.businessRegistered = { value: SelectValue.value, ...strValInfo }



    }
    dispatch(mainApplicantProcessVarList('', procVar, ''))
  };
  useCustomeButtonControls(true, 29, isValidpage);
  useEffect(() => {
    if (!businessRegistration.length) {
      getMdmDatas({ name: 'a8businessRegType', "query_type": "LEGAL CONSTITUTION TYPE" }).then(resp => {
        setBusinessRegistration(resp);
      }).catch(e => console.log(e))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])



  return (
    <div className="md-height sm-mobileView">
      <>
        <Field
          labelOne={labelTwo ? labelTwo : ""}
          labelTwo={labelOne}
          type={"text"}
          component={SelectCardItem}
          data={businessRegistration ? businessRegistration : []}
          name={"businessRegistered"}
          dataName={"label"}
          sizeCard={"lg-card"}
          validate={[required]}
          callbackFun={navigateEducationLevelSection}
        />
      </>
    </div>
  );
};


export default BusinessRegistered;
