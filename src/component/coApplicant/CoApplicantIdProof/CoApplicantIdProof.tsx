import React, { useContext, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { Field, getFormValues } from "redux-form";
import CoAppContext from "../../../Context/CoAppContext";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import { useBusinessDetailsLabels, useCoApplicantLabels } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { /* coApplicantIdProof  DocsProof_Mapping,*/ getOvdMapping } from "../../../mapingValue/mapingValue";
import { required } from "../../Helper/form/Validation/Validate";
import SelectCardItem from "../../Helper/selectCardItem/SelectCardItem";
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import { languageStringSet } from "../putRequestForCoApplicant/putRequestForCoApplicant";
// import { getMdmDatas } from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";

interface Props { baseName?: string }

const CoApplicantIdProof = ({ baseName }: Props) => {

  const formValues: any = useSelector((state: any) => getFormValues('coApplicant')(state));
  const context = useContext(CoAppContext)
  const { coAppCnt, currentCoAppCount, pageHeading } = context;



  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath, currentCoAppCount);

  let { selectIdProof: { coApp, pvtltd, partnership } } = useCoApplicantLabels()




  let labels = languageStringSet(pageHeading, coApp, partnership, pvtltd, coAppCnt)


  const [state, setstate] = useState(()=>({
    name: `${currentCoAppCount}_otherIdProof`,
    label: { ...labels },
    data: getOvdMapping()
  }))
  //
  const { selectOvdAddr } = useBusinessDetailsLabels()

  useEffect(() => {
    if (currenPath.includes("Ovd")) {
      // getMdmDatas({ name: 'a8IdProofList', "query_type": "ID PROOF" }).then((resp: Array<{ label: string, value: string }>) => {
      //   const ovdIdList = resp.filter((item) => !['ID002', 'ID003'].includes(item.value)).concat([{ label: 'Do Not Have', value: 'doNotHave' }])
        // setstate({
        //   name: 'Applicant_otherIdProof',
        //   data: ovdIdList,
        //   labels: { labelOne: '', labelTwo: selectOvdAddr }
        // })

      // })
      setstate({
        ...state,
        name: `${currentCoAppCount}_otherIdProof`,
        label: { labelOne: '', labelTwo: selectOvdAddr },
      })

    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currenPath]);

  let isValidPage = customeGet(formValues, `coApplicant.${state.name}.value`, null)
  useCustomeButtonControls(true, 54, isValidPage);
  return (
    <>
      <div className="md-height sm-mobileView" style={{ marginRight: "5%" }}>
        <Field
          name={state.name}
          data={state.data}
          dataName={"label"}
          sizeCard={"sm-card"}
          component={SelectCardItem}
          labelOne={state.label && labels ? state.label.labelOne : ''}
          labelTwo={state.label && labels ? state.label.labelTwo : ''}
          validate={[required]}
        />
      </div>
    </>
  );
};

export default CoApplicantIdProof;
