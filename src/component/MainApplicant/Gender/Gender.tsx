import React, { Fragment, useEffect, useState } from "react";
import SelectCardItem from "../../Helper/selectCardItem/SelectCardItem";
import { Field, getFormValues } from "redux-form";
import { connect, useDispatch } from "react-redux";
import { containerStatus, mdmMapping } from '../../../store/actions/EligibilityCheck';
import { useMainApplicantMapingValues } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import { useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { getMdmDatas } from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import { mainApplicantProcessVarList } from "../../../store/actions/mainApplicantActionCreator";

interface Props {
  formValue: any;
  getInstanceId: string | any;
  bottonControlState: any;
}

const Gender = ({ formValue, getInstanceId, bottonControlState }: Props) => {

  //maping values and labels
  let { genderlabels: { labelOne, labelTwo } } = useMainApplicantMapingValues();
  const [genderMaping_values, setGenderMaping_values] = useState<Array<{ label: string, value: string }>>([])

  //set current path in redux store
  let location = useLocation();
  const dispatch = useDispatch();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);

  let [DefaultValue, setDefaultValue] = useState<any>();
  useEffect(() => {

    bottonControlState(true, 29, false)

    if (formValue.mainApplicant.gender?.value) bottonControlState(true, 29, true)

    getMdmDatas({ name: 'a8Gender', query_type: 'GENDER' }).then(resp => {
      setGenderMaping_values(resp)
    }).catch(e => console.log(e))



    if (formValue.mainApplicant?.adharCard?.valueInfo?.gender) {
      setDefaultValue((previousState: any) => {
        if (previousState !== formValue.mainApplicant.adharCard.valueInfo.gender) return formValue.mainApplicant.adharCard.valueInfo.gender;

      });
    } else {
      setDefaultValue("");
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formValue.mainApplicant.gender?.value]);

  return (
    <Fragment>
      <div className="md-height sm-mobileView" style={{ marginRight: "-65px" }}>
        <Field
          labelOne={labelTwo ? labelTwo : ""}
          labelTwo={labelOne ? labelOne : ""}
          name={"gender"}
          sizeCard={"xs-card"}
          data={genderMaping_values}
          dataName={"label"}
          component={SelectCardItem}
          leftAlign={"leftAlign"}
          callbackFun={(val: any) => {
            dispatch(mdmMapping({gender:{value:val.label,code:val.value}}))
            dispatch(mainApplicantProcessVarList('genderValue', val.label, 'String'))
          }
          }
          defaultValues={DefaultValue ? DefaultValue : ""}
        />
      </div>
    </Fragment>
  );
};

const mapStateToProps = (state: any) => {
  return {
    formValue: getFormValues("mainApplicant")(state),
    getInstanceId: state.loginReg.instanceID,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    bottonControlState: (backBtn: any, statusRng: any, nextBtn: any) =>
      dispatch(containerStatus(backBtn, statusRng, nextBtn)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Gender);
