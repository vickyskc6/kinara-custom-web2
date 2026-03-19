import React, { useContext, useEffect } from "react";
import Uploader from "../../Helper/Uploader/Uploader";
import { Field, getFormValues } from "redux-form";
import { useCoApplicantLabels, useMainApplicantMapingValues } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import {
  // checkDuplicateValuesForPanAndAdhar,
  useCustomeButtonControls,
} from "../../../customeHooks/buttonControls/buttonControls";
import { connect, useSelector } from "react-redux";
import { GetcityStateNameBasedOnPinNumber } from "../../MainApplicant/getStatecityBasedOnpinNumber/getStatecityBasedOnpinNumber";
import { aadharPinBasedAddress } from "../../../store/actions/coApplicantActionCreator";
import { useHistory, useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { languageStringSet } from "../putRequestForCoApplicant/putRequestForCoApplicant";
import DoNotHave from "../../Helper/Button/DoNotHave";
import { customeGet, rejectAppWhenDocNotHave } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import CoAppContext from "../../../Context/CoAppContext";

interface Props {
  isMandatory: any;
  getStateCityAdharPinBased: any;
  existingFlow?: boolean;
  loanType?: string;
}

const CoApplicantAadharAndPan = ({
  isMandatory,
  getStateCityAdharPinBased,
  existingFlow,loanType
}: Props) => {
  //get form values

  //set current path in redux store
  let location = useLocation();
  const history = useHistory()
  let currenPath = location.pathname;

  const context = useContext(CoAppContext)
  const { coAppCnt, currentCoAppCount, pageHeading,isFamilyLapFlow } = context;
  useWebLastAccessScreen(currenPath, currentCoAppCount);


  const coApplicantStateVal: any = useSelector((state: any) => getFormValues("coApplicant")(state));
  const coApplicant = useSelector((state: any) => state.coApplicant);
  const eligibility = useSelector((state: any) => state.eligibilityContainer);
  const isPanAvail = coApplicantStateVal && coApplicantStateVal.coApplicant && coApplicantStateVal.coApplicant && coApplicantStateVal.coApplicant[`${currentCoAppCount}_panCardNumber`]?.value ? true : false;
  const loginReg = useSelector((state: any) => state.loginReg)
  let isExistingValues = useSelector((state: any) => state.mainApplicant);
  let exitingValues = isExistingValues.duplicateVal;
  let existingDocsValues = Object.values(exitingValues)
  const existAdharAvail = customeGet(coApplicant, `coAppProcessVarList.${currentCoAppCount}.${currentCoAppCount}_aadhaarAvailable.value`, null);
  const panCardAvail = customeGet(coApplicant, `coAppProcessVarList.${currentCoAppCount}.${currentCoAppCount}_panCardNumber.value`, null);
  let isValidExistCust = customeGet(eligibility, `existingCustomerValue.coApplicantDetails`, null)
  isValidExistCust = isValidExistCust && isValidExistCust[coApplicant.coAppCount - 1] && isValidExistCust[coApplicant.coAppCount - 1].hasOwnProperty('mobileNumber') ? true : false;
  //button comtrols
  // const [buttonEnabled, setbuttonEnabled] = useState(false);

  //language strings
  let { idProof: { aadharCard: aadharCardStrings, panCard: pancardStrings } } = useCoApplicantLabels();
  const { aadharImg } = useMainApplicantMapingValues()
  let aadharCardLabels = languageStringSet(pageHeading, aadharCardStrings.coApp, aadharCardStrings.partnership, aadharCardStrings.pvtltd, coAppCnt)
  let panCardlabels = languageStringSet(pageHeading, pancardStrings.coApp, pancardStrings.partnership, pancardStrings.pvtltd, coAppCnt)
  //   coApp
  // pvtltd
  // partnership
  const parserType = existAdharAvail !== 'YES' || !existAdharAvail ? true : false;

  let aadharAvailable = customeGet(coApplicantStateVal, `coApplicant.${currentCoAppCount}_aadharVar.valueInfo.address.pin`, null);
  aadharAvailable = aadharAvailable ? true : false


  let isValid = false;
  let panprocessVar = `${currentCoAppCount}_panCardVar`;
  const aadharprocVar = `${currentCoAppCount}_aadharVar`;
  let panStatus = customeGet(coApplicantStateVal, `coApplicant.${panprocessVar}`, null) ? true : false;
  let adharStatus = customeGet(coApplicantStateVal, `coApplicant.${aadharprocVar}`, null) ? true : false;
  if (isMandatory && !isFamilyLapFlow) {
    isValid = panStatus;
    if (parserType && isValidExistCust && !adharStatus) isValid = false;
    if (isValidExistCust && panCardAvail) isValid = true;
  } else {
    if (parserType) {
      if (!currentCoAppCount.includes('CoApp_Family') && !isFamilyLapFlow) {
        if (panStatus) isValid = true;
        else isValid = false;
      } else if (panStatus || currentCoAppCount.includes('CoApp_Family') || isFamilyLapFlow) isValid = true;
    } else if (existingDocsValues) isValid = true
    else isValid = true;

  }


  useCustomeButtonControls(true, 54, isValid);



  useEffect(() => {
    const upDateCityState = async (pin: any) => {
      //call pincod api to get division
      let resp = await GetcityStateNameBasedOnPinNumber(pin);
      let { division, region, taluk, district, state }: any = resp;
      let aadharCardName = `${currentCoAppCount}_aadharVar`;
      //store values to redux
      getStateCityAdharPinBased({ division, region, taluk, district, state }, aadharCardName);
    };

    if (aadharAvailable && !aadharAvailable) {
      let pin = coApplicantStateVal["coApplicant"][`${currentCoAppCount}_aadharVar`]["valueInfo"]?.address?.pin;
      upDateCityState(pin);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aadharAvailable]);

  async function documentDontHave() {
    const businessName = eligibility.processVariableUpdateList ? eligibility.processVariableUpdateList.eligibile_BusinessName.value : ''
    await rejectAppWhenDocNotHave('doNotHave', 'coApplicant pancard not available', "Co-Applicant Screening Inputs", loginReg, businessName, history);

  }
  const findAadharType = customeGet(coApplicantStateVal, `coApplicant.${currentCoAppCount}_aadharVar.type`, null);
  return (
    <div className="md-height sm-mobileView">
      {/* <div className={!isPanAvail && existingFlow ? 'disPlayNone' : ''}> */}


      <Field
        name={panprocessVar}
        type={!isValidExistCust ? "panCard" : 'withoutParser'}
        component={Uploader}
        labelOne={panCardlabels ? panCardlabels.labelOne : ""}
        labelTwo={panCardlabels ? panCardlabels.labelTwo : ''}
        size={"md-box"}
        existingDocsValues={existingDocsValues}
      />
      {/* </div> */}
      {(!isValid || (isValidExistCust && !isPanAvail && !panStatus && (currentCoAppCount !== 'CoApp_Family' && !isFamilyLapFlow))) && <div style={{ marginRight: '18%' }}>
        <DoNotHave callBack={documentDontHave} name='coApplicant_isPanAvailable' size='xxs-card' align={true} />
      </div>
      }
      <Field
        name={`${currentCoAppCount}_aadharVar`}
        type={parserType || !isValidExistCust ? "adharCard" : 'withoutParser'}
        component={Uploader}
        labelOne={aadharCardLabels ? aadharCardLabels.labelOne : ''}
        labelTwo={aadharCardLabels ? aadharCardLabels.labelTwo : ""}
        size={existingFlow && !isPanAvail ? 'md-box' : "md-box"}
        aadharSide={false}
        existingDocsValues={existingDocsValues}
      />
      <span className="aadhar_sideMsg" style={{ fontSize: '18px', marginLeft: '-15%' }}>

        {findAadharType ? findAadharType.includes('front') || isValidExistCust ? aadharImg.aadhaarFront : aadharImg.aadharBack : aadharImg.aadhaarFront}</span>

    </div>
  );
};

const mapDisPatchToProps = (dispatch: any) => {
  return {
    getStateCityAdharPinBased: (address: any, procVarName: any) =>
      dispatch(aadharPinBasedAddress(address, procVarName))
  };
};

export default connect(null, mapDisPatchToProps)(CoApplicantAadharAndPan);
