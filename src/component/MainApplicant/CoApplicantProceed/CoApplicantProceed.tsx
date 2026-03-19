import React, { useEffect } from "react";
import { connect, useDispatch, useSelector } from "react-redux";
import { Field } from "redux-form";
import SelectCardItem from "../../Helper/selectCardItem/SelectCardItem";
import "./coApplicantProcced.css";
import { containerStatus } from "../../../store/actions/EligibilityCheck";
import { useMainApplicantMapingValues } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { mainApplicantProcessVarList } from "../../../store/actions/mainApplicantActionCreator";
import { useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";

interface Props {
  history: any;
  buttonControlState: any;
  loginRegVal: any;
}

const CoApplicantProceed = ({
  history,
  buttonControlState,
  loginRegVal,
}: Props) => {
  useEffect(() => {
    buttonControlState(true, 15, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  //dispatch
  const dispatch = useDispatch();


  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath,'/mainApplicant/howManyPartnersYouHave');


  let { chooseCoApplicantLabel, chooseCoApplicantProceed } = useMainApplicantMapingValues();

  const existingCustomerValues = useSelector((state: any) => state.eligibilityContainer.existingCustomerValue)


  const coApplicantProceedCard = (selectedvalue: any) => {
    let value = selectedvalue.id;
    if (value === "ok") {
      dispatch(mainApplicantProcessVarList('ApplicantMarriedStatus', 'YES', 'String'))
      if (existingCustomerValues) {
        history.push("/mainApplicant/uploadAdharAndPan");
      } else {

        return history.push("/mainApplicant/documentLists");
      }
    } else if (value === "do_not_Have") {
      dispatch(mainApplicantProcessVarList('ApplicantMarriedStatus', 'NO', 'String'))

      return history.push("/mainApplicant/chooseCoApplicant");
    }
  };
  return (
    <div className="md-height sm-mobileView">
      <div className="coApp_label">
        <p>
          {chooseCoApplicantLabel.labelOne
            ? chooseCoApplicantLabel.labelOne
            : ""}
        </p>
        <p>
          {chooseCoApplicantLabel.labelTwo
            ? chooseCoApplicantLabel.labelTwo
            : " Your Husband or Wife will be listed as your Co-Applicant"}
        </p>
      </div>
      <div className="center-align-coloum">
        <Field
          name="co-applicant-proceed"
          type="text"
          component={SelectCardItem}
          data={chooseCoApplicantProceed}
          dataName={"coApplicant"}
          centerAlignCard={"centerAlign"}
          sizeCard={"xs-card"}
          callbackFun={coApplicantProceedCard}
        />
      </div>
    </div>
  );
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    buttonControlState: (backBtn: boolean, statusRng: any, nextBtn: boolean) =>
      dispatch(containerStatus(backBtn, statusRng, nextBtn)),
  };
};

const mapStateToProps = (state: any) => {
  return {
    loginRegVal: state.loginReg,
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(CoApplicantProceed);
