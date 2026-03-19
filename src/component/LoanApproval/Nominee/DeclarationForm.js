
import { message } from "antd";
import { formSubmitTastCompletionReq } from '../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection';
import { currentForm, coAppCountForAddrDec, totalAddrDecCntAck } from '../../../store/actions/loanApprovalActionCreator';
import { dateMonthYearFormate, isStringyFy, customeGet } from '../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant';
import { DocsProof_Mapping } from '../../../mapingValue/mapingValue';
import { serviceApi, api } from '../../../baseUrl/baseUrl';
import {/*  formSixtyTemplate,  */digitalLoanApplicationForm, getAllValuesForParticularInstance } from '../../../constant/Api';

export function declarationFormHandler(isValidData,) {
    let businessType;
    let businessVal = isValidData['businessRegistered']['value'];
    if (businessVal === "LC001") businessType = 'propertier';
    if (businessVal === "LC002") businessType = 'Partnership';
    if (businessVal === "LC003") businessType = 'Private';
    let payload = {}
    const family = isValidData.hasOwnProperty('CoApp_Family_mobileNumber') ? true : false;

    if (family) payload['CoApp_Family'] = [];

    if ('Applicant_otherIdAcknowledged' in isValidData && isValidData.Applicant_otherIdAcknowledged.value === true) {
        payload['Applicant'] = [];
        payload['Applicant'].push('/mainAppOvdDeclaration')

    }
    //form sixty values co app family 
    if (!isValidData.hasOwnProperty('CoApp_Family_panCardVar') && family) {
        payload['CoApp_Family'].push('/formSixty')
        // history.push('/formsixty'); return true;
    }
    const otherIdAck = family && isValidData.hasOwnProperty('CoApp_Family_otherIdAcknowledged') && isValidData.CoApp_Family_otherIdAcknowledged.value;
    if (otherIdAck && !isValidData.hasOwnProperty(`CoApp_Family_applicantRelationProof_Img`)) {
        payload['CoApp_Family'].push('/coApplicantOvdDeclaration')
        // history.push('/coApplicantOvdDeclaration');
        // return true;
    }


    //address declaration  values co app family
    if (otherIdAck && isValidData.hasOwnProperty(`CoApp_Family_applicantRelationProof_Img`)) {
        payload['CoApp_Family'].push('/addressDeclaration');
        // return true;
    }

    // ovd declaration 
    if (isValidData.hasOwnProperty('CoApp1_businessOwnerName')) {

        const coAppCount = parseInt(isValidData.Co_Applicant_Count.value);
        for (let count = 1; count <= coAppCount; count++) {
            if (!payload[`CoApp${count}`] || !Array.isArray(payload[`CoApp${count}`])) payload[`CoApp${count}`] = [];
            if (!isValidData.hasOwnProperty(`CoApp${count}_panCardVar`) && businessType === 'propertier') {
                payload[`CoApp${count}`].push('/formSixty')
                // history.push('/formsixty'); return true;
            }
            const partnerAck = isValidData.hasOwnProperty(`CoApp${count}_otherIdAcknowledged`) && isValidData[`CoApp${count}_otherIdAcknowledged`].value
            if (partnerAck && !isValidData.hasOwnProperty(`CoApp${count}_applicantRelationProof_Img`)) {
                if (!Array.isArray(payload[`CoApp${count}`])) payload[`CoApp${count}`] = []
                payload[`CoApp${count}`].push(`/coApplicantOvdDeclaration`)
            }
            const partnerAddr = isValidData.hasOwnProperty(`CoApp${count}_applicantAddrAcknowledged`) && isValidData[`CoApp${count}_applicantAddrAcknowledged`].value;
            if (partnerAddr && isValidData.hasOwnProperty(`CoApp${count}_applicantRelationProof_Img`)) {
                if (!Array.isArray(payload[`CoApp${count}`])) payload[`CoApp${count}`] = []
                payload[`CoApp${count}`].push(`/addressDeclaration`)

            }

        }
    }
    return payload


}


export const declarationLastPage = async (processVarList, history, lastPath = false) => {
    try {

        const allVarList = processVarList.existingValues;
        if (allVarList.Applicant_udhyogRegAvailable.value === 'NO' && 12 > 22) { // udyog is mandatory that's why i return this statement as false
            history.push("/nomineeAdhaar");
        } else if (allVarList.Applicant_udhyogRegAvailable.value === 'YES') {
            const data = processVarList.getTaskForIndexLoanApproval.id;
            const business = allVarList.eligibile_BusinessName.value;
            const process = "eligibile_BusinessName"
            if (lastPath === false) return history.push('/nomineeDetails/digitalForm')
            let submitFormResp = await formSubmitTastCompletionReq(data, '', business, process);
            if (submitFormResp) {
                const machinePurchase = customeGet(allVarList, 'machinePurchaseProofPresent.value', null);
                if (machinePurchase) history.push('/assetValidationOnGoing')
                else history.push("/goodBusiness");
            }
            else { message.info('Something went wrong please try again later'); return false; }
        }
    } catch (error) {
        return false;
    }
}
export function backTrackHandler(processVarList, history, dispatch) {
    const { declaration, currentDecForm } = processVarList;
    const nextPathKey = Object.keys(currentDecForm);
    const fullPathKey = Object.keys(declaration);
    const value = nextPathKey[0]

    if (declaration[value]) {
        //current value  array
        const prevVal = declaration[value];
        // get prev currentPath index
        const prevIndex = prevVal.indexOf(currentDecForm[value]);
        // get curr index of whole kes value
        const fullPathVal = fullPathKey.indexOf(value);

        if ((fullPathVal === 0 || fullPathVal === -1) && (prevIndex === 0 || prevIndex === -1)) { history.push('/nomineeDetails'); return; }

        if (prevIndex >= 1) {
            const pathVal = declaration[value]
            dispatch(currentForm({ [value]: pathVal[pathVal.length - 1] }));
            history.push(`${pathVal[pathVal.length - 1]}`)
        }

        if (fullPathVal >= 1 && prevIndex < 1) {
            const key = fullPathKey[fullPathVal - 1];
            const value = declaration[key]
            dispatch(currentForm({ [key]: value[value.length - 1] }))
            history.push(`${value[value.length - 1]}`)
        }
        else {
            dispatch(currentForm({ [value]: [] }));
            history.goBack();
        }

        return
    } else history.goBack();
}

//next button handler 

export function DeclarationNextBtn(processVarList, dispatch, history) {
    const { declaration, currentDecForm } = processVarList;

    const nextPathKey = Object.keys(currentDecForm);
    const value = nextPathKey[0];
    const findPath = declaration[value].indexOf(currentDecForm[nextPathKey[0]]);
    dispatch(coAppCountForAddrDec(value))
    if (findPath !== 1 && (declaration[value].length - 1 !== findPath)) {
        const pushNext = declaration[value][findPath + 1]
        history.push(`${pushNext}`)
        dispatch(currentForm({ [value]: pushNext }));
    } else {
        const keyVal = Object.keys(declaration);
        const prevPathIndWhole = keyVal.indexOf(value);
        let updated = false;
        const availCheck = keyVal.map((pathVal, index) => {

            if (keyVal[prevPathIndWhole + 1] === pathVal && !updated) {
                updated = true
                dispatch(currentForm({ [pathVal]: declaration[keyVal[prevPathIndWhole + 1]][0] }));
                return true
            }
            return false;
        })

        if (currentDecForm[value] === '/addressDeclaration' && updated) {
            history.push(`${declaration[keyVal[prevPathIndWhole + 1]][0]}`)
            return;
        }
        if (!Boolean(availCheck) || !availCheck.includes(true)) dispatch(currentForm({ [value]: [] }));
        if (value === 'Applicant') { history.push('/enter-mainAppOvd-otp'); return true }
        if (value === 'CoApp_Family' || (value.startsWith('CoApp') && currentDecForm[value] !== '/addressDeclaration')) { history.push('/coApp-otp-verify'); return true; }
        if (currentDecForm[value] === '/addressDeclaration' && !updated) {
            let addressDeclation = []
            Object.keys(declaration).map((value) => {
                if (declaration[value].includes('/addressDeclaration')) addressDeclation.push(value);
                return '';
            })

            if (addressDeclation.length) { dispatch(totalAddrDecCntAck(addressDeclation)); history.push('/coApp-otp-verify-addressDec');; return; }

        }
        if (!Boolean(availCheck) || !availCheck.includes(true)) declarationLastPage(processVarList, history)
    }
}


//generate address declation form 
export function generateDynamicPayload(variable, count) {

    const isFamily = variable.hasOwnProperty('CoApp_Family_businessOwnerName') ? true : false;
    const {
        agentBranchInfo, Applicant_Resi_AddrHNo: HNo, Applicant_Resi_AddrLine_1: line1,
        Applicant_Resi_AddrLine_2: line2, Applicant_Resi_AddrLandMark: landMark,
        Applicant_Resi_AddrCity: city, Applicant_Resi_AddrStreet: street, Applicant_Resi_AddrPincode: pincode,
        Applicant_Resi_AddrState: state, Applicant_Resi_AddrLocality: locality, Applicant_Resi_AddrDistrict: district,
        businessOwnerName, panCardNumber, Applicant_aadhaarAvailable, application_Id
    } = variable
    const { hubInfo, spokeInfo } = JSON.parse(agentBranchInfo.value);

    const coAppDynamicName = isFamily ? variable.CoApp_Family_businessOwnerName.value : variable[`${count}_businessOwnerName`].value;
    const addressProofDocPayload = {
        hubInfo: hubInfo.hubName,
        spokeInfo: spokeInfo.spokeName,
        application_id: application_Id.value,
        "Applicant_address": ` ${HNo.value} ${line1.value} ${line2.value} ${street.value} ${landMark.value} ${locality.value} ${city.value} ${district.value} ${state.value} ${pincode.value}`,
        "Applicant_name": businessOwnerName.value,
        "Applicant_idProof": { "Id_name": "Pan Card", "Id_No": panCardNumber.value },
        "coApplicant_place": city.value,
        "Acknowledge_date": dateMonthYearFormate(new Date()),//dd/mm/yyyy
        "Applicant_addrProof": { "Addr_name": "", "Addr_No": "" },
        "custType": isFamily ? "CoApp_Family" : `${count}`,
        "CoApplicant_name": coAppDynamicName,
        "coApplicant_relation": variable[`CoApp${isFamily ? '_Family' : count.slice(-1)}_applicantRelation`].value,
        "coApplicant_relationProof": 'voter id' || variable[`CoApp${isFamily ? '_Family' : count.slice(-1)}_applicantRelationProof`].value,
    }
    function getIdProofValue() {
        const obj = DocsProof_Mapping.find((value) => value.value === variable.Applicant_AddrDocsProof.value);
        let numName = obj.number.replace('_', '')
        addressProofDocPayload['Applicant_addrProof'] = { "Addr_name": obj.value, Addr_No: numName ? variable[numName].value : '' }
    }
    if (Applicant_aadhaarAvailable.value === 'YES') {

        if (variable.Applicant_aadhaarAddrMatch.value === 'NO') {
            getIdProofValue();
        } else addressProofDocPayload['Applicant_addrProof'] = { "Addr_name": "Aadhaar Card", Addr_No: variable.aadharNumber.value }
    } else getIdProofValue();

    return addressProofDocPayload;
}


// export const isPropertyProductAvail = () => ['lap', 'combo'].includes(fetch_local_Variable('customer_productType')) ? true : false;
// export const isProductTypeChanged = () => fetch_local_Variable('productTypeChanged') === true ? true : false;
//form sixty update handler 
export async function formSixtyUpdate(allprocVar, loginReg, custType = '') {

    async function totalLoanAmt() {
        try {
            const loanAmountResp = await api.get(getAllValuesForParticularInstance(loginReg.setInstanceIdFromLink))
            const loanAmount = loanAmountResp.data.TotalLoanAmount.value
            return Math.round(loanAmount)
        } catch (error) {
            console.log(error)
            return ''
        }
    }


    const loanAmt = await totalLoanAmt()
    try {
        const line1 = allprocVar[`${custType}_Resi_AddrLine_1`]
            , line2 = allprocVar[`${custType}_Resi_AddrLine_1`], locality = allprocVar[`${custType}_Resi_AddrLocality`],
            street = allprocVar[`${custType}_Resi_AddrStreet`], state = allprocVar[`${custType}_Resi_AddrState`], pincode = allprocVar[`${custType}_Resi_AddrPincode`],
            city = allprocVar[`${custType}_Resi_AddrCity`], district = allprocVar[`${custType}_Resi_AddrDistrict`],
            HNo = allprocVar[`${custType}_Resi_AddrHNo`], landMark = allprocVar[`${custType}_Resi_AddrLandMark`],
            idProof = allprocVar[`${custType}_otherIdProof`], aadharAvail = allprocVar[`${custType}_aadhaarAvailable`];

        let label, number;
        if (aadharAvail.value === 'NO' || allprocVar[`${custType}_aadhaarAddrMatch`].value === 'NO') DocsProof_Mapping.map((value) => {
            if ((value.value === idProof.value || (allprocVar[`${custType}_AddrDocsProof`] && (value.value === allprocVar[`${custType}_AddrDocsProof`].value)))) {

                label = value.label;
                number = allprocVar[`${custType}${value.number}`].value

            }
            return '';
        })
        else {
            label = 'AdharCard';
            number = allprocVar[`${custType}_aadharNumber`].value
        }



        const data = {
            coApplicantName: allprocVar[`${custType}_businessOwnerName`].value,
            coApplicantAddress: ` ${HNo.value} ${line1.value} ${line2.value} ${street.value} ${landMark.value} ${locality.value} ${city.value} ${district.value} ${state.value} ${pincode.value}`,
            TotalLoanAmount: loanAmt,
            currentDate: dateMonthYearFormate(new Date()).replaceAll('/', '-'),
            AddrProof_Type: label,
            AddrProof_Number: number,
            AddrProof_Locality: city.value
        }
        return data
       
    } catch (error) { message.info('something went wrong please try again') }
}

//ovd declaration payload 

export async function ovdDeclarionPayload(variables, custType, uiPayload = false) {
    const { agentBranchInfo } = variables;
    const appId = variables.application_Id.value;
    const { hubInfo, spokeInfo } = isStringyFy(agentBranchInfo.value) ? JSON.parse(agentBranchInfo.value) : agentBranchInfo.value;

    let ownerName, passNum, aadharNum, dlNum, voterNum, cityVal;

    if (custType === 'Applicant') {
        ownerName = customeGet(variables, 'businessOwnerName.value', null);
        passNum = customeGet(variables, 'passportNumber.value', null);
        aadharNum = customeGet(variables, 'aadharNumber.value', null);
        dlNum = customeGet(variables, 'dlNumber.value', null);
        voterNum = customeGet(variables, 'voterIdNumber.value', null);
        cityVal = customeGet(variables, 'Applicant_Resi_AddrCity.value', null);
    } else {
       
        ownerName = customeGet(variables, `${custType}_businessOwnerName.value`, null);
        passNum = customeGet(variables, `${custType}_passportNumber.value`, null);
        aadharNum = customeGet(variables, `${custType}_aadharNumber.value`, null);
        dlNum = customeGet(variables, `${custType}_dlNumber.value`, null);
        voterNum = customeGet(variables, `${custType}_voterIdNumber.value`, null);
        cityVal = customeGet(variables, `${custType}_Resi_AddrCity.value`, null);

    }
    const OvdProof_Type = {
        proof_Name: '',
        proof_No: ''
    };
    if (aadharNum) { OvdProof_Type.proof_Name = 'aadharCard'; OvdProof_Type.proof_No = aadharNum }
    if (!aadharNum) {
        const otherIdProof = customeGet(variables, `${custType}_otherIdProof.value`);
        const idProofNumObj = DocsProof_Mapping.find(v => v.value === otherIdProof);
        OvdProof_Type.proof_Name = idProofNumObj && idProofNumObj.label ? idProofNumObj.label : '';
        OvdProof_Type.proof_No = idProofNumObj && idProofNumObj.value ? custType === 'Applicant' ? customeGet(variables, `${otherIdProof}Number.value`) : customeGet(variables, `${custType}_${otherIdProof}Number.value`) : ''

    }
    if (uiPayload) {
        return {
            name: ownerName,
            passNum, aadharNum, dlNum, voterNum, cityVal,
            spokeHubInfo: { hub: hubInfo.hubName, spoke: spokeInfo.spokeName },
            appId
        }
    }
    return {
        hubInfo,
        spokeInfo,
        application_id: appId,
        Customer_name: ownerName,
        Customer_Type: custType === 'Applicant' ? 'Applicant' : custType.startsWith('CoApp') ? 'Co-Applicant' : 'Guarantor',
        Customer_place: cityVal,
        Acknowledge_date: dateMonthYearFormate(new Date()).replaceAll('/', '-'),
        OvdProof_Type,
        custType
    }

}
export async function digitalLoanApplication() {
    try {
        const digitalFormResp = await serviceApi.get(digitalLoanApplicationForm);
        if (digitalFormResp.status && digitalFormResp.data.status && digitalFormResp.data && digitalFormResp.data.data) return digitalFormResp.data.data;
        else throw new Error('Unable to download image ')

    } catch (error) {
        return error && error.message ? error.message : error;
    }
}