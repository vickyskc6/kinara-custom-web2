import React, { useEffect, useState } from 'react'
import { Field } from 'redux-form'
import { useEligibilityCheckSectionString, useExistingCustomer } from '../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import { DashedInputField } from '../Helper/form/antdRf/antdRF'
import { minLength6, required } from '../Helper/form/Validation/Validate';
import { useLocation } from 'react-router-dom';
import { useCustomeButtonControls } from '../../customeHooks/buttonControls/buttonControls';
import { customeGet } from '../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant';
import useWebLastAccessScreen from '../../customeHooks/lastAccessScreen/useWebLastAccessScreen';

type Props = {
    minLength: number,
    flowCnt?: number,
    formValue: string
}

const DashedInputValue = ({ minLength = 6, flowCnt = 1, formValue }: Props) => {
    const { languageValues } = useEligibilityCheckSectionString();
    const { pathname } = useLocation();
    const [state, setstate] = useState({
        name: '',
        labelOne: '',
        labelTwo: ''
    });
    const { lapFlow: { propertyPincode} } = useExistingCustomer();
    useWebLastAccessScreen(pathname)
    useEffect(() => {
        if (pathname.includes('/property_pincode')) {
            setstate({
                name: `property_pincode_${flowCnt}`,
                labelOne: propertyPincode.labelOne,
                labelTwo: propertyPincode.labelTwo
            })
        }
    }, [pathname, flowCnt,propertyPincode]);
    const placeHolder = new Array(minLength).fill('_').join('');
    const inputValue = customeGet(formValue, `${state.name}.value`, null);
    const isValid = inputValue && inputValue.toString().length === minLength ? true : false;
    useCustomeButtonControls(true, 80, isValid ? true : false)



    return (
        <div className="md-height welcom_wraper sm-mobileView">
            <Field
                type="number"
                component={DashedInputField}
                // placeholder={"-"}
                labelOne={state.labelOne}
                labelTwo={state.labelTwo}
                name={state.name}
                maxLength={6}
                validate={[required, minLength6]}
                isNumber={true}
                smallTextLabel={languageValues === "Tamil" ? true : false}
                placeholder={placeHolder}
            />
        </div>
    )
}

export default DashedInputValue;