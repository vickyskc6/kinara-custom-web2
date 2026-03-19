
import React, { useContext, useState } from "react";
import { Field, getFormValues } from "redux-form";
import '../../MainApplicant/showCurrentAddress/showCurrentAddress.css'
import SelectCardItem from "../../Helper/selectCardItem/SelectCardItem";
import { isYourCurrentAddress } from "../../../mapingValue/mapingValue";
import { connect, useDispatch, useSelector } from "react-redux";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import { coApplicantAddressValuesUpdate, languageStringSet } from "../putRequestForCoApplicant/putRequestForCoApplicant";
import { aadhardFullAddress, coApplicantExistingCustomer, currentResiAddressPinBased } from "../../../store/actions/coApplicantActionCreator";
import SingleExitCard from "../../Helper/ExitAlertCart/singleExitCard";
import ModalWindow from "../../../Modal/Moda";
import { useHistory, useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { useAdressCardString, useCoApplicantLabels } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import CoAppContext from "../../../Context/CoAppContext";
import { customeGet, reduxPayload } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
// import { processVariableUpdate } from "../../BusinessDetails/businessDetailsServices/BusinessDetailsServices";

interface Props { aadharCardFullAddress: any }

const CoapplicantShowResidentAddress = ({ aadharCardFullAddress }: Props) => {
  //set current path in redux store
  const context = useContext(CoAppContext)
  const { coAppCnt, currentCoAppCount, pageHeading } = context;
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath, );

  let history = useHistory();

  const formValues: any = useSelector((state: any) => getFormValues("coApplicant")(state));

  //pinbased address getting from redux store

  const pinBasedAddress = useSelector((state: any) => state.coApplicant.aadharPinBasedDetails[`${currentCoAppCount}_aadharVar`]);

  //geting instance id

  const loginRegStateValues = useSelector((state: any) => state.loginReg);

  const [openModal, setopenModal] = useState(false);

  let coApplicantFormValues = formValues.coApplicant;

  //hooks dispatch
  const dispatch = useDispatch();

  //instance id and data got
  // const loginRegState = useSelector((state: any) => state.loginReg);

  //  let getCurrentAddress = formValues.coApplicant && formValues.coApplicant[`${currentCoAppCount}adharCard`] && formValues.coApplicant[`${currentCoAppCount}adharCard`]['value']

  //is ovd flow 
  const ovdPath = currenPath.includes('Ovd') ? true : false;
  const isOvdFlow = ovdPath ? 'ovdId' : 'aadhaar';
  const matchDetails = ovdPath ? '_IdAddrCurrentMatch' : '_aadhaarAddrMatch';

  let isValidPage = customeGet(formValues, `coApplicant.${currentCoAppCount}${matchDetails}.value`, null) ? true : false;

  useCustomeButtonControls(true, 50, isValidPage);

  //language string

  let { isCoAppCorrectAddress: { coApp, pvtltd, partnership } } = useCoApplicantLabels();
  let { incompleteAddOne, incompleteAddTwo } = useAdressCardString()
  let languageStrins = languageStringSet(pageHeading, coApp, partnership, pvtltd, coAppCnt)

  // update pin and anothe info
  // let basicAddressDetails: any = {};


  //pin based address
  //based on pincode value
  const variableDynamicName = [`${currentCoAppCount}-${isOvdFlow}_AddrHNo`,
  `${currentCoAppCount}_${isOvdFlow}_AddrLine_1`,
  `${currentCoAppCount}_${isOvdFlow}_AddrLine_2`,
  `${currentCoAppCount}_${isOvdFlow}_AddrStreet`,
  `${currentCoAppCount}_${isOvdFlow}_AddrLocality`,
  `${currentCoAppCount}_${isOvdFlow}_AddrPincode`,
  `${currentCoAppCount}_${isOvdFlow}_AddrLandMark`]
  let { state, district, division } = pinBasedAddress ? pinBasedAddress : "";
  let street: any, pin: any, line1: any, line2: any, houseNumber: any, landMark: any, locality: any;
  // eslint-disable-next-line array-callback-return
  variableDynamicName.map((variable: any) => {
    if (coApplicantFormValues[variable] && variable.includes('AddrHNo')) houseNumber = coApplicantFormValues[variable]['value']
    if (coApplicantFormValues[variable] && variable.includes('AddrLine_1')) line1 = coApplicantFormValues[variable]['value']
    if (coApplicantFormValues[variable] && variable.includes('AddrLine_2')) line2 = coApplicantFormValues[variable]['value']
    if (coApplicantFormValues[variable] && variable.includes('AddrStreet')) street = coApplicantFormValues[variable]['value']
    if (coApplicantFormValues[variable] && variable.includes('AddrLocality')) locality = coApplicantFormValues[variable]['value']
    if (coApplicantFormValues[variable] && variable.includes('AddrLandMark')) landMark = coApplicantFormValues[variable]['value']
    if (coApplicantFormValues[variable] && variable.includes('AddrPincode')) pin = coApplicantFormValues[variable]['value']
  });
  houseNumber = houseNumber || line1;
  const aadharAddressUpdate = async (addType: any) => {
    let aadharAddressValues = {
      coApplicant_AddrHNo: {
        value: houseNumber ? houseNumber : 'Not available',
        type: "string",
        valueInfo: {},
      },

      coApplicant_AddrLine_1: {
        value: line1 ? line1 : 'Not available',
        type: "string",
        valueInfo: {},
      },
      coApplicant_AddrLine_2: {
        value: line2 ? line2 : 'Not available',
        type: "string",
        valueInfo: {},
      },
      coApplicant_AddrLocality: {
        value: locality ? locality : division ? division : 'Not available',
        type: "string",
        valueInfo: {},
      },
      coApplicant_AddrStreet: {
        value: street ? street : line1 ? line1 : 'Not available',
        type: "string",
        valueInfo: {},
      },
      coApplicant_AddrLandMark: {
        value: landMark ? landMark : line2 ? line2 : 'Not available',
        type: "string",
        valueInfo: {},
      },
      coApplicant_AddrPincode: {
        value: pin ? pin : 'Not available',
        type: "string",
        valueInfo: {},
      },
      coApplicant_AddrDistrict: {
        value: district ? district : 'Not available',
        type: "string",
        valueInfo: {},
      },
      coApplicant_AddrState: {
        value: state ? state : 'Not available',
        type: "string",
        valueInfo: {},
      },
      coApplicant_AddrCity: {
        value: district ? district : 'Not available',
        type: "string",
        valueInfo: {},
      },
    };
    let instanceId = loginRegStateValues.instanceID;
    let baseName = `${currentCoAppCount}_${addType}`;

    //store address in redux

    if (!baseName.includes('Resi')) aadharCardFullAddress(aadharAddressValues, baseName);

    let resiAddUpdate: any = await coApplicantAddressValuesUpdate(aadharAddressValues, instanceId, baseName);
    return resiAddUpdate
    // dispatch(coApplicantExistingCustomer(false, resiAddUpdate, false, currentCoAppCount))
    // Object.keys(resiAddUpdate).map((proceVarName: any) => {
    //   return dispatch(coApplicantExistingCustomer(proceVarName, resiAddUpdate[proceVarName], 'false', currentCoAppCount))
    // })

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }

  async function incorrectAddressHandlerModal(data: any) {
    let aadharData = {}
    if (data.id === 'no') {
     const matchNoAddr=  await aadharAddressUpdate(isOvdFlow);
     dispatch(coApplicantExistingCustomer(false, matchNoAddr, false, currentCoAppCount))
    
    }
    let gender = formValues.coApplicant[`${currentCoAppCount}_gender`]['value']
    const aadharMatch = reduxPayload(`${currentCoAppCount}${matchDetails}`, data.id.toUpperCase(), 'String');
    
    if(['male','female'].includes(gender.toLowerCase())) gender = gender.toLowerCase() === 'male'?'GN001':'GN002';
    const genderVal = reduxPayload(`${currentCoAppCount}_gender`, gender.toUpperCase(), 'String')
    // dispatch(coApplicantExistingCustomer(`${currentCoAppCount}_aadhaarAddrMatch`, data.id.toUpperCase(), 'String', currentCoAppCount))
    // dispatch(coApplicantExistingCustomer(`${currentCoAppCount}_gender`, gender.toUpperCase(), 'String', currentCoAppCount))
    aadharData = { ...aadharMatch, ...genderVal }
    // dispatch(coApplicantExistingCustomer(false, {...aadharMatch,...genderVal}, false, currentCoAppCount))
    
    if (data.id === "yes" && (!street || !pin || !line1 || !line2 || !houseNumber || !landMark)) { setopenModal(true); aadharAddressUpdate('aadhaar'); return; }
    if (data.id === "yes") {
      const addrAdhar = await aadharAddressUpdate(isOvdFlow);
      const resiAddrAdhar = await aadharAddressUpdate('Resi');
      aadharData = { ...aadharData, ...addrAdhar, ...resiAddrAdhar }
      dispatch(currentResiAddressPinBased(pinBasedAddress, currentCoAppCount))
    }
    dispatch(coApplicantExistingCustomer(false, aadharData, false, currentCoAppCount))

  }

  const typeYourAddressPageRedirect = (): void => {
    history.push("/coApplicant/typeCoApplicantAddress");
    setopenModal(false);
  };

  const varName = currenPath.includes('Ovd') ? `${currentCoAppCount}_IdAddrCurrentMatch`: `${currentCoAppCount}_aadhaarAddrMatch` ;

  return (
    <>
      <div className="md-height">
        <div className="currentAddress_label">
          <p>{languageStrins ? languageStrins.labelOne : ''}</p>
          <p>{languageStrins ? languageStrins.labelTwo : ''}</p>
        </div>
        <div className={'showAddressDetails'}>
          <p>{houseNumber} house number</p>
          <p>{line1 ? line1 : ""} </p>
          <p>{line2 ? line2 : ""}</p>
          <p>{street ? street : ""}</p>
          <p>{landMark ? landMark : ""}</p>
          <p>{locality ? locality : ''}</p>
          <p>{district ? district : ''}</p>
          <p>{state ? state : ''}</p>
          <span>pin:{pin}</span>
        </div>
        <Field
          name={varName}
          component={SelectCardItem}
          sizeCard={"xxs-card"}
          data={isYourCurrentAddress}
          dataName={"select"}
          centerAlignCard={"centerAlign"}
          callbackFun={incorrectAddressHandlerModal}
        />
        {(!formValues.coApplicant[`${currentCoAppCount}_gender`] || formValues.coApplicant[`${currentCoAppCount}_gender`]['value'] === '') &&
          (<Field
            name={`${currentCoAppCount}_gender`}
            baseName={currentCoAppCount}
            component={CoApplicantupdateGenderHandler}
            anotherAadharAddress={
              coApplicantFormValues[`${currentCoAppCount}_aadharCardAnotherSide`]
                ? coApplicantFormValues[`${currentCoAppCount}_aadharCardAnotherSide`]
                : ""
            }
            aadharCardVar={
              formValues["coApplicant"][`${currentCoAppCount}_aadharVar`]
                ? formValues["coApplicant"][`${currentCoAppCount}_aadharVar`] : ""
            }
          />)}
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

const mapDispatchToProps = (dispatch: any) => {
  return {
    aadharCardFullAddress: (address: any, procName: any) =>
      dispatch(aadhardFullAddress(address, procName)),
  };
};
export default connect(null, mapDispatchToProps)(CoapplicantShowResidentAddress);

function CoApplicantupdateGenderHandler({ input, meta, anotherAadharAddress, aadharCardVar }: any) {
  let gender = anotherAadharAddress.valueInfo && anotherAadharAddress.valueInfo.gender
    ? anotherAadharAddress.valueInfo.gender
    : aadharCardVar.valueInfo.gender;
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