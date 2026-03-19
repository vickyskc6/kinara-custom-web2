/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect } from "react";
import { Field } from "redux-form";
import Uploader from "../../Helper/Uploader/Uploader";
import { getFormValues, getFormSyncErrors } from "redux-form";
import { connect,  useSelector } from "react-redux";
import { required } from "../../Helper/form/Validation/Validate";
import { containerStatus } from "../../../store/actions/EligibilityCheck";
import {

  getAddressBasedOnPincode, 
} from "../../../store/actions/mainApplicantActionCreator";

import { useMainApplicantMapingValues } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { GetcityStateNameBasedOnPinNumber } from "../getStatecityBasedOnpinNumber/getStatecityBasedOnpinNumber";
import { useHistory, useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import {
  /* checkDuplicateValuesForPanAndAdhar, */ useCustomeButtonControls,
} from "../../../customeHooks/buttonControls/buttonControls";
import DoNotHave from "../../Helper/Button/DoNotHave";
import {  customeGet, rejectAppWhenDocNotHave } from "../PutRequestForMainApplicant/PutRequestForMainApplicant";

interface Props {
  formValues: any;
  syncError: any;
  buttonControlState: any;
  StateAndCityVal: (address: any) => void;
  loginRegState: any;
  docListType: any;
  setapiLoading?: any;
}

const UploadPanAdhar = ({
  syncError,
  formValues, docListType,
  buttonControlState,
  StateAndCityVal,
  loginRegState,
  setapiLoading
}: Props) => {
  const { mainApplicant } = formValues;
  // let { instanceID, data } = loginRegState;

  let isExistingValues = useSelector((state: any) => state.mainApplicant);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  let exitingValues = isExistingValues.duplicateVal;


  //set current path in redux store
  let location = useLocation();
  const history = useHistory()
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);

  //labels for multi languages
const eligibleBusinessName = useSelector((state:any) => state.eligibilityContainer)
  let { UploadYour, individualPanCard, aadharCard,aadharImg } = useMainApplicantMapingValues();

  
  const panImg = customeGet(mainApplicant,'panCardVar.valueInfo',null);
  const panNmber = customeGet(mainApplicant,'panCardNumber.value',null)
  let isValidsPage = (panImg || panNmber) ? true : false;

  // if (isValidsPage) panCardBasedPutRequest(mainApplicant.panCardVar);
  isValidsPage = docListType !== 'newFlow'?true:isValidsPage;
  useCustomeButtonControls(true, 29, isValidsPage);

  useEffect(() => {
    const upDateCityState = async (pin: any) => {
      //call pincod api to get division
      let resp = await GetcityStateNameBasedOnPinNumber(pin);
      let { division, region, taluk, district, state }: any = resp;

      //store values to redux
      StateAndCityVal({ division, region, taluk, district, state });
    };

    if (
      mainApplicant &&
      mainApplicant.adharCard &&
      mainApplicant.adharCard.valueInfo && mainApplicant.adharCard.valueInfo.address &&
      mainApplicant.adharCard.valueInfo.address.pin
    ) {
      let pin = mainApplicant.adharCard.valueInfo?.address?.pin;
      upDateCityState(pin);
    }
  }, [mainApplicant && mainApplicant.adharCard && mainApplicant.adharCard.valueInfo]);

  async function documentDontHanve() {
    setapiLoading(true);
    // dispatch(mainApplicantProcessVarList("Applicant_isPanAvailable", 'NO', "String"));
    // const rejectObj = rejectApplicationProcVar("Applicant Screening Inputs", { 'reject_reson': 'PanCard not available' ,"report_error_message":"Valid KYC document not provided"})
    // const updateResp = await allProcessVarUpdateHandler(loginRegState.instanceID, { ...rejectObj, Applicant_isPanAvailable: { value: "NO", type: 'string', valueInfo: {} } });
    const businessName = eligibleBusinessName&&eligibleBusinessName.processVariableUpdateList&&eligibleBusinessName.processVariableUpdateList.eligibile_BusinessName.value;
    // const submitForm = await formSubmitTastCompletionReq(loginRegState.data.id,'type',businessName,'eligibile_BusinessName')
    const extraPayload = {
      Applicant_isPanAvailable: {type:'String',valueInfo:{},value:'NO'}
    }
    const response = await rejectAppWhenDocNotHave('doNotHave','PanCard not available',"Applicant Screening Inputs",loginRegState,businessName,history,extraPayload)
    if(response)setapiLoading(false);
  }

const captureTempImg = !panImg && panNmber ? true:false;
  return (
    <div className="md-height sm-mobileView">
      <div className={docListType === 'newFlow' || isValidsPage? '' : 'disPlayNone'}>
        <Field
          name={captureTempImg ? "temppanCardVar":"panCardVar"}
          specificType={"mainApplicant"}
          type={captureTempImg ?'withoutParser': "panCard"}
          component={Uploader}
          labelOne={UploadYour === "Upload your" ? UploadYour : individualPanCard}
          labelTwo={UploadYour === "Upload your" ? individualPanCard : ""}
          validate={[required]}
          size={"md-box"}
          existingDocsValues={[]}
        />
        {!isValidsPage && <div style={{ marginRight: '18%' }}>
          <DoNotHave callBack={documentDontHanve} name='Applicant_isPanAvailable' size='xxs-card' align={true} />
        </div>
        }
      </div>
      <Field
        name="adharCard"
        type={"adharCard"}
        component={Uploader}
        labelOne={UploadYour === "Upload your" ? UploadYour : aadharCard}
        labelTwo={UploadYour === "Upload your" ? aadharCard : ''}
        size={docListType === 'newFlow' || isValidsPage ? "md-box" : ''}
        aadharSide={false}
        existingDocsValues={[]}
      />
      <span className="aadhar_sideMsg" style={{ fontSize: '18px', marginLeft: '-15%' }}>
        {mainApplicant && mainApplicant.adharCard && mainApplicant.adharCard['type'] ? mainApplicant.adharCard['type'].includes('front') ? aadharImg.aadhaarFront: aadharImg.aadharBack: aadharImg.aadhaarFront}
      </span>
    </div>
  );
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    buttonControlState: (backBtn: number, statusRng: any, nextBtn: boolean) =>
      dispatch(containerStatus(backBtn, statusRng, nextBtn)),
    StateAndCityVal: (address: any) => dispatch(getAddressBasedOnPincode(address))
  };
};

const mapStateToProps = (state: any) => {
  return {
    formValues: getFormValues("mainApplicant")(state),
    syncError: getFormSyncErrors("mainApplicant")(state),
    loginRegState: state.loginReg,
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(UploadPanAdhar);
