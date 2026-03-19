import React, { useCallback, useContext, useEffect, useRef, useState } from "react";
import { Field, getFormSyncErrors, getFormValues } from "redux-form";
import './CoAppAddress.css'
import { Checkbox } from 'antd';
import {
  combinedLabel,
  TextBox,
  DashedInputField,
  BusinessTypeHandler,
} from "../../Helper/form/antdRf/antdRF";
import {
  required,
  minLength4,
  minLength6,
  minLength2,
} from "../../Helper/form/Validation/Validate";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import { useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { connect, useDispatch, useSelector } from "react-redux";
import { getLocalityHandler } from "../../../customeHooks/getLocalityBasedOnPinCode/getLocalityBasedOnPinCard";
import { coApplicantExistingCustomer, currentResiAddressPinBased } from "../../../store/actions/coApplicantActionCreator";
import { useCoApplicantLabels, useCurrentResiAddress } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { getIdProofBasedAddr, languageStringSet } from "../putRequestForCoApplicant/putRequestForCoApplicant";
import { isMobileDevice, sectionpopulatore } from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import CoAppContext from "../../../Context/CoAppContext";

interface Props {
  currentResiAddressBasedOnPin: any
  props: any;
}

const CoApplicantTypeCurrendAddress = ({ currentResiAddressBasedOnPin, props }: Props) => {

  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  const addrType = currenPath.includes('Ovd') ? 'ovdId' : 'Resi';

  const context = useContext(CoAppContext)
  const { coAppCnt, currentCoAppCount, pageHeading } = context;
  useWebLastAccessScreen(currenPath, currentCoAppCount);
  let formSectionFieldNames = [
    `${currentCoAppCount}_${addrType}_AddrHNo`,
    `${currentCoAppCount}_${addrType}_AddrLine_1`,
    `${currentCoAppCount}_${addrType}_AddrLine_2`,
    `${currentCoAppCount}_${addrType}_AddrLandMark`,
    `${currentCoAppCount}_${addrType}_AddrPincode`,
    `${currentCoAppCount}_${addrType}_AddrLocality`,
    `${currentCoAppCount}_${addrType}_AddrStreet`
  ];



  const formSyncError: any = useSelector((state: any) => getFormSyncErrors("coApplicant")(state));
  const coApplicantForm: any = useSelector((state: any) => getFormValues("coApplicant")(state));
  const ApplicantForm: any = useSelector((state: any) => state.mainApplicant);
  const coApplicantProc: any = useSelector((state: any) => state.coApplicant);
  const isMobile = isMobileDevice();
  const [checkAddressType, setcheckAddressType] = useState(false);
  const [Iaccept, setIaccept] = useState(false);

  const dispatch = useDispatch()

  const coAppform = coApplicantForm.coApplicant;

  useEffect(() => {
    const {mainApplicantProcessVarList:{businessRegistered:{value}}} = ApplicantForm;
    const isFamilyLapFlow = (value === "Single Person Company" || value === "Proprietorship" || value === 'Proprietorship / One Person Company') 
    if ((currentCoAppCount === 'CoApp_Family' || isFamilyLapFlow) && currenPath !== '/coApplicant/applicantCoApplicantAddrrAreSame' && coAppform && !coAppform[`${currentCoAppCount}_panCardVar`] && coAppform[`${currentCoAppCount}_otherIdProof`]) {
      const idProof = coAppform[`${currentCoAppCount}_otherIdProof`].value;

      const addVal: any = getIdProofBasedAddr(coAppform, idProof);
      let sectionData: any = {};
      const typeValInfo = {
        type: 'String', valueInfo: {},
      }
      formSectionFieldNames.map((variable: string) => {
        if (variable.includes('HNo') && addVal.houseNumber) sectionData[variable] = { ...typeValInfo, value: addVal.houseNumber }
        if (variable.includes('Line_1') && addVal.line1) sectionData[variable] = { ...typeValInfo, value: addVal.line1 }
        if (variable.includes('Line_2') && addVal.line2) sectionData[variable] = { ...typeValInfo, value: addVal.line2 }
        if (variable.includes('Pincode') && addVal.pin) sectionData[variable] = { ...typeValInfo, value: addVal.pin }
        if (variable.includes('Street') && addVal.street) sectionData[variable] = { ...typeValInfo, value: addVal.street }
        return null;
      })

      if (Object.keys(sectionData).length > 1 && !CurretnLocality.length) sectionpopulatore('coApplicant', sectionData, props)
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  let { typeCoAppAdd: { coApp, pvtltd, partnership } } = useCoApplicantLabels();
  let languageStrings = languageStringSet(pageHeading, coApp, partnership, pvtltd, coAppCnt)

  let { houseNo, adressLine, landMark, street, pinCode, locality } = useCurrentResiAddress()


  const refElement = useRef<any>()

  const selectedValueHandler = useCallback((element: any) => {
    if (element !== null) element.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, []);


  let Errors: any;
  if (formSyncError.hasOwnProperty("coApplicant")) {
    let key = Object.keys(formSyncError.coApplicant);
    Errors = key.some((value: any, index: any) =>
      formSectionFieldNames.includes(value)
    );
  }


  const [CurretnLocality, setCurretnLocality] = useState<any>([]);
  const [isValidData, setisValidData] = useState<any>([]);

  let isValidPage = Errors !== true && CurretnLocality.length ? true : false;
  useCustomeButtonControls(true, 54, isValidPage);


  useEffect(() => {
    if (coApplicantForm.coApplicant) {
      let coAppPinVal = coApplicantForm.coApplicant[`${currentCoAppCount}_${addrType}_AddrPincode`];
      if (location.pathname === '/coApplicant/applicantCoApplicantAddrrAreSame' && !Iaccept) coAppPinVal = ''
      if (coAppPinVal && coAppPinVal?.value.toString().length === 6) {
        const getLocality = async () => {
          let pincode: any = coAppPinVal?.value;
          let response = await getLocalityHandler(pincode);
          if (response !== false) setCurretnLocality(response);
          else setEmptyState();
        };
        getLocality();
      } else setEmptyState()
    }
    // }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coApplicantForm.coApplicant &&
    coApplicantForm.coApplicant[`${currentCoAppCount}_${addrType}_AddrPincode`]?.value,
  ]);
  function setEmptyState() {
    setCurretnLocality([]);
    setisValidData([]);
  }


  // dropDown lists
  useEffect(() => {
    if (CurretnLocality && CurretnLocality.length) {
      // eslint-disable-next-line array-callback-return
      let valGetting = CurretnLocality.map((item: any, index: any) => {
        if (item.division !== 'NA') return item.division;
      });
      setisValidData((prevVal: any) => valGetting);
    }
  }, [CurretnLocality, setisValidData]);

  useEffect(() => {
    if (isValidPage === true && CurretnLocality.length) {
      let { district, state } = CurretnLocality[0];
      let localityVal = coApplicantForm.coApplicant[`${currentCoAppCount}_${addrType}_AddrLocality`];
      let currentResiAddress = {
        district: { type: "string", value: district, valueInfo: {} },
        state: { type: "string", value: state, valueInfo: {} },
        localityVal
      }
      currentResiAddressBasedOnPin(currentResiAddress, currentCoAppCount)
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isValidPage && CurretnLocality.length])



  useEffect(() => {
    if (currenPath === '/coApplicant/applicantCoApplicantAddrrAreSame') {
      if (coApplicantProc && coApplicantProc.coAppProcessVarList && coApplicantProc.coAppProcessVarList[currentCoAppCount][`${currentCoAppCount}_applicantAddrAcknowledged`]) {
        setIaccept(true);
        setTimeout(() => {
          updateMainAppAddToCoApp()
        }, 500);
      }
      setisValidData([]);
      [...formSectionFieldNames, `${currentCoAppCount}_${addrType}_AddrPincode`].map((variable) => {
        return sectionpopulatore('coApplicant', { [variable]: { value: '', valueInfo: { existingCustoVal: false }, type: 'string' } }, props)

      })
      setcheckAddressType(true)
    } else
      return () => setcheckAddressType(false)

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currenPath]);


  const updateApplicantAddToCoApp = (e: any) => {
    setIaccept(true);
    dispatch(coApplicantExistingCustomer(`${currentCoAppCount}_applicantAddrAcknowledged`, true, "Boolean", currentCoAppCount));


    if (e.target.checked) {
      updateMainAppAddToCoApp()
    }
  }

  function updateMainAppAddToCoApp() {
    const variables = Object.keys(ApplicantForm.mainApplicantProcessVarList).filter(filterVal => filterVal.includes('Applicant_Resi')).map((value, index) => {
      const variableName = value.replace('Applicant', currentCoAppCount);
      const values: any = ApplicantForm.mainApplicantProcessVarList[value];
      values.valueInfo.existingCustoVal = true;
      return { [variableName]: { ...values } }
    })
    if (variables.length) variables.map(value => sectionpopulatore('coApplicant', { ...value }, props))

  }

  function coAppAddrField(varName: string, type: string, labels: string, validate: any, min = 2, max = 7, defVal?: any) {
    return (<Field
      name={varName}
      component={type === 'text' ? TextBox : type === 'drop' ? BusinessTypeHandler : DashedInputField}
      type={type}
      label={labels}
      placeholder={type === 'pincode' ? '------' : "Type here"}
      labelType={"single"}
      validate={validate}
      minLength={min}
      maxLength={max}
      businessData={defVal && defVal}
      isBgColor={false}
    />)
  }
  const validateTwo = [required, minLength2]
  const validateFour = [required, minLength4]
  const validateSix = [required, minLength6]
  return (
    <>
      <div className={`md-height sm-mobileView ${isMobile ? '' : 'resiAddress'}`} style={{ marginLeft: '5%' }}>
        {checkAddressType && <Checkbox checked={Iaccept} disabled={Iaccept} onChange={updateApplicantAddToCoApp} className={'typeAddrcheckBox'}>
          By clicking on this ,I confirm that I have read and acknowledged Declaration of applicant  Address proof for co applicant
        </Checkbox>}
        {!checkAddressType && <div style={{ height: "100px", marginBottom: "2%" }}>
          {combinedLabel(
            languageStrings ? languageStrings.labelOne : '',
            languageStrings ? languageStrings.labelTwo : ""
          )}
        </div>}
        {coAppAddrField(`${currentCoAppCount}_${addrType}_AddrHNo`, 'text', houseNo, validateTwo, 2, 10)}
        {coAppAddrField(`${currentCoAppCount}_${addrType}_AddrLine_1`, 'text', `${adressLine} 1:`, validateFour, 4, 20)}
        {coAppAddrField(`${currentCoAppCount}_${addrType}_AddrLine_2`, 'text', `${adressLine} 2:`, validateFour, 4, 20)}
        {coAppAddrField(`${currentCoAppCount}_${addrType}_AddrStreet`, 'text', street, validateFour, 4, 20)}
        {coAppAddrField(`${currentCoAppCount}_${addrType}_AddrLandMark`, 'text', landMark, validateFour, 4, 20)}
        {coAppAddrField(`${currentCoAppCount}_${addrType}_AddrPincode`, 'pincode', pinCode, validateSix, 6, 6)}

        <div className="smallLabel">{locality}</div>
        {isValidData && (
          <div className='localityList' id={CurretnLocality.length > 0 ? 'isValidArr' : 'emptyArr'}
            ref={CurretnLocality.length ? selectedValueHandler : refElement}>
            {coAppAddrField(`${currentCoAppCount}_${addrType}_AddrLocality`, 'drop', pinCode, [required], 2, 20, isValidData)}
          </div>
        )}
      </div>
    </>
  );
};


const mapDisPatchToProps = (dispatch: any) => {
  return {
    currentResiAddressBasedOnPin: (resiAddress: any, procType: any) => dispatch(currentResiAddressPinBased(resiAddress, procType))
  }
}
export default connect(null, mapDisPatchToProps)(CoApplicantTypeCurrendAddress);
