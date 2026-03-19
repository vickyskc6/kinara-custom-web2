// import { message } from 'antd'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { Field, getFormSyncErrors, getFormValues } from 'redux-form'
import { useCustomeButtonControls } from '../../../customeHooks/buttonControls/buttonControls'
import { useAdressCardString, useBusinessDetailsLabels, useCurrentResiAddress } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import { getLocalityHandler } from '../../../customeHooks/getLocalityBasedOnPinCode/getLocalityBasedOnPinCard'
import useWebLastAccessScreen from '../../../customeHooks/lastAccessScreen/useWebLastAccessScreen'
import { aadharPinBasedAddress } from '../../../store/actions/coApplicantActionCreator'
import { getAddressBasedOnPincode } from '../../../store/actions/mainApplicantActionCreator'
import { isMobileDevice, sectionpopulatore } from '../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection'
import { BusinessTypeHandler, combinedLabel, DashedInputField, TextBox } from '../../Helper/form/antdRf/antdRF'
import { minLength2, minLength4, minLength6, required } from '../../Helper/form/Validation/Validate'
// import { GetcityStateNameBasedOnPinNumber } from '../getStatecityBasedOnpinNumber/getStatecityBasedOnpinNumber'
import { currentAadharAddrHandler, customeGet } from '../PutRequestForMainApplicant/PutRequestForMainApplicant'

interface Props {
    userType: string;
    formValue: any;
    props: any
}

const GetAadharAddress = ({ userType, formValue, props }: Props) => {

    //get formValues
    let {
        // typeBelowAddr,
        // residenceAddr,
        houseNo,
        adressLine,
        landMark,
        street,
        pinCode,
        locality
    } = useCurrentResiAddress();
    const { aadharBasedAddr } = useAdressCardString();



    const loginRegVal = useSelector((state: any) => state.loginReg)
    const sectionName: any = userType === 'Applicant' ? 'mainApplicant' : 'coApplicant';

    const mainApp: any = useSelector((state: any) => getFormValues("mainApplicant")(state));
    const coApp: any = useSelector((state: any) => getFormValues('coApplicant')(state));
    const coAppReduxVal = useSelector((state: any) => state.coApplicant),
        coApplicantProcessVariables = coAppReduxVal.coAppProcessVarList;
    const { existingCustomerValue: existingCustomerValues, } = useSelector((state: any) => state.eligibilityContainer);



    const [localityList, setlocalityList] = useState([])

    let location = useLocation();
    let currenPath = location.pathname;
    const weAcc = sectionName === 'mainApplicant' ? '' : userType
    useWebLastAccessScreen(currenPath, weAcc);
    const dispatch = useDispatch()


    const formSyncError: any = useSelector((state: any) => getFormSyncErrors(sectionName)(state));
    const formValues: any = useSelector((state: any) => getFormValues(sectionName)(state));
    const syncError = formSyncError[sectionName] ? true : false;

    const ovdFlow = currenPath.includes('Ovd') ? true : false;
    const addrType = ovdFlow ? 'ovdId' : 'aadhaar';
    useEffect(() => {
        let anotherAadharAddress, aadharFirstPage;
        if (userType === 'Applicant' && !ovdFlow) {
            const { adharCard: { valueInfo: { address: frontPage } } } = formValue;
            aadharFirstPage = frontPage
            if (formValue.hasOwnProperty('aadharCardAnotherSide')) anotherAadharAddress = formValue.aadharCardAnotherSide

        } else if (!ovdFlow) {
            const lineOne = customeGet(coApp,`coApplicant.${userType}_${addrType}_AddrLine_1.value`,null)
            const doorNum = customeGet(coApp,`coApplicant.${userType}_${addrType}_AddrHNo.value`,null)
            const lineTwo = customeGet(coApp,`coApplicant.${userType}_${addrType}_AddrLine_2.value`,null)
            const pincode = customeGet(coApp,`coApplicant.${userType}_${addrType}_AddrPincode.value`,null)
            const localityVal = customeGet(coApp,`coApplicant.${userType}_${addrType}_AddrLocality.value`,null)
            const streetVal = customeGet(coApp,`coApplicant.${userType}_${addrType}_AddrStreet.value`,null)
            const frontVariable = formValue[`${userType}_aadharVar`];
            const BackVariable = formValue[`${userType}_aadharCardAnotherSide`];
            if (frontVariable && frontVariable.valueInfo) aadharFirstPage = frontVariable.valueInfo.address || {houseNumber:typeof doorNum === 'object'?'':doorNum , street: streetVal, pin: typeof pincode === 'object'? '':pincode, line1: lineOne, line2: lineTwo, locality: localityVal};
            if (BackVariable && BackVariable.valueInfo) anotherAadharAddress = BackVariable
        }
        const anotherAadharValues = !ovdFlow ? currentAadharAddrHandler(anotherAadharAddress, aadharFirstPage) : { houseNumber: '', street: "", pin: '', line1: '', line2: '', locality: '' }

        // eslint-disable-next-line @typescript-eslint/no-unused-vars

        let {
            houseNumber,
            street,
            pin,
            line1,
            line2,
            locality
        } = anotherAadharValues;
        const processVarVal = {
            [`${userType}_${addrType}_AddrHNo`]: {
                value: houseNumber,
                type: 'String',
                valueInfo: {}
            },
            [`${userType}_${addrType}_AddrPincode`]: {
                value: pin,
                type: 'String',
                valueInfo: {}
            },
            [`${userType}_${addrType}_AddrLine_1`]: {
                value: line1 ? line1 : '',
                type: 'String',
                valueInfo: {}

            },
            [`${userType}_${addrType}_AddrLine_2`]: {
                value: line2 ? line2 : '',
                type: 'String',
                valueInfo: {}

            },
            [`${userType}_${addrType}_AddrStreet`]: {
                value: street ? street : '',
                type: 'String',
                valueInfo: {}

            },
            [`${userType}_${addrType}_AddrLocality`]: {
                value: locality ? locality : '',
                type: 'String',
                valueInfo: {}

            }
        }
        if (!localityList.length && !ovdFlow) {
            if ((sectionName !== 'coApplicant' && !loginRegVal.pathNames.includes("/mainApplicant/showCurrentAddress"))) sectionpopulatore(sectionName, processVarVal, props);
            if (sectionName === 'coApplicant') {
                if (loginRegVal.coAppPathNames[userType].length < 2 && !loginRegVal.pathNames.includes("/coApplicant/showCoApplicantAddress")) sectionpopulatore(sectionName, processVarVal, props);
                if (loginRegVal.coAppPathNames[userType] && loginRegVal.coAppPathNames[userType].length > 4 && !loginRegVal.coAppPathNames[userType].includes("/coApplicant/showCoApplicantAddress")) sectionpopulatore(sectionName, processVarVal, props);
            }
        }

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const allFieldValue = [
        `${userType}_${addrType}_AddrHNo`,
        `${userType}_${addrType}_AddrLine_1`,
        `${userType}_${addrType}_AddrLine_2`,
        `${userType}_${addrType}_AddrStreet`,
        `${userType}_${addrType}_AddrLandMark`,
        `${userType}_${addrType}_AddrPincode`,
        `${userType}_${addrType}_AddrLocality`
    ];

    const isError = allFieldValue.filter((value) => { if (syncError) { return formSyncError[sectionName].hasOwnProperty(value); } return ''; })
    useCustomeButtonControls(true, 54, isError.length || localityList.length < 1 ? false : true);
    useEffect(() => {

        async function localityGetHandler() {

            if (!localityList.length && (!syncError || !formSyncError[sectionName].hasOwnProperty(`${userType}_${addrType}_AddrPincode`))) {
                let pincode: any = formValues[sectionName][`${userType}_${addrType}_AddrPincode`].value
                if (pincode.length < 5) return;
                let response:any = await getLocalityHandler(pincode);

                if (!response) { setlocalityList([]); return '' };
                let { division, region, taluk, district, state }: any = response[0];
                if (sectionName === 'mainApplicant') dispatch(getAddressBasedOnPincode({ division, region, taluk, district, state }));
                else dispatch(aadharPinBasedAddress({ division, region, taluk, district, state }, `${userType}_aadharVar`));
                let getDivision;
                // eslint-disable-next-line array-callback-return
                if (response.length) getDivision = response.map((arr: any, index: number) => { if (arr.division !== 'NA') return arr.division })
                if (getDivision) setlocalityList(getDivision)
            } else if (formValues[sectionName][`${userType}_${addrType}_AddrPincode`] && (!formValues[sectionName][`${userType}_${addrType}_AddrPincode`].value || formValues[sectionName][`${userType}_${addrType}_AddrPincode`].value.length < 6)) { setlocalityList([]); }
        }
        if (formValues[sectionName][`${userType}_${addrType}_AddrPincode`] && formValues[sectionName][`${userType}_${addrType}_AddrPincode`].value > 5 && (!isError.length || (isError.length === 1 && isError.includes(`${userType}_${addrType}_AddrLocality`)))) localityGetHandler();
        else setlocalityList([])
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [localityList.length, isError.length])


    //locality scroll view
    const scrollRef = useRef<any>()
    const selectedValueHandler = useCallback((element: any) => {
        if (element !== null) element.scrollIntoView({ behavior: 'smooth', block: 'center' })

    }, []);
    const { typeOvdAdd: { passportAddr, driversAddr, voterAddr } } = useBusinessDetailsLabels();
    const isMobile = isMobileDevice();
    let labelOne = aadharBasedAddr.labelOne;
    let labelTwo = aadharBasedAddr.labelTwo;
    if (ovdFlow && userType === 'Applicant') {
        const mainAppData: any = `${customeGet(mainApp, 'mainApplicant.Applicant_otherIdProof.value', null)}`
        if (mainAppData) lableUpdate(mainAppData.toLocaleLowerCase())
    } else if ((ovdFlow && userType !== 'Applicant') || (existingCustomerValues && existingCustomerValues.coApplicantDetails)) {
        let docType = `${customeGet(coApp, `coApplicant.${userType}_otherIdProof.value`, null)}`;
        docType = docType.toLocaleLowerCase();
        lableUpdate(docType)
        if (existingCustomerValues.coApplicantDetails && (!docType || docType.includes('null'))) {
            const idProofVal = customeGet(coApplicantProcessVariables, `CoApp_Family.${userType}_otherIdProof.value`, null)
            lableUpdate(idProofVal ?? 'Please enter Your Ovd Address')
        }

    }

    function lableUpdate(docType: any) {

        if (!customeGet(formValues, `coApplicant.${userType}_${docType}secondIdVar.value`, null) && location.pathname.includes('/coApplicant')) return;
        if (docType.includes('vote')) return labelTwo = voterAddr
        if (docType.includes('driver')) return labelTwo = driversAddr
        if (docType.includes('passport')) return labelTwo = passportAddr

    }
    function ovdAadharAddrField(varName: string, type: string, labels: string, validate: any, min = 2, max = 50, defVal?: any) {
        
        return (<Field
            name={varName}
            component={type === 'text' ? TextBox : type === 'pincode' ? DashedInputField : BusinessTypeHandler}
            type={type}
            label={labels && labels}
            placeholder={type === 'pincode' ? '------' : "Type here"}
            labelType={"single"}
            validate={validate}
            minLength={min}
            maxLength={max}
            businessData={defVal && defVal}
            isBgColor={false}
            />)
    }


    // getOvdAddressFromUser
    const validateTwo = [required, minLength2];
    const validateFour = [required, minLength4];
    const validateSix = [required, minLength6];
    return (
        <div className={`md-height sm-mobileView ${isMobile ? '' : 'resiAddress'}`} style={{ marginLeft: '5%' }}>
            <div style={{ minHeight: "80px" }}>
                {combinedLabel(labelTwo.includes('Aadhaar Address') ? 'Type Below Your' : labelOne, labelTwo)}
            </div>

            {ovdAadharAddrField(`${userType}_${addrType}_AddrHNo`, 'text', houseNo, validateTwo, 2, 16)}
            {ovdAadharAddrField(`${userType}_${addrType}_AddrLine_1`, 'text', `${adressLine} 1: `, validateFour, 4,)}
            {ovdAadharAddrField(`${userType}_${addrType}_AddrLine_2`, 'text', `${adressLine} 2: `, validateFour, 4,)}
            {ovdAadharAddrField(`${userType}_${addrType}_AddrStreet`, 'text', street, validateFour, 4,)}
            {ovdAadharAddrField(`${userType}_${addrType}_AddrLandMark`, 'text', landMark, validateFour, 4,)}
            {ovdAadharAddrField(`${userType}_${addrType}_AddrPincode`, 'pincode', pinCode, validateSix, 6, 6)}
            <div className="smallLabel">{locality}</div>
            {localityList.length > 0 && (
                <div
                    className={'localityList'}
                    id={localityList.length > 0 ? "isValidArr" : "emptyArr"} ref={localityList.length ? selectedValueHandler : scrollRef}
                >
                    {ovdAadharAddrField(`${userType}_${addrType}_AddrLocality`, 'drop', '', [required], 2, 3, localityList)}
                </div>
            )}
        </div>
    )
}

export default GetAadharAddress
