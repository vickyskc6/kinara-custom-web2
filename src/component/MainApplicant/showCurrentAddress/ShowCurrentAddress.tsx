import React, { useEffect, useState } from "react";
import SelectCardItem from "../../Helper/selectCardItem/SelectCardItem";
import SingleExitCard from "../../Helper/ExitAlertCart/singleExitCard";
import ModalWindow from "../../../Modal/Moda";
import "./showCurrentAddress.css";
import { connect, useDispatch } from "react-redux";
import { Field, getFormValues } from "redux-form";
import { containerStatus } from "../../../store/actions/EligibilityCheck";
import {
  aadharBasedAddressProof,
  highMakDataHandler,
  mainApplicantProcessVarList,
} from "../../../store/actions/mainApplicantActionCreator";
import { isYourCurrentAddress } from "../../../mapingValue/mapingValue";
// import { addressProcessVarUpdateHandler } from "../PutRequestForMainApplicant/PutRequestForMainApplicant";

import { useHistory, useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import { countryCode } from "../../Helper/stateCodeConverter/stateCodeConverter";
import { useAdressCardString, useMainApplicantMapingValues } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { customeGet } from "../PutRequestForMainApplicant/PutRequestForMainApplicant";
// import { currentAadharaAddrHandler } from "../PutRequestForMainApplicant/PutRequestForMainApplicant";
// import { processVariableUpdate } from "../../BusinessDetails/businessDetailsServices/BusinessDetailsServices";

interface Props {
  getStateCityVal: any;
  getAdharAddress: any;
  buttonContainerState: any;
  aadharBasedAddress: any;
  loginRegFormVal: any;
  eligibilityCheckValue: any;
  hightMarkStoreRedux: any;
}

const ShowCurrentAddress = ({
  getStateCityVal,
  getAdharAddress,
  buttonContainerState,
  aadharBasedAddress,
  loginRegFormVal,
  eligibilityCheckValue,
  hightMarkStoreRedux,
}: Props) => {

  // let { instanceID } = loginRegFormVal;
  // let { address } = getAdharAddress.mainApplicant.adharCard.valueInfo;

  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);

  //language sttring
  let { isthisCurrentResiAddress: { labelOne, labelTwo } } = useMainApplicantMapingValues()
  let { incompleteAddOne, incompleteAddTwo } = useAdressCardString()

  //modal state

  const [openModal, setopenModal] = useState(false);

  let history = useHistory();


  //dispatch 
  const dispatch = useDispatch()

  //adhar another 
  const ovtFlow = currenPath.includes('showOvdCurrentAddress') ? true : false;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [variavleName, setvariavleName] = useState({
    isCurrentAddr: !ovtFlow ? 'Applicant_aadhaarAddrMatch' : 'Applicant_IdAddrCurrentMatch',
    addrType: !ovtFlow ? 'aadhaar' : 'ovdId'
  });

  let anotherAadharAddress = !ovtFlow && getAdharAddress.mainApplicant && getAdharAddress.mainApplicant["aadharCardAnotherSide"];

  //based on pincode value
  let { state, district, division /*  taluk, region, */ } = getStateCityVal.address ? getStateCityVal.address : { state: '', district: '', division: '' };




  // const anotherAadharValues = currentAadharaAddrHandler(anotherAadharAddress,address);
  const dynamicName = [
    `Applicant_${variavleName.addrType}_AddrHNo`,
    `Applicant_${variavleName.addrType}_AddrLine_1`,
    `Applicant_${variavleName.addrType}_AddrLine_2`,
    `Applicant_${variavleName.addrType}_AddrStreet`,
    `Applicant_${variavleName.addrType}_AddrLandMark`,
    `Applicant_${variavleName.addrType}_AddrPincode`,
    `Applicant_${variavleName.addrType}_AddrLocality`]
  const {
    [dynamicName[0]]: { value: houseNumber },
    [dynamicName[1]]: { value: line1 },
    [dynamicName[2]]: { value: line2 },
    [dynamicName[3]]: { value: street },
    [dynamicName[4]]: { value: landMark },
    [dynamicName[5]]: { value: pin },
    [dynamicName[6]]: { value: locality } } = getAdharAddress.mainApplicant
  // let { houseNumber, street, pin, line1, line2 } = anotherAadharValues;
  // if(!anotherAadharValues.pin) anotherAadharValues.pin=getAdharAddress.mainApplicant.Applicant_aadharPincode.value

  let isValidPage = customeGet(getAdharAddress, `mainApplicant.${variavleName.isCurrentAddr}.value`, null) ? true : false;

  useCustomeButtonControls(true, 55, isValidPage);

  function aadharAddressUpdateProcVal(addType: any) {
    const aadharBasedAddressVal = {
      [`Applicant_${addType}_AddrHNo`]: {
        value: houseNumber ? houseNumber : 'Not available',
        type: "string",
        valueInfo: {},
      },
      [`Applicant_${addType}_AddrLine_1`]: {
        value: line1 ? line1 : 'Not available',
        type: "string",
        valueInfo: {},
      },
      [`Applicant_${addType}_AddrLine_2`]: {
        value: line2 ? line2 : 'Not available',
        type: "string",
        valueInfo: {},
      },
      [`Applicant_${addType}_AddrLocality`]: {
        value: locality ? locality : division ? division : 'Not available',
        type: "string",
        valueInfo: {},
      },
      [`Applicant_${addType}_AddrStreet`]: {
        value: street ? street : line1 ? line1 : 'Not available',
        type: "string",
        valueInfo: {},
      },
      [`Applicant_${addType}_AddrLandMark`]: {
        value: landMark ? landMark : 'Not available',
        type: "string",
        valueInfo: {},
      },
      [`Applicant_${addType}_AddrPincode`]: {
        value: pin ? pin : 'Not available',
        type: "string",
        valueInfo: {},
      },
      [`Applicant_${addType}_AddrDistrict`]: {
        value: district ? district : 'Not available',
        type: "string",
        valueInfo: {},
      },
      [`Applicant_${addType}_AddrState`]: {
        value: state ? state : 'Not available',
        type: "string",
        valueInfo: {},
      },
      [`Applicant_${addType}_AddrCity`]: {
        value: district ? district : 'Not available',
        type: "string",
        valueInfo: {},
      },
    };
    //store address in process varibales this values got from pincode and aadhar card
    if (addType === 'aadhaar') aadharBasedAddress(aadharBasedAddressVal);
    if (addType === 'ovdId') aadharBasedAddress(aadharBasedAddressVal);

    //update process varibles on all fields
    // addressProcessVarUpdateHandler(aadharBasedAddressVal, instanceID);
    let changeAddress: { [x: string]: { value: any; type: string; valueInfo: {}; }; } = {
      ...aadharBasedAddressVal,
      [`Applicant_${addType}_AddrState`]: {
        value: countryCode(state),
        type: "string",
        valueInfo: {},
      }
    }
    Object.keys(changeAddress).map((aadharVariables: any) => {
      return dispatch(mainApplicantProcessVarList(aadharVariables, changeAddress[aadharVariables]))

    })
  }


  useEffect(() => {


    if (
      getAdharAddress.mainApplicant &&
      getAdharAddress.mainApplicant[variavleName.isCurrentAddr] &&
      getAdharAddress.mainApplicant[variavleName.isCurrentAddr].value === "No"
    ) {
      aadharAddressUpdateProcVal(variavleName.addrType);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getAdharAddress && getAdharAddress.mainApplicant && getAdharAddress.mainApplicant.Applicant_aadhaarAddrMatch,]);

  
  //address is incomplete if user click is current address is aadhar address ok then call this function

  function incorrectAddressHandlerModal(data: any) {
    aadharAddressUpdateProcVal(variavleName.addrType);
    dispatch(mainApplicantProcessVarList(variavleName.isCurrentAddr, data.id.toUpperCase(), 'String'))

    if (data.id === "yes" && (!houseNumber || !street || !pin || !line1 || !line2)) {
      
      if (getAdharAddress.mainApplicant.gender && getAdharAddress.mainApplicant.gender.value !== undefined){
        let genderVal = getAdharAddress.mainApplicant.gender['value'];
        if(['male','female'].includes(genderVal.toLowerCase()))genderVal = genderVal.toLowerCase() === 'male'?'GN001':'GN002';
        dispatch(mainApplicantProcessVarList("gender",genderVal, 'String'))
      }

      setopenModal(true);
    } else if (data.id === "yes") { aadharAddressUpdateProcVal('Resi') }

  }

  const typeYourAddressPageRedirect = () => {
    history.push("/mainApplicant/curentResitentAddress");
    setopenModal(false);
  };

  return (
    <>
      <div className="md-height sm-mobileView" style={{ marginLeft: '5%' }}>
        <div className="currentAddress_label">
          <p>{labelOne}</p>
          <p>{labelTwo}</p>
        </div>
        <div className={'showAddressDetails'}>
          <p>{houseNumber}</p>
          <p>{line1}</p>
          <p>{line2}</p>
          <p>{street}</p>
          <p>{landMark}</p>
          <p>{locality}</p>
          <p>{division !== "NA" ? division : ""}</p>
          <p>{district}</p>
          <p>{state}</p>
          <span>pin {pin}</span>
        </div>
        <div className="showAddress_Button">
          <Field
            name={variavleName.isCurrentAddr}
            component={SelectCardItem}
            sizeCard={"xxs-card"}
            data={isYourCurrentAddress}
            dataName={"select"}
            centerAlignCard={"centerAlign"}
            callbackFun={incorrectAddressHandlerModal}
          />
          {((!getAdharAddress.mainApplicant.gender || !getAdharAddress.mainApplicant.gender.value)) &&
            <Field
              name="gender"
              component={updateGenderHandler}
              dValue={getAdharAddress.mainApplicant}
              anotherAadharAddress={anotherAadharAddress}
            />
          }
        </div>
      </div>
      {openModal === true ? (
        <ModalWindow closeModal={() => setopenModal(false)} spinner={""}>
          {
            <SingleExitCard
              closeCard={typeYourAddressPageRedirect}
              msgOne={"ADDRESS INCOMPLETE"}
              msgTwo={incompleteAddOne}
              msgThree={incompleteAddTwo}
            />
          }
        </ModalWindow>
      ) : (
        ""
      )}
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    getStateCityVal: state.mainApplicant,
    getAdharAddress: getFormValues("mainApplicant")(state),
    eligibilityCheckValue: getFormValues("eligibilityCheck")(state),
    loginRegFormVal: state.loginReg,
  };
};

const mapDistpatchToPprops = (dispatch: any) => {
  return {
    buttonContainerState: (backBtn: boolean, statusRng: number, nextBtn: boolean) =>
      dispatch(containerStatus(backBtn, statusRng, nextBtn)),
    aadharBasedAddress: (aadharBasedAddress: any) =>
      dispatch(aadharBasedAddressProof(aadharBasedAddress)),
    hightMarkStoreRedux: (data: any) => dispatch(highMakDataHandler(data)),
  };
};
export default connect(mapStateToProps, mapDistpatchToPprops)(ShowCurrentAddress);

function updateGenderHandler({ input, meta, dValue, anotherAadharAddress }: any) {
  let gender = anotherAadharAddress && anotherAadharAddress.valueInfo.gender
    ? anotherAadharAddress.valueInfo.gender
    : dValue.adharCard.valueInfo.gender;
  let { onChange } = input;
  onChange((prev: any) => {
    return {
      value: gender,
      type: "String",
      valueInfo: { source: "get this value from aadharCard" },
    };
  });
  return <></>;
}