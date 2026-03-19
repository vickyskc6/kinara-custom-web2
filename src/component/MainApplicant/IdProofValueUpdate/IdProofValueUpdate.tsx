import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useHistory, useLocation } from 'react-router-dom'
import { Field, getFormSyncErrors, } from 'redux-form'
import { useCustomeButtonControls } from '../../../customeHooks/buttonControls/buttonControls'
import { useAdressCardString } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import useWebLastAccessScreen from '../../../customeHooks/lastAccessScreen/useWebLastAccessScreen'
import { combinedLabel, TextBox } from '../../Helper/form/antdRf/antdRF'
import { aadharNumberValidation, dlNumberValidate, minLength10, minLength12, minLength15, minLength4, minLength6, minLength8, panNumberValidate, passportNumberValidate, required, voterIdNumberValidate } from '../../Helper/form/Validation/Validate'
import NomineeDob from '../../LoanApproval/Nominee/NomineeDOB'

interface Props {
    idProofType?: string,
    userType: string,

}

const IdProofValueUpdate = ({ idProofType = 'passport', userType }: Props) => {
    const history = useHistory();
    const [showMissingField, setshowMissingField] = useState({})
    const mainApplicant: any = useSelector((state: any) => state.mainApplicant)
    const formSyncError: any = useSelector((state: any) => getFormSyncErrors("mainApplicant")(state));


const {missingDocumentValues:{passportFileNumber,
    passportNumber,mainApplicantName,voterIdNum,dlNumber,
    passportDoi,aadharNumber,aadharPincode,enterFatherName,panNumber,dob,}}=useAdressCardString();


    const syncError = formSyncError.mainApplicant ? true : false;
    const allFieldValue = [
        `${userType}_passportNumber`, `${userType}_voterIdNumber`, `${userType}_dlNumber`,
        `${userType}_passportFileNumber`, `${userType}_date_of_issue`, `${userType}_aadharPincode`,
        `${userType}_aadharNumber`,`${userType}_fatherName`,`panCardNumber`,`businessOwnerName`,'dateOfBirth'
    ];
      //set current path in redux store

    useEffect(() => {
        const location = history.location.pathname;
        if (location === '/mainApplicant/missingDocValue' || location.includes('missingOvdDocValue')) {
            const reduxVal = mainApplicant.mainApplicantMissingVal;
            setshowMissingField({ ...reduxVal });

        } else if (history.location.pathname === '/mainApplicant/aadharMissvalue') {
            const reduxValAdhar = mainApplicant.aadharMissVal

            setshowMissingField({ ...reduxValAdhar,...mainApplicant.pancardMissVal });
        }
        // if(showMissingField.hasOwnProperty('passportNumber'))setnumberlength(8)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    let location = useLocation();
    let currenPath = location.pathname;
    useWebLastAccessScreen(currenPath);

    const isError = allFieldValue.filter((value) => { if (syncError) { return formSyncError.mainApplicant.hasOwnProperty(value); } return ''; })
    useCustomeButtonControls(true, 54, isError.length ? false : true);
    return (
        <div className="md-height  sm-mobileView">
            {/* id proof name get field */}
            {showMissingField.hasOwnProperty('passportNumber') &&
                <Field
                    type="text"
                    component={TextBox}
                    // placeholder={"-"}
                    name={`${userType}_passportNumber`}
                    labelOne={passportNumber.labelOne}
                    labelTwo={passportNumber.labelTwo || passportNumber.labelTwo}
                    maxLength={8}
                    minLength={8}
                    validate={[required, minLength8, passportNumberValidate]}
                    isNumber={true}
                    smallTextLabel={false}
                />


            }

            {

                showMissingField.hasOwnProperty('fatherName') && <Field
                    type="text"
                    component={TextBox}
                    placeholder="Type here"
                    minLength={4}
                    maxLength={25}
                    labelOne={enterFatherName.labelOne}
                    labelTwo={enterFatherName.labelTwo}
                    validate={[required, minLength4]}
                    name={`${userType}_fatherName`}
                />}

            {

                showMissingField.hasOwnProperty('panCardNumber') && <Field
                    type="text"
                    component={TextBox}
                    placeholder="Type here"
                    minLength={10}
                    maxLength={10}
                    labelOne={panNumber.labelOne}
                    labelTwo={panNumber.labelTwo}
                    validate={[required,minLength10,panNumberValidate]}
                    name={`panCardNumber`}
                />}
            {

                showMissingField.hasOwnProperty('fullName') && <Field
                    type="text"
                    component={TextBox}
                    placeholder="Type here"
                    minLength={4}
                    maxLength={25}
                    labelOne={mainApplicantName.labelOne}
                    labelTwo={mainApplicantName.labelTwo}
                    validate={[required, minLength4]}
                    name={`businessOwnerName`}
                />}
            {showMissingField.hasOwnProperty('Dob') &&
                <>
                    <div>
                        {combinedLabel(dob.labelOne, dob.labelTwo)}
                    </div>
                    <Field
                        component={NomineeDob}
                        placeholder="Type here"
                        labelOne={dob.labelOne}
                        labelTwo={dob.labelTwo}
                        validate={[required, minLength8]}
                        name={`dateOfBirth`}
                    />
                </>}

            {showMissingField.hasOwnProperty('aadharPincode') &&
                <Field
                    type="number"
                    component={TextBox}
                    // placeholder={"-"}
                    name={`${userType}_aadharPincode`}
                    labelOne={aadharPincode.labelOne}
                    labelTwo={aadharPincode.labelTwo}
                    maxLength={6}
                    minLength={6}
                    validate={[required, minLength6]}
                    isNumber={true}
                    smallTextLabel={false}
                />


            }
            {showMissingField.hasOwnProperty('aadharNumber') && <Field
                type="number"
                component={TextBox}
                placeholder="Type here"
                minLength={12}
                maxLength={12}
                labelOne={aadharNumber.labelOne}
                labelTwo={aadharNumber.labelTwo}
                validate={[required, minLength12, aadharNumberValidation]}
                name={`${userType}_aadharNumber`}
            />}
            {showMissingField.hasOwnProperty('voterIdsecondIdVar') &&
                <Field
                    type="text"
                    component={TextBox}
                    // placeholder={"-"}
                    name={`${userType}_voterIdNumber`}
                    labelOne={voterIdNum.labelOne}
                    labelTwo={voterIdNum.labelTwo}
                    maxLength={10}
                    minLength={10}
                    validate={[required, minLength10, voterIdNumberValidate]}
                    isNumber={true}
                    smallTextLabel={false}
                />}
            {showMissingField.hasOwnProperty('dlsecondIdVar') &&
                <Field
                    type="text"
                    component={TextBox}
                    // placeholder={"-"}
                    name={`${userType}_dlNumber`}
                    labelOne={dlNumber.labelOne}
                    labelTwo={dlNumber.labelTwo}
                    maxLength={20}
                    minLength={6}
                    validate={[required, minLength6, dlNumberValidate]}
                    isNumber={true}
                    smallTextLabel={false}
                />}
            {showMissingField.hasOwnProperty('fileNumber') && <>

                < Field
                    component={TextBox}
                    placeholder={"Type here"}
                    minLength={15}
                    maxLength={15}
                    labelOne={passportFileNumber.labelOne}
                    labelTwo={passportFileNumber.labelTwo || passportFileNumber.lableTwo}
                    name={`${userType}_passportFileNumber`}
                    type="text"
                    isEmail={true}
                    validate={[required, minLength15]}
                    smallTextLabel={false}
                />
            </>}
            {showMissingField.hasOwnProperty('Doi') && <>
                <div>
                    {combinedLabel(passportDoi.labelOne, passportDoi.labelTwo)}
                </div>
                <Field
                    component={NomineeDob}
                    placeholder="Type here"
                    labelOne={""}
                    labelTwo={""}
                    validate={[required, minLength8]}
                    name={`${userType}_date_of_issue`}
                />
            </>}
            

        </div>
    )
}

export default IdProofValueUpdate
