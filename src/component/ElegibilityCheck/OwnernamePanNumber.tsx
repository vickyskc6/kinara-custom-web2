import React from 'react'
import { useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { Field, getFormSyncErrors, getFormValues } from 'redux-form'
import { useCustomeButtonControls, useUpdateAdjustSDK } from '../../customeHooks/buttonControls/buttonControls'
import { useEligibilityCheckSectionString } from '../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import useWebLastAccessScreen from '../../customeHooks/lastAccessScreen/useWebLastAccessScreen'
import { TextBox } from '../Helper/form/antdRf/antdRF'
import { minLength2, panNumberValidate, required } from '../Helper/form/Validation/Validate'
import { customeGet } from '../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant'

type Props = {}

const OwnernamePanNumber = (props: Props) => {

    //get syncErrors
    const syncErrors: any = useSelector((state: any) => getFormSyncErrors('eligibilityCheck')(state));
    const eligibilityCheck: any = useSelector((state: any) => getFormValues("eligibilityCheck")(state));
    const { panCardNumber, applicantname } = useEligibilityCheckSectionString();


    let Errors: any;
    if (syncErrors.hasOwnProperty("eligibilityCheck")) {
        let key = Object.keys(syncErrors.eligibilityCheck);
        Errors = key.some((value: any, index: any) => {
            return value.includes("businessOwnerName", "panCardNumber") === undefined ? false : true;
        });
    }
    const isValid = customeGet(eligibilityCheck.eligibilityCheck, 'businessOwnerName.value', null)

    //set current path in redux store
    let location = useLocation();
    let currenPath = location.pathname;

    useWebLastAccessScreen(currenPath);

    useCustomeButtonControls(true, 80, isValid && !Errors ? true : false)
    useUpdateAdjustSDK({ mount: 'pancardinfo_screen', unmount: isValid ? 'next_pancardinfo' : '' })




    return (
        <div className="md-height welcom_wraper sm-mobileView">
            <Field
                type="text"
                component={TextBox}
                placeholder="Type here"
                minLength={2}
                maxLength={40}
                labelOne={applicantname.labelOne}
                labelTwo={applicantname.labelTwo}
                validate={[required, minLength2]}
                name="businessOwnerName"
            />

            <Field
                component={TextBox}
                placeholder={"Type here"}
                labelOne={panCardNumber.labelOne + `${panCardNumber.labelTwo ? '' : ` `}`}
                labelTwo={panCardNumber.labelTwo ? panCardNumber.labelTwo : ''}
                smallTextLabel={true}
                name={"panCardNumber"}
                type="text"
                isEmail={true}
                validate={[panNumberValidate,required]}
            />
        </div>
    )
}

export default OwnernamePanNumber