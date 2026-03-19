
export const addressGetHandler = (aadharBasedAddress: any, currentResiAddress: any, formValues: any,isMatchAddr:string,addrType:string) => {

    let address: any = {};

    if (aadharBasedAddress &&  isMatchAddr !== 'Resi') {
        
        // if(!aadharBasedAddress)aadharBasedAddress = formValues; || formValues.hasOwnProperty('Applicant_aadhaar_AddrHNo')
        address['HNO'] = aadharBasedAddress[`Applicant_${addrType}_AddrHNo`].value;
        address['line_1'] = aadharBasedAddress[`Applicant_${addrType}_AddrLine_1`].value;
        address['line_2'] = aadharBasedAddress[`Applicant_${addrType}_AddrLine_2`].value;
        address['locality'] = aadharBasedAddress[`Applicant_${addrType}_AddrLocality`].value;
        address['street'] = aadharBasedAddress[`Applicant_${addrType}_AddrStreet`].value;
        address['landMark'] = aadharBasedAddress[`Applicant_${addrType}_AddrLandMark`].value;
        address['pincode'] = aadharBasedAddress[`Applicant_${addrType}_AddrPincode`].value;
        address['district'] = aadharBasedAddress[`Applicant_${addrType}_AddrDistrict`].value;
        address['state'] = aadharBasedAddress[`Applicant_${addrType}_AddrState`].value;
        address['city'] = aadharBasedAddress[`Applicant_${addrType}_AddrCity`].value;
    } else if (currentResiAddress) {
        let formVal = formValues;
        address['HNO'] = formVal.Applicant_Resi_AddrHNo.value;
        address['line_1'] = formVal.Applicant_Resi_AddrLine_1.value;
        address['line_2'] = formVal.Applicant_Resi_AddrLine_2.value;
        address['locality'] = formVal.Applicant_Resi_AddrLocality.value;
        address['pincode'] = formVal.Applicant_Resi_AddrPincode.value;
        address['district'] = currentResiAddress.Applicant_Resi_AddrDistrict.value;
        address['state'] = currentResiAddress.Applicant_Resi_AddrState.value;
        address['city'] = currentResiAddress.Applicant_Resi_AddrCity.value;
    }
    return address;
}

export const getAddressProofVal = (formValue: any) => {

    let { Applicant_AddrDocsProof,Applicant_otherIdProof } = formValue;
    const idType = Applicant_AddrDocsProof || Applicant_otherIdProof;
    let proof: any, proofVal: any;
    if (idType.value === 'Bank_Statement_3_months' || idType.value === 'Rental_Agreement') {
        proof = ''
    } else if (idType.value === 'Passport'&&formValue.passportsecondIdVar) {
        proofVal = formValue.passportsecondIdVar.value
        proof = 'PASSPORT'
        return { proof, proofVal }
    } else if (idType.value === "Voter ID"&&formValue.voterIdsecondIdVar) {
        proof = 'VOTER_ID_NBR';
        proofVal = formValue.voterIdsecondIdVar.value;
        return { proof, proofVal }
    } else if (idType.value === "Driver’s Licence"&& formValue.dlsecondIdVar) {
        let dlVal = formValue.dlsecondIdVar
        proof = 'DL_NUMBER';
        proofVal = dlVal.value
    }
    return { proof, proofVal }
}