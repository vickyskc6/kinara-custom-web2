import React, { useEffect, useState } from "react";
import { connect, useDispatch, useSelector } from "react-redux";
import { Field } from "redux-form";
import SelectCardItem from "../../Helper/selectCardItem/SelectCardItem";
import "./coApplicant.css";
import { containerStatus, mdmMapping } from "../../../store/actions/EligibilityCheck";
import { useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
// import { processVariableUpdate } from "../../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
import { mainApplicantProcessVarList } from "../../../store/actions/mainApplicantActionCreator";
import { useMainApplicantMapingValues } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { getMdmDatas } from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
interface Props {
  history: any;
  buttonControlState: any;
}

const ChooseCoApplicant = ({ history, buttonControlState }: Props) => {

  const [chooseCoApp, setChooseCoApp] = useState<Array<{ label: string, value: string }>>([])
  useEffect(() => {
    buttonControlState(true, 15, false);
    getMdmDatas({ name: 'a8Relationhip', query_type: 'APPLICANT RELATIONSHIP' }).then(resp => {
      setChooseCoApp(resp)
    }).catch(e => console.log(e))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  let { chooseRelativeCoapp: { labelOne, labelTwo } } = useMainApplicantMapingValues();

  //instance id
  // const loginRegState = useSelector((state: any) => state.loginReg);

  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);

  const existingCustomerValues = useSelector((state: any) => state.eligibilityContainer.existingCustomerValue)


  const dispatch = useDispatch()

  // let chooseCoApp = [
  //   { id: "parents", CoApplicantPerson: "Mother/Father" },
  //   { id: "children", CoApplicantPerson: "Son/Daughter" },
  //   { id: "siblings", CoApplicantPerson: "Brother/Sister" },
  //   { id: "nephew", CoApplicantPerson: "Son-in-Law/Daughter-in-Law" },
  // ];

  const coApplicantPersonCard = (value: any) => {
    console.log(value)
    //co app value
    // processVariableUpdate(loginRegState.instanceID, "CoApplicantPerson", value.CoApplicantPerson, loginRegState.data);
    dispatch(mainApplicantProcessVarList('CoApplicantPerson', value.value, 'String'))
    dispatch(mainApplicantProcessVarList('CoApplicantPersonValue', value.lable, 'String'))
    dispatch(mdmMapping({ emailType: { value: value.label, code: value.value } }))



    if (value) {
      if (existingCustomerValues) history.push("/mainApplicant/uploadAdharAndPan");
      else return history.push("/mainApplicant/documentLists");
    }
  };
  return (
    <div className="md-height sm-mobileView">
      <Field
        name={"CoApplicantPerson"}
        type={"text"}

        component={SelectCardItem}
        labelOne={labelOne ? labelOne : ""}
        labelTwo={labelTwo ? labelTwo : ''}
        sizeCard={"lg-card"}
        data={chooseCoApp}
        dataName={"label"}
        callbackFun={coApplicantPersonCard}
      />
    </div>
  );
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    buttonControlState: (backBtn: boolean, statusRng: any, nextBtn: boolean) =>
      dispatch(containerStatus(backBtn, statusRng, nextBtn)),
  };
};

export default connect(null, mapDispatchToProps)(ChooseCoApplicant);
