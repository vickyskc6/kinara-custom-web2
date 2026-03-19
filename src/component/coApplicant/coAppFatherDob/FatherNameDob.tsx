/* eslint-disable @typescript-eslint/no-unused-vars */
import { message } from 'antd'
import React, { useContext, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { Field, getFormSyncErrors, getFormValues } from 'redux-form'
import CoAppContext from '../../../Context/CoAppContext'
import { useCustomeButtonControls } from '../../../customeHooks/buttonControls/buttonControls'
import { useAdressCardString } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import useWebLastAccessScreen from '../../../customeHooks/lastAccessScreen/useWebLastAccessScreen'
import { coAppFatherNameHandler } from '../../../store/actions/coApplicantActionCreator'
import { combinedLabel, TextBox } from '../../Helper/form/antdRf/antdRF'
import { aadharNumberValidation, dateOfBirthValidation, dlNumberValidate, minLength10, minLength12, minLength15, minLength20, minLength4, minLength6, minLength8, panNumberValidate, passportNumberValidate, required, voterIdNumberValidate } from '../../Helper/form/Validation/Validate'
import NomineeDob from '../../LoanApproval/Nominee/NomineeDOB'
import { customeGet } from '../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant'

interface Props { }

const FatherNameDob = (props: Props) => {

    const mapDispatch = useDispatch()
    let location = useLocation();
    let currenPath = location.pathname;
    const context = useContext(CoAppContext)
    const { currentCoAppCount } = context;
    useWebLastAccessScreen(currenPath, currentCoAppCount);



    const { missingDocumentValues: {
        passportFileNumber,
        passportNumber, voterIdNum,
        passportDoi, aadharNumber, aadharPincode, enterFatherName, panNumber, dob, coAppName, dlNumber
    } } = useAdressCardString();



    const coApplicantValues: any = useSelector((state: any) => getFormValues("coApplicant")(state));

    const coApplicantReduxStoreval = useSelector((state: any) => state.coApplicant);
    const dateOfbirthVal = customeGet(coApplicantReduxStoreval, `coAppProcessVarList.${currentCoAppCount}.${currentCoAppCount}_dateOfBirth.value`, null)
    const mainAppReduxStoreval = useSelector((state: any) => state.mainApplicant);
    const eligibility = useSelector((state: any) => state.eligibilityContainer);
    let missingFields;
    if (currenPath === "/coApplicant/coApplicantBasicDetails") missingFields = coApplicantReduxStoreval.missingPanValues;
    else if (currenPath === "/coApplicant/coAppAadharDetails") {
        const panAndAadhar = {
            ...(coApplicantReduxStoreval.coAppAdharMissVal && coApplicantReduxStoreval.coAppAdharMissVal[currentCoAppCount] && {...coApplicantReduxStoreval.coAppAdharMissVal[currentCoAppCount]}),
            ...(coApplicantReduxStoreval.panIdproofMissingVal && coApplicantReduxStoreval.panIdproofMissingVal[currentCoAppCount] && {...coApplicantReduxStoreval.panIdproofMissingVal[currentCoAppCount]})
        };
        missingFields = panAndAadhar
    }
    else missingFields = coApplicantReduxStoreval.missingAddrValues[currentCoAppCount]

    let isValidPage: any;
    const formSyncError: any = useSelector((state: any) => getFormSyncErrors("coApplicant")(state));
    const allFieldValue = [`${currentCoAppCount}_businessOwnerName`, `${currentCoAppCount}_fatherName`, `${currentCoAppCount}_dateOfBirth`
        , `${currentCoAppCount}_passportNumber`, `${currentCoAppCount}_voterIdNumber`, `${currentCoAppCount}_dlNumber`, `${currentCoAppCount}_passportFileNumber`,
    `${currentCoAppCount}_passportDoi`, `${currentCoAppCount}_aadharpincode`, `${currentCoAppCount}_aadharNumber`, `${currentCoAppCount}_panCardNumber`]

    let errorField = allFieldValue.filter((val) => { if (formSyncError.coApplicant) return formSyncError.coApplicant.hasOwnProperty(val); return ''; })
    const currentIdProofNum = [`${currentCoAppCount}_passportNumber`, `${currentCoAppCount}_voterIdNumber`, `${currentCoAppCount}_dlNumber`,
    `${currentCoAppCount}_panCardNumber`, `${currentCoAppCount}_aadharNumber`]
    const duplicateValObj = { ...mainAppReduxStoreval.duplicateVal };
    currentIdProofNum.map((value: any) => duplicateValObj[value] || duplicateValObj[value] === '' ? delete duplicateValObj[value] : '');
    const duplicateVal = Object.values(duplicateValObj);
    currentIdProofNum.map((value: any) => {
        if (coApplicantValues.coApplicant[value]) {
            if (duplicateVal.includes(coApplicantValues.coApplicant[value]['value']) && coApplicantValues.coApplicant[value]['value']) {
                message.info(`This document number is already exist`);
                errorField.push(value)
            }
            
        }
        return '';
    });
    useCustomeButtonControls(true, 54, errorField.length ? false : true);
    return (
        <div className="md-height sm-mobileView">
            {
                missingFields.hasOwnProperty('fullName') && <Field
                    type="text"
                    component={TextBox}
                    placeholder="Type here"
                    minLength={4}
                    maxLength={25}
                    labelOne={coAppName.labelOne}
                    labelTwo={coAppName.labelTwo}
                    validate={[required, minLength4]}
                    name={`${currentCoAppCount}_businessOwnerName`}
                />
            }
            {missingFields.hasOwnProperty('aadharpincode') && <Field
                type="number"
                component={TextBox}
                placeholder="Type here"
                minLength={6}
                maxLength={6}
                labelOne={aadharPincode.labelOne}
                labelTwo={aadharPincode.labelTwo}
                validate={[required, minLength6]}
                name={`${currentCoAppCount}_aadharpincode`}
            />}

            {missingFields.hasOwnProperty('aadharNumber') && <Field
                type="number"
                component={TextBox}
                placeholder="Type here"
                minLength={12}
                maxLength={12}
                labelOne={aadharNumber.labelOne}
                labelTwo={aadharNumber.labelTwo}
                validate={[required, minLength12, aadharNumberValidation]}
                name={`${currentCoAppCount}_aadharNumber`}
            />}


            {

                missingFields.hasOwnProperty('fatherName') && <Field
                    type="text"
                    component={TextBox}
                    placeholder="Type here"
                    minLength={4}
                    maxLength={25}
                    labelOne={enterFatherName.labelOne}
                    labelTwo={enterFatherName.labelTwo}
                    validate={[required, minLength4]}
                    name={`${currentCoAppCount}_fatherName`}
                />}
            {

                missingFields.hasOwnProperty([`${currentCoAppCount}_panCardNumber`]) && <Field
                    type="text"
                    component={TextBox}
                    placeholder="Type here"
                    minLength={10}
                    maxLength={10}
                    labelOne={panNumber.labelOne}
                    labelTwo={panNumber.labelTwo}
                    validate={[required, minLength10, panNumberValidate]}
                    name={`${currentCoAppCount}_panCardNumber`}
                />}
            {missingFields.hasOwnProperty('dob') &&( !eligibility.existingCustomerValue || !dateOfbirthVal) &&
                <>
                    <div>
                        {combinedLabel(dob.labelOne, dob.labelTwo)}
                    </div>
                    <Field
                        component={NomineeDob}
                        placeholder="Type here"
                        labelOne={"Give Us Your "}
                        validate={[required, minLength8,dateOfBirthValidation]}
                        labelTwo={"Co-Applicant Date Of Birth"}
                        name={`${currentCoAppCount}_dateOfBirth`}
                    />
                </>}

            {missingFields.hasOwnProperty('passportNumber') &&
                <Field
                    type="text"
                    component={TextBox}
                    // placeholder={"-"}
                    name={`${currentCoAppCount}_passportNumber`}
                    labelOne={passportNumber.labelOne}
                    labelTwo={passportNumber.labelTwo}
                    maxLength={8}
                    minLength={8}
                    validate={[required, minLength8, passportNumberValidate]}
                    isNumber={true}
                    smallTextLabel={false}
                />


            }
            {missingFields.hasOwnProperty(`${currentCoAppCount}_voterIdsecondIdVar`) &&
                <Field
                    type="text"
                    component={TextBox}
                    // placeholder={"-"}
                    name={`${currentCoAppCount}_voterIdNumber`}
                    labelOne={voterIdNum.labelOne}
                    labelTwo={voterIdNum.labelTwo}
                    maxLength={10}
                    minLength={10}
                    validate={[required, minLength10, voterIdNumberValidate]}
                    isNumber={true}
                    smallTextLabel={false}
                />}
            {missingFields.hasOwnProperty(`${currentCoAppCount}_dlsecondIdVar`) &&
                <Field
                    type="text"
                    component={TextBox}
                    // placeholder={"-"}
                    name={`${currentCoAppCount}_dlNumber`}
                    labelOne={dlNumber.labelOne}
                    labelTwo={dlNumber.labelTwo}
                    maxLength={20}
                    minLength={6}
                    validate={[required, minLength6]}
                    isNumber={true}
                    smallTextLabel={false}
                />}
            {missingFields.hasOwnProperty('fileNumber') && <>

                < Field
                    component={TextBox}
                    placeholder={"Type here"}
                    minLength={15}
                    maxLength={15}
                    labelOne={passportFileNumber.labelOne}
                    labelTwo={passportFileNumber.labelTwo || passportFileNumber.lableTwo}
                    name={`${currentCoAppCount}_passportFileNumber`}
                    type="text"
                    isEmail={true}
                    validate={[required, minLength15]}
                    smallTextLabel={false}
                />
            </>}
            {missingFields.hasOwnProperty('Doi') && <>
                <div>
                    {combinedLabel(passportDoi.labelOne, passportDoi.labelTwo)}
                </div>
                <Field
                    component={NomineeDob}
                    placeholder="Type here"
                    labelOne={""}
                    validate={[required, minLength8]}
                    labelTwo={""}
                    name={`${currentCoAppCount}_passportDoi`}
                />
            </>}
        </div>
    )
}

export default FatherNameDob
