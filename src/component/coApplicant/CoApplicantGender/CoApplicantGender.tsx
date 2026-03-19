import React, { Fragment, useContext, useEffect, useState } from "react";
import { Field, getFormValues } from "redux-form";
import SelectCardItem from "../../Helper/selectCardItem/SelectCardItem";
// import { genderMaping_values } from "../../../mapingValue/mapingValue";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { useCoApplicantLabels } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { languageStringSet } from "../putRequestForCoApplicant/putRequestForCoApplicant";
import CoAppContext from "../../../Context/CoAppContext";
import { getMdmDatas } from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import { coApplicantExistingCustomer } from "../../../store/actions/coApplicantActionCreator";
import { mdmMapping } from "../../../store/actions/EligibilityCheck";

interface Props { }

const CoApplicantGender = (props: Props) => {
  //set current path in redux store
  let location = useLocation();
  const dispatch = useDispatch();
  let currenPath = location.pathname;
  const context = useContext(CoAppContext)
  const { coAppCnt, currentCoAppCount, pageHeading } = context;
  useWebLastAccessScreen(currenPath, currentCoAppCount);
  const [genderMaping_values,setGenderMaping_values] = useState<any>([])
  console.log(coAppCnt, currentCoAppCount)

  let { gender: { coApp, pvtltd, partnership } } = useCoApplicantLabels()
  // let languageStrins = coApplicantTypeHandler(pageHeading, coApp, pvtltd, partnership)
  let languageStrins = languageStringSet(pageHeading, coApp, partnership, pvtltd, coAppCnt)


  const formValues: any = useSelector((state: any) =>
    getFormValues("coApplicant")(state)
  );

  let isValidPage =
    formValues.coApplicant &&
      formValues.coApplicant[`${currentCoAppCount}_gender`] &&
      formValues.coApplicant[`${currentCoAppCount}_gender`].value
      ? true
      : false;

  useCustomeButtonControls(true, 54, isValidPage);
  useEffect(() => {
    getMdmDatas({ name: 'a8Gender', query_type: 'GENDER' } ).then(resp => {
      setGenderMaping_values(resp);
    }).catch(e => console.log(e))
  }, [])

  return (
    <Fragment>
      <div className="md-height sm-mobileView" style={{ marginRight: "-65px" }}>
        <Field
          labelOne={languageStrins ? languageStrins.labelOne : ''}
          labelTwo={languageStrins ? languageStrins.labelTwo : ''}
          name={`${currentCoAppCount}_gender`}
          sizeCard={"lg-card"}
          data={genderMaping_values}
          dataName={"label"}
          component={SelectCardItem}
          callbackFun={(val:any)=>{
            dispatch(mdmMapping({[`${currentCoAppCount}_gender`]:{value:val.label,code:val.value}}))

            dispatch(coApplicantExistingCustomer(`${currentCoAppCount}_gender`, val.label, 'String',currentCoAppCount))}}
          leftAlign={"leftAlign"}
        />
      </div>
    </Fragment>
  );
};

export default CoApplicantGender;
