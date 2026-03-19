import React, { useContext, useEffect, useState } from "react";
import { Field } from "redux-form";
import SelectCardItem from "../../Helper/selectCardItem/SelectCardItem";

import { useDispatch } from "react-redux";
import { useCoApplicantLabels, useMainApplicantMapingValues } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { mainApplicantProcessVarList } from "../../../store/actions/mainApplicantActionCreator";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import CoAppContext from "../../../Context/CoAppContext";
import { languageStringSet } from "../../coApplicant/putRequestForCoApplicant/putRequestForCoApplicant";
import { getMdmDatas } from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import { coApplicantExistingCustomer } from "../../../store/actions/coApplicantActionCreator";
import { mdmMapping } from "../../../store/actions/EligibilityCheck";

interface Props {
  formVal: any;
}

const HighestQualification = ({
  formVal,
}: Props) => {
  const [educationData, seteducationData] = useState<any[]>([]);

  const dispatch = useDispatch();
  //custome hooks labels
  let {
    highestEducationLevelLabel: { labelOne, labelTwo },
  } = useMainApplicantMapingValues();

  let { educationStatus: { coApp, pvtltd, partnerShip } } = useCoApplicantLabels()
  const context: any = useContext(CoAppContext)
  const { coAppCnt, currentCoAppCount, pageHeading } = context;
  let labels = languageStringSet(pageHeading, coApp, partnerShip, pvtltd, coAppCnt);
  let location = useLocation();
  let currenPath = location.pathname;
  const isCoApplicant = currenPath === "/coApplicant/coApplicantEducationStatus" ? true : false;

  const [basicData, setbasicData] = useState({
    name: "educationStatus",
    labelOne: labelTwo ? labelTwo : "",
    labelTwo: labelOne ? labelOne : "Highest Education Level"
  })
  //use selector



  //set current path in redux store

  useWebLastAccessScreen(currenPath, isCoApplicant ? currentCoAppCount : '');
  let isValidPage = false;
  if (formVal && formVal[basicData.name]) isValidPage = true;

  useCustomeButtonControls(true, isCoApplicant ? 50 : 29, isValidPage);

  useEffect(() => {
    if (!educationData.length) getMdmDatas({ name: 'a8Education', query_type: "EDUCATION STATUS" }).then(resp => {
      seteducationData(resp);
    }).catch(e => console.log(e))
    if (isCoApplicant) {
      setbasicData({
        name: `${currentCoAppCount}_educationStatus`,
        labelOne: labels.labelOne,
        labelTwo: labels.labelTwo,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);




  const navigateChooseCoApplicantLevelSection = (val: any) => {
    dispatch(mdmMapping({[basicData.name]:{value:val.label,code:val.value}}))
    if (!isCoApplicant){

      dispatch(mainApplicantProcessVarList('educationStatus', val.value, 'String'));
      dispatch(mainApplicantProcessVarList('educationStatusValue', val.label, 'String'));

    }else {
      dispatch(coApplicantExistingCustomer(`${basicData.name}Value`, val.label, 'String',currentCoAppCount));

    }

  };

  return (
    <div className="md-height sm-mobileView">
      <Field
        name={basicData.name}
        type="text"
        component={SelectCardItem}
        data={educationData ? educationData : []}
        dataName={"label"}
        sizeCard={"md-card"}
        labelOne={basicData.labelOne}
        labelTwo={basicData.labelTwo}
        callbackFun={navigateChooseCoApplicantLevelSection}
        isEducationComponent={true}
      />
    </div>
  );
};

export default HighestQualification


