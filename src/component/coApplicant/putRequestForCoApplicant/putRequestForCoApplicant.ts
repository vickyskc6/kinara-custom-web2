
import { api, serviceApi } from "../../../baseUrl/baseUrl"
import { coApplicantProcessVarUpdateApi, dlVeriry, passportVerify, voterIdApi } from "../../../constant/Api"
import { mobileNumDedupe } from "../../../customeHooks/lastAccessScreen/dedupeCheck"
import { nameSimilarityCheck } from "../../BusinessDetails/businessDetailsServices/BusinessDetailsServices"
import { countryCode } from "../../Helper/stateCodeConverter/stateCodeConverter"
import { customeGet, dateMonthYearFormate, inputDateFormateChange } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant"

export const coApplicantCommanProcVarUpdateHanlder = async (instanceId: any, varName: any, value: any, data: any, valueType: any = 'string') => {
  try {
    let url: any = coApplicantProcessVarUpdateApi(instanceId, varName)
    let processVarUpdateResp = await api.put(url, {
      type: valueType,
      value
    })
    return processVarUpdateResp.status === 200 || processVarUpdateResp.status === 204 ? true : true;
  } catch (error) {

    return false;
  }


}



// passport verify resp 
export const passportVerifyHandler = async (processVarName: any, formValues: any, coAppProcVarList?: any) => {
  try {
    const baseName = processVarName ? processVarName : 'Applicant_';
    let passPortFirstPage = formValues[`${processVarName}passportsecondIdVar`];
    let passportSecondPage = formValues[`${processVarName}passportBacksecondIdVar`];
    let passPortFullDetails = passPortFirstPage['valueInfo']['dob'] ? passPortFirstPage : passportSecondPage;
    let { value: passportNumber, valueInfo: { passport_file_number, full_name, dob, date_of_issue } } = passPortFullDetails;
    const nextPage = passPortFullDetails === passPortFirstPage ? passportSecondPage : passPortFirstPage;
    if (nextPage && (!passport_file_number || !full_name || !dob || !date_of_issue)) {
      let { value: passPortNum } = nextPage
      if (!passportNumber) passportNumber = passPortNum;
      for (let [key, value] of Object.entries(nextPage.valueInfo)) {
        if (key === 'passport_file_number' && !passport_file_number) passport_file_number = value;
        if (key === 'full_name' && !full_name) full_name = value;
        if (key === 'dob' && !dob) dob = value;
        if (key === 'date_of_issue' && !date_of_issue) date_of_issue = value;

      }
    }
    if (!passport_file_number && passPortFirstPage) passport_file_number = formValues[`${baseName}passportFileNumber`].value
    const dobIssue = baseName === 'Applicant_' ? `${baseName}date_of_issue` : `${baseName}passportDoi`;
    if (!date_of_issue && passPortFirstPage) date_of_issue = inputDateFormateChange(formValues[dobIssue].value);
    if (!passportNumber && passPortFirstPage) passportNumber = formValues[`${baseName}passportNumber`].value;

    const { fullName, DateOfBirth } = getNameDob(formValues, processVarName, dob, full_name);
    full_name = fullName;
    dob = DateOfBirth;
    if (baseName !== 'Applicant_') {
      const { formOwnerName, formDob } = getFormValue(coAppProcVarList ? coAppProcVarList : formValues, processVarName, dob, full_name);
      full_name = formOwnerName; dob = formDob
    }
    let passportDate = {
      fileNo: passport_file_number,
      dob: dob,
      passportNo: passportNumber,
      doi: date_of_issue,
      name: full_name,
      consent: "Y"
    }

    let passportResp = await serviceApi.post(passportVerify, { ...passportDate })
    return passportResp
  } catch (error) {
    console.log(error.message)
    return false
  }
}


//veriry dl 

export const dlVerifyHadler = async (baseUrl: any, formVal: any, proVarList?: any) => {
  try {

    let dlFirstPageValues = formVal[`${baseUrl}dlsecondIdVar`], dlSecondPage = formVal[`${baseUrl}dlsecondBackIdVar`];
    const dlDetails = formVal[`${baseUrl}dlsecondIdVar`].value ? dlFirstPageValues : dlSecondPage;
    let { value, valueInfo: { dob, full_name, imageUrl } } = dlDetails
    const nextPageDetails = dlDetails === dlFirstPageValues ? dlSecondPage : dlFirstPageValues;
    if (!value || !dob || !full_name) {
      if (!value) value = nextPageDetails.value
      if (!dob) dob = nextPageDetails.valueInfo.dob
      if (!full_name) full_name = nextPageDetails.valueInfo.full_name
    }



    const { fullName, DateOfBirth } = getNameDob(formVal, baseUrl, dob, full_name);
    full_name = fullName;
    dob = DateOfBirth;

    if (!value) value = formVal[`${baseUrl ? baseUrl : 'Applicant_'}dlNumber`].value
    if (!full_name || !dob) {
      const { formOwnerName, formDob } = getFormValue(proVarList ? proVarList : formVal, baseUrl, dob, full_name);
      full_name = formOwnerName; dob = formDob
    }


    let dlImagePayload = {
      "dl_no": value,
      "dob": dob,
      "consent": "Y",
      "name": full_name,
      "image": imageUrl,
      "address": ""
    }
    let dlVerifyResp = await serviceApi.post(dlVeriry, { ...dlImagePayload })
    return dlVerifyResp.data.status

  } catch (error) {
    console.log(error.message)
    return false
  }
}


//voter id verify handler 

export const voterIdVerifyHandler = async (baseUrl: string, formVal: any, coAppProcVarList?: any) => {

  try {
    const voterIdFront = formVal[`${baseUrl}voterIdsecondIdVar`];
    const voterIdBack = formVal[`${baseUrl}voterIdsecondBackIdVar`]
    let getFullDetails = voterIdFront['valueInfo']['full_name'] ? voterIdFront : voterIdBack;
    let { value, valueInfo: { full_name, gender, dob, } } = getFullDetails;

    if (!value || !full_name || !gender || !dob) {
      const getNextPageDetails = getFullDetails === voterIdFront ? voterIdBack : voterIdFront
      if (!value) value = getNextPageDetails.value;
      if (!full_name) full_name = getNextPageDetails.valueInfo.full_name;
      if (!gender) gender = getNextPageDetails.valueInfo.gender
      if (!dob) dob = getNextPageDetails.valueInfo.dob
    }

    const { fullName, DateOfBirth } = getNameDob(formVal, baseUrl, dob, full_name);
    full_name = fullName;
    dob = DateOfBirth


    if (!gender) gender = formVal[`${baseUrl}gender`].value;
    if (!value) value = formVal[`${baseUrl ? baseUrl : 'Applicant_'}voterIdNumber`].value;

    // if(!full_name) full_name = formVal[`${baseUrl}businessOwnerName`].value;
    // if(!dob) dob = inputDateFormateChange(formVal[`${baseUrl}dateOfBirth`].value);
    const { formOwnerName, formDob } = getFormValue(coAppProcVarList ? coAppProcVarList : formVal, baseUrl, dob, full_name);

    full_name = formOwnerName; dob = formDob

    const genderVal = gender.toLowerCase() === 'male' ? 'M' : "F"
    let verifyPayload = { "epic_no": value, "dob": dob, "name": full_name, "consent": "Y", "gender": genderVal }
    let voterIdResp = await serviceApi.post(voterIdApi, { ...verifyPayload })
    return voterIdResp.status === 200 || voterIdResp.status === 204 ? voterIdResp.data.status : false;
    // return voterIdResp;

  } catch (error) {
    console.log(error.message)
    return false;
  }
}


//get fullname and dob from pancard
function getNameDob(formVal: any | string, baseUrl: any | string, dob: any | string, full_name: any | string) {
  if (formVal.hasOwnProperty(`${baseUrl}panCardVar`) && (!dob || !full_name)) {
    let { valueInfo: { fullName, Dob, }, } = formVal[`${baseUrl}panCardVar`];
    if (!dob) dob = Dob;
    if (!full_name) full_name = fullName;
    return { fullName: full_name, DateOfBirth: dob }
  } else return { fullName: full_name, DateOfBirth: dob }
}

//get full name and dob values from form values
function getFormValue(formVal: any | string, baseUrl: any | string, dob: any | string, full_name: any | string) {
  if (!full_name) full_name = formVal[`${baseUrl}businessOwnerName`].value;
  if (!dob) dob = formVal[`${baseUrl}dateOfBirth`].value.includes('Z') ? dateMonthYearFormate(formVal[`${baseUrl}dateOfBirth`].value) : inputDateFormateChange(formVal[`${baseUrl}dateOfBirth`].value);
  return {
    formOwnerName: full_name,
    formDob: dob
  }
}

//pan and aadharcard verify 

export const panAndAdharVerify = async (panCard: any, adhar: any, panVerifyStatus: any, instanceID: any, data: any) => {
  try {
    // let mainApplicant = mainApplicantFormValues.mainApplicant;
    if (panCard && adhar) {
      let panName = panCard["valueInfo"]["fullName"],
        aadharName = adhar["valueInfo"]["name"];

      let nameSimilarityResp = await nameSimilarityCheck(JSON.stringify({
        name1: panName,
        name2: aadharName,
        type: "individual",
      }));

      return nameSimilarityResp.data && nameSimilarityResp.data.result ? nameSimilarityResp.data.result : 'false';
    }

  } catch (error) {
    console.log(error.message)
    return 'something Wrong'
  }
}

//aadhar card values update 

export const coApplicantAddressValuesUpdate = async (address: any, instanceID: any, baseName: any) => {

  let {
    coApplicant_AddrHNo,
    coApplicant_AddrLine_1,
    coApplicant_AddrLine_2,
    coApplicant_AddrLocality,
    coApplicant_AddrStreet,
    coApplicant_AddrLandMark,
    coApplicant_AddrPincode,
    coApplicant_AddrDistrict,
    // coApplicant_AddrState,
    coApplicant_AddrCity } = address;
  let stateFormatterValAdhar = countryCode(address.coApplicant_AddrState['value'] ? address.coApplicant_AddrState['value'] : ""),
    coApplicant_AddrState = { value: stateFormatterValAdhar, type: 'String', valueInfo: {} }

  let coAppResiAddress = {
    [`${baseName}_AddrHNo`]: { ...coApplicant_AddrHNo },
    [`${baseName}_AddrLine_1`]: { ...coApplicant_AddrLine_1 },
    [`${baseName}_AddrLine_2`]: { ...coApplicant_AddrLine_2 },
    [`${baseName}_AddrLocality`]: { ...coApplicant_AddrLocality },
    [`${baseName}_AddrLandMark`]: { ...coApplicant_AddrLandMark },
    [`${baseName}_AddrPincode`]: { ...coApplicant_AddrPincode },
    [`${baseName}_AddrDistrict`]: { ...coApplicant_AddrDistrict },
    [`${baseName}_AddrState`]: { ...coApplicant_AddrState },
    [`${baseName}_AddrCity`]: { ...coApplicant_AddrCity },
    [`${baseName}_AddrStreet`]: { ...coApplicant_AddrStreet }

  }

  return coAppResiAddress;



}


//get current resi address values 
export const currentResiAddressGet = (formVal: any, currentProcVarName: any, coAppPinBasedVal: any, type?: string) => {
  let addrType: any = type ? type : 'Resi';
  addrType = formVal.hasOwnProperty([`${currentProcVarName}_${addrType}_AddrHNo`]) ? addrType : 'ovdId';
  let resiAddress: any = {}
  let pinBasedVal = coAppPinBasedVal[currentProcVarName]

  resiAddress.coApplicant_AddrHNo = formVal[`${currentProcVarName}_${addrType}_AddrHNo`]
  resiAddress.coApplicant_AddrLine_1 = formVal[`${currentProcVarName}_${addrType}_AddrLine_1`]
  resiAddress.coApplicant_AddrLine_2 = formVal[`${currentProcVarName}_${addrType}_AddrLine_2`]
  resiAddress.coApplicant_AddrLocality = formVal[`${currentProcVarName}_${addrType}_AddrLocality`]
  resiAddress.coApplicant_AddrLandMark = formVal[`${currentProcVarName}_${addrType}_AddrLandMark`]
  resiAddress.coApplicant_AddrPincode = formVal[`${currentProcVarName}_${addrType}_AddrPincode`]
  resiAddress.coApplicant_AddrStreet = formVal[`${currentProcVarName}_${addrType}_AddrStreet`]
  resiAddress.coApplicant_AddrDistrict = pinBasedVal['district']
  resiAddress.coApplicant_AddrState = pinBasedVal['state']
  resiAddress.coApplicant_AddrCity = pinBasedVal['district']

  return resiAddress;

}


//aadhar address is valid 

export const isValidAadharAddress = (formValues: any, baseName: any) => {
  let adharCardAddressDetails: any = {};

  let adharAddress = formValues[`${baseName}_aadharVar`]["valueInfo"]["address"] || formValues[`${baseName}_aadharCardAnotherSide`]["valueInfo"]["address"];
  if (!adharAddress) {
    adharCardAddressDetails.houseNumber = '';
    adharCardAddressDetails.street = '';
    adharCardAddressDetails.line1 = '';
    adharCardAddressDetails.line2 = '';
    adharCardAddressDetails.pin = '';
    adharCardAddressDetails.landMark = '';
    return adharCardAddressDetails;
  }
  let {
    houseNumber,
    street,
    pin,
    line1,
    line2,
    landMark } = adharAddress

  adharCardAddressDetails.houseNumber = houseNumber;
  adharCardAddressDetails.street = street;
  adharCardAddressDetails.line1 = line1;
  adharCardAddressDetails.line2 = line2;
  adharCardAddressDetails.pin = pin;
  adharCardAddressDetails.landMark = landMark;

  return adharCardAddressDetails;

}


//id proof front page labels and names

export const idProofFirstPageNames = (processVarNameGet: any, currentCoAppCount: any,type='id') => {

  console.log(processVarNameGet,currentCoAppCount,'co app count')
  let dynamiFieldValue = {
    processName: "",
    labels: {
      labelOne: "",
      labelTwo: "",
    },
    type: "",
    numberUpdate: '',
    bottomLabel: ""
  };

  const getLowerCaseVal = processVarNameGet.toLowerCase().replace(/\s/g,'');
  switch (getLowerCaseVal) {
    case "driver’slicence":
    case "dl":
      dynamiFieldValue.processName = `${currentCoAppCount}_dlsecondIdVar`;
      dynamiFieldValue.labels.labelOne = "Upload Co-Applicant";
      dynamiFieldValue.labels.labelTwo = "Valid Driver’s Licence";
      dynamiFieldValue.type = "dlsecondIdVar";
      dynamiFieldValue.numberUpdate = `${currentCoAppCount}_dlNumber`
      break;
    case "voterid":

      dynamiFieldValue.processName = `${currentCoAppCount}_voterIdsecondIdVar`;
      dynamiFieldValue.labels.labelOne = "Upload Co-Applicant";
      dynamiFieldValue.labels.labelTwo = "Valid Voter ID";
      dynamiFieldValue.type = "voterIdsecondIdVar";
      dynamiFieldValue.numberUpdate = `${currentCoAppCount}_voterIdNumber`

      break;
    case "passport":
      dynamiFieldValue.processName = `${currentCoAppCount}_passportsecondIdVar`;
      dynamiFieldValue.labels.labelOne = "Upload Co-Applicant";
      dynamiFieldValue.labels.labelTwo = " Valid Passport";
      dynamiFieldValue.type = "passportsecondIdVar";
      dynamiFieldValue.numberUpdate = `${currentCoAppCount}_passportNumber`
      break;
    case "bankstatement":
      dynamiFieldValue.labels.labelOne = '';
      dynamiFieldValue.labels.labelTwo = "";
      dynamiFieldValue.processName = `${currentCoAppCount}_AddrProofBankStatement_Img`
      dynamiFieldValue.type = "BankStatement";
      break;
    case "propertytaxreceipt":
      dynamiFieldValue.labels.labelOne = '';
      dynamiFieldValue.labels.labelTwo = "";
      dynamiFieldValue.processName = `${currentCoAppCount}_AddrProofPropertyTaxReceipt_Img`
      dynamiFieldValue.type = "PropertyTaxReceipt";
      break;
    case "gasbill":
      dynamiFieldValue.labels.labelOne = 'Upload your ';
      dynamiFieldValue.labels.labelTwo = "Valid Gas Bill";
      dynamiFieldValue.processName = `${currentCoAppCount}_AddrProofGasBill_Img`;
      dynamiFieldValue.type = "gasBill";
      dynamiFieldValue.bottomLabel = "Important Note: Gas bill   must be less than 2 months old.";
      break;
    case "waterbill":
      dynamiFieldValue.labels.labelOne = 'Upload your ';
      dynamiFieldValue.labels.labelTwo = "Water Bill";
      dynamiFieldValue.processName = `${currentCoAppCount}_AddrProofWaterBill_Img`
      dynamiFieldValue.type = "waterBill";
      dynamiFieldValue.bottomLabel = "Important Note: Water bill   must be less than 2 months old."
      break;
    case "electricitybill":
      dynamiFieldValue.labels.labelOne = 'Upload your ';
      dynamiFieldValue.labels.labelTwo = "Electricity  Bill";
      dynamiFieldValue.processName = `${currentCoAppCount}_AddrProofElectricityBill_Img`
      dynamiFieldValue.type = "electricBill";
      dynamiFieldValue.bottomLabel = "Important Note: Electricity bill  must be less than 2 months old."
      break;
    case "telephonebill":
      dynamiFieldValue.bottomLabel = "Important Note: Telephone bill   must be less than 2 months old."
      dynamiFieldValue.labels.labelOne = 'Upload your ';
      dynamiFieldValue.labels.labelTwo = "Telephone  Bill";
      dynamiFieldValue.processName = `${currentCoAppCount}_AddrProofTelephoneBill_Img`
      dynamiFieldValue.type = "telephoneBill";
      break;
    default:
      dynamiFieldValue.processName = `${currentCoAppCount}_voterIdsecondIdVar`;
      dynamiFieldValue.labels.labelOne = "Upload Co-Applicant";
      dynamiFieldValue.labels.labelTwo = "Valid Voter ID";
      dynamiFieldValue.type = "voterIdsecondIdVar";
      break;
  }
  return dynamiFieldValue;

}

//id proof second dynamic labels and names
export const idProofDocsnames = (addressProofProcVarName: any, currentCoAppCount: any, coApplicantForm: any,type='id') => {

  let dynamicSetNames: any = {}
  if (
    coApplicantForm[`${currentCoAppCount}_dlsecondIdVar`] ||
    coApplicantForm[`${currentCoAppCount}_voterIdsecondIdVar`] ||
    coApplicantForm[`${currentCoAppCount}_passportsecondIdVar`]
  ) {
    // if(isNaN(addressProofProcVarName)) {
    //   addressProofProcVarName = getDocuProofTypeBasedOnId({document:addressProofDocs,id:addressProofProcVarName,type})?.proofType;
    //   // console.log('processVarNameGet',processVarNameGet)
    // }

    switch (addressProofProcVarName) {
      case "Driver’s Licence":
      case "dl":
        dynamicSetNames.frontSideVal = ''
        dynamicSetNames.varName = `${currentCoAppCount}_dlsecondBackIdVar`;
        dynamicSetNames.Number =
          coApplicantForm[`${currentCoAppCount}_dlsecondIdVar`] && coApplicantForm[`${currentCoAppCount}_dlsecondIdVar`]['value'] ? coApplicantForm[`${currentCoAppCount}_dlsecondIdVar`]['value'] : coApplicantForm[`${currentCoAppCount}_dlsecondBackIdVar`] && coApplicantForm[`${currentCoAppCount}_dlsecondBackIdVar`]["value"] ? coApplicantForm[`${currentCoAppCount}_dlsecondBackIdVar`]["value"] : '';
        dynamicSetNames.labelTwo = "Valid Driver’s Licence";
        dynamicSetNames.type = "dlsecondIdVar";
        dynamicSetNames.numberUpdate = `${currentCoAppCount}_dlNumber`
        dynamicSetNames.imageInfo = coApplicantForm[`${currentCoAppCount}_dlsecondIdVar`] ? coApplicantForm[`${currentCoAppCount}_dlsecondIdVar`] : '';

        break;
      case "Voter ID":
      case "voterId":
        dynamicSetNames.frontSideVal = ''
        dynamicSetNames.varName = `${currentCoAppCount}_voterIdsecondBackIdVar`;
        dynamicSetNames.Number =
          coApplicantForm[`${currentCoAppCount}_voterIdsecondIdVar`] && coApplicantForm[`${currentCoAppCount}_voterIdsecondIdVar`]['value'] ? coApplicantForm[`${currentCoAppCount}_voterIdsecondIdVar`]["value"] : coApplicantForm[`${currentCoAppCount}_voterIdsecondBackIdVar`] && coApplicantForm[`${currentCoAppCount}_voterIdsecondBackIdVar`]["value"] ? coApplicantForm[`${currentCoAppCount}_voterIdsecondBackIdVar`]["value"] : '';
        dynamicSetNames.labelTwo = "Valid Voter ID";
        dynamicSetNames.type = "voterIdsecondIdVar";
        dynamicSetNames.numberUpdate = `${currentCoAppCount}_voterIdNumber`;
        dynamicSetNames.imageInfo = coApplicantForm[`${currentCoAppCount}_voterIdsecondIdVar`] ? coApplicantForm[`${currentCoAppCount}_voterIdsecondIdVar`] : '';
        break;
      case "Passport":
      case "passport":
        dynamicSetNames.varName = `${currentCoAppCount}_passportBacksecondIdVar`;
        let { value: passNum, ...frontVal } = coApplicantForm[`${currentCoAppCount}_passportsecondIdVar`] && coApplicantForm[`${currentCoAppCount}_passportsecondIdVar`]['value'] ? coApplicantForm[`${currentCoAppCount}_passportsecondIdVar`] : coApplicantForm[`${currentCoAppCount}_passportBacksecondIdVar`] && coApplicantForm[`${currentCoAppCount}_passportBacksecondIdVar`] && coApplicantForm[`${currentCoAppCount}_passportBacksecondIdVar`]["value"] ? coApplicantForm[`${currentCoAppCount}_passportBacksecondIdVar`] : "";
        dynamicSetNames.Number = passNum;
        dynamicSetNames.frontSideVal = frontVal;
        dynamicSetNames.labelTwo = "Valid Passport";
        dynamicSetNames.type = "passportsecondIdVar";
        dynamicSetNames.numberUpdate = `${currentCoAppCount}_passportNumber`
        dynamicSetNames.imageInfo = coApplicantForm[`${currentCoAppCount}_passportsecondIdVar`] ? coApplicantForm[`${currentCoAppCount}_passportsecondIdVar`] : '';
        break;
      default:
        if (addressProofProcVarName === 'Passport') {
          dynamicSetNames.varName = `${currentCoAppCount}_passportBacksecondIdVar`;
          dynamicSetNames.Number =
            coApplicantForm[`${currentCoAppCount}_passportsecondIdVar`] ? coApplicantForm[`${currentCoAppCount}_passportsecondIdVar`]["value"] : coApplicantForm[`${currentCoAppCount}_passportNumber`]["value"];
          dynamicSetNames.labelTwo = "Valid Passport";
          dynamicSetNames.type = "passportsecondIdVar";
          dynamicSetNames.numberUpdate = `${currentCoAppCount}_passportNumber`
        }
        break;
    }
  }
  return dynamicSetNames;
}


//get id proof based address and populate to that fields
export function getIdProofBasedAddr(formVal: any, idProof: any) {
  let addrValObj = {};
  const { varName: backImgNamge } = idProofDocsnames(idProof, 'CoApp_Family', formVal)
  const { processName: backImgName } = idProofFirstPageNames(idProof, 'CoApp_Family')

  if (formVal[backImgNamge] && formVal[backImgNamge].valueInfo && formVal[backImgNamge].valueInfo.address) {
    const addrObj = formVal[backImgNamge].valueInfo.address
    const addrValObjOne = getAddressDynamically(addrObj, addrValObj)
    addrValObj = { ...addrValObjOne }
  }
  if (formVal[backImgName] && formVal[backImgName].valueInfo && formVal[backImgName].valueInfo.address) {
    const aadrTwoObj = formVal[backImgName].valueInfo.address
    const addrValObjTwo = getAddressDynamically(aadrTwoObj, addrValObj)
    addrValObj = { ...addrValObjTwo }
  }
  return addrValObj;
}

function getAddressDynamically(addrObj: any, addrValObj: any) {

  let newAddrObj: any = {};
  for (let [key, value] of Object.entries(addrObj)) {
    if (addrValObj[key] !== value && value && (key !== 'district' && key !== 'locality' && key !== 'state' && key !== 'city')) {
      newAddrObj[key] = value

    }
  }
  return newAddrObj
}

//language string 
export function languageStringSet(pageHeading: string, coAppString: any, partnerString: any, DirectorString: any, coAppCnt: any) {
  let labels: any = {};
  let count: any = '';

  if (pageHeading === 'Co-Applicant') { labels = { ...coAppString } }
  if (pageHeading.includes('Partner')) {
    if (coAppCnt > 2) count = pageHeading.replace('Partner', '');
    labels = { ...partnerString }
  }
  if (pageHeading.includes('Director')) {
    if (coAppCnt > 2) count = pageHeading.replace('Director', '');
    labels = { ...DirectorString }
  }
  if (labels.labelOne && labels.labelOne.includes('zzzz')) labels.labelOne = labels.labelOne.replace('zzzz', count)
  if (labels.labelTwo && labels.labelTwo.includes('zzzz')) labels.labelTwo = labels.labelTwo.replace('zzzz', count);
  return labels
}



//co applicant type based label add
export function coApplicantTypeHandler(pageHeading: any, coApp: any, pvtltd: any, partnership: any) {
  let count: any;
  let languageStrins: any = {}
  if (pageHeading === 'Co-Applicant') {
    languageStrins = { ...coApp }
  }
  if (pageHeading.includes('Partner')) {
    count = pageHeading.replace('Partner', '');
    languageStrins = { ...partnership }
  }
  if (pageHeading.includes('Director')) {
    count = pageHeading.replace('Director', '');
    languageStrins = { ...pvtltd }
  }
  if (languageStrins.labelOne.includes('zzzz')) languageStrins.labelOne = languageStrins.labelOne.replace('zzzz', count);
  if (languageStrins.labelTwo.includes('zzzz')) languageStrins.labelTwo = languageStrins.labelTwo.replace('zzzz', count);
  return languageStrins;
}

//serlock report 


//getOvdVarName 
export function OvdIdProof(path: any) {
  if (path.includes('Ovd')) return 'otherIdProof';
  return 'otherIdProof'
}

export function resetIdProof(custType: string) {
  let valueType = { value: '', valueInfo: {}, type: 'string' }
  return {
    [`${custType}_passportNumber`]: { ...valueType },
    [`${custType}_voterIdNumber`]: { ...valueType },
    [`${custType}_dlNumber`]: { ...valueType },
    [`${custType}_passportFileNumber`]: { ...valueType },
    [`${custType}_passportDoi`]: { ...valueType },
    [`${custType}_otherIdProof`]: { ...valueType },
  }

}

export async function mblNumUrnDataCompate(payload: any) {
  try {
    const {
      mobileNumber, applicationId, variable, baseProcessVarName
    } = payload
    const mobileDedupe: any = await mobileNumDedupe({ "phoneNumber": mobileNumber, "application_id": applicationId });
    if (!mobileDedupe || mobileDedupe === 'apiFailed') return false
    let getUrn = customeGet(mobileDedupe, 'primary_urn.individual', null);
    if (getUrn && variable && getUrn !== 'nan') {
      const getexitUrn = customeGet(variable, `${baseProcessVarName}_existCustUrnData.value.urnNo`, null);
      return getUrn && getexitUrn && getUrn !== getexitUrn ? false : mobileDedupe;
    } else return mobileDedupe;


  } catch (error) {
    return false;
  }
}