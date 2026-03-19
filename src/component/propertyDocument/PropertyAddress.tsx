import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Field } from 'redux-form'
import { useCustomeButtonControls } from '../../customeHooks/buttonControls/buttonControls'
import { useCurrentResiAddress } from '../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import { getLocalityHandler } from '../../customeHooks/getLocalityBasedOnPinCode/getLocalityBasedOnPinCard'
import { isMobileDevice } from '../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection'
import { BusinessTypeHandler, combinedLabel, DashedInputField, TextBox } from '../Helper/form/antdRf/antdRF'
import { minLength2, minLength4, required } from '../Helper/form/Validation/Validate'

type Props = {
    custType: string,
    docType: string,
    labelOne: string,
    labelTwo: string,
    formValues: any,
    formError: string,
    formName: any,
    callBack?: any,
    defVal?:any
}

const PropertyAddress = ({ custType, docType, labelOne, labelTwo, formValues, formError, formName, callBack ,defVal=false}: Props) => {

    const [CurrentLocality, setCurrentLocality] = useState<any>([]);
    const [isValidData, setisValidData] = useState<any>([]);
    const procVarName = [
        `${custType}_${docType}_AddrHNo`,
        `${custType}_${docType}_AddrLine_1`,
        `${custType}_${docType}_AddrLine_2`,
        `${custType}_${docType}_AddrStreet`,
        `${custType}_${docType}_AddrLandMark`,
        `${custType}_${docType}_AddrPincode`,
        `${custType}_${docType}_AddrLocality`
    ]


    let Errors: any;
    if (formError.hasOwnProperty(formName)) {
        let key = Object.keys(formError[formName]);
        Errors = key.some((value: any, index: any) => procVarName.includes(value));
    }



    useEffect(() => {
        let businessPinVal = formValues[procVarName[5]];
        if (businessPinVal?.value.toString().length === 6) {
            // if (!formValues.mainApplicant.adharCard || formValues.mainApplicant.Applicant_aadhaarAddrMatch?.value === "Yes") {
            const getLocality = async () => {
                let pincode: any = businessPinVal?.value;
                let response = await getLocalityHandler(pincode);
                if (response !== false) {
                    let { state, district } = response && response.length ? response[0] : null;
                    callBack({ state, district })
                    setCurrentLocality(response);
                } else {
                    setCurrentLocality([]);
                    setisValidData([]);
                }
            };
            getLocality();
        } else {
            setCurrentLocality([]);
            setisValidData([]);
        }

        // }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [formValues && formValues[procVarName[5]]?.value,]);


    const scrollRef = useRef<any>()
    const selectedValueHandler = useCallback((element: any) => {

        if (element !== null) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }
    }, []);

    let {
        houseNo,
        adressLine,
        landMark,
        street,
        pinCode,
        locality
    } = useCurrentResiAddress();


    let isValidPage = CurrentLocality.length && Errors !== true && formValues[procVarName[5]].value ? true : false;

    useCustomeButtonControls(true, 80, isValidPage);

    function businessAddrField(procVarName: string, type: String, validate: any, labels: any, minLen: any, maxLen?: any, defVal?: any) {
        return (
            <Field
                name={procVarName}
                component={type === 'text' ? TextBox : type === 'dropDown' ? BusinessTypeHandler : DashedInputField}
                type={type}
                label={labels}
                placeholder={type === 'pincode' ? '------' : "Type here"}
                labelType={"single"}
                validate={validate}
                minLength={minLen}
                maxLength={maxLen && maxLen}
                isBgColor={false}
                businessData={defVal && defVal}
                defaultValue={defVal && defVal}

            />
        )
    }


    // dropDown lists
    useEffect(() => {
        if (CurrentLocality && CurrentLocality.length) {
            // eslint-disable-next-line array-callback-return
            let valGetting = CurrentLocality.map((item: any, index: any) => {
                if (item.division !== "NA") return item.division;

            });
            setisValidData((prevVal: any) => valGetting);
        }
    }, [CurrentLocality, setisValidData]);
    return (
        <div className={`md-height sm-mobileView ${isMobileDevice() ? 'mobileHeight' : 'resiAddress'}`}>
            <div style={{ minHeight: "80px" }}>
                {combinedLabel(labelOne, labelTwo)}
            </div>
            {businessAddrField(procVarName[0], 'text', [required, minLength2], houseNo, 2)}
            {businessAddrField(procVarName[1], 'text', [required, minLength4], `${adressLine} :1`, 4)}
            {businessAddrField(procVarName[2], 'text', [required, minLength4], `${adressLine} :2`, 4)}
            {businessAddrField(procVarName[3], 'text', [required, minLength4], street, 4)}
            {businessAddrField(procVarName[4], 'text', [required, minLength4], landMark, 4)}
            {businessAddrField(procVarName[5], 'pincode', [required], pinCode, 6, 6, defVal && defVal.pincode ? defVal.pincode : '')}
            <div className="smallLabel">{locality}</div>
            {isValidData && (
                <div
                    className={'localityList'}
                    id={CurrentLocality.length > 0 ? "isValidArr" : "emptyArr"} ref={CurrentLocality.length ? selectedValueHandler : scrollRef}
                >
                    {businessAddrField(procVarName[6], 'dropDown', [required], landMark, 4, 55, isValidData)}
                </div>
            )}
        </div>
    )
}

export default PropertyAddress


