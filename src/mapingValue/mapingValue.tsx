

export const DocsProof_Mapping = [
  { docCat: 'OVD', label: "Driver’s Licence", value: "dl", id: "dl", number: '_dlNumber' },
  { docCat: 'OVD', label: "Voter ID", value: "voterId", id: "voterId", number: '_voterIdNumber' },
  { docCat: 'OVD', label: "Passport", value: "passport", id: "passport", number: '_passportNumber' },
  { label: "Bank Statement", value: "BankStatement", id: "BankStatement", number: '' },
  // { label: "Rental Agreement", value: "RentalAgreement", id: "RentalAgreement", number: '' },
  { label: "Latest Property Tax Receipt", value: "PropertyTaxReceipt", docCat: 'OTHER', number: '', id: 'PropertyTaxReceipt' },
  { label: "Telephone Bill", id: 'TelephoneBill', value: "TelephoneBill", docCat: 'OTHER', number: '' },
  { label: "Electricity Bill", id: 'ElectricityBill', value: "ElectricityBill", docCat: 'OTHER', number: '' },
  { label: "Water Bill", id: 'WaterBill', value: "WaterBill", docCat: 'OTHER', number: '' },
  { label: "Gas Bill", id: 'GasBill', value: "GasBill", docCat: 'OTHER', number: '' },
  { docCat: 'OVD', label: "Do Not Have", value: "doNotHave", id: "doNotHave", number: '' },
];





// /////////////////


export const getOvdMapping = () => DocsProof_Mapping.filter((obj: any) => obj.docCat === 'OVD');

export const propertyDocsTypeCat = [
  { label: 'Latest Title Deed / Sale Deed', value: 'latestSaleDeed', ImgParam: 'saleDeed_Img', RegNoParam: 'saleDeed_No', DocParam: 'saleDeed' },
  { label: 'Revenue document - Khata / Patta / Chitta Adangal / 7/12 ', value: 'khataCertificate', ImgParam: 'khata_Img', RegNoParam: 'khata_No', DocParam: 'khata' },
  { label: 'Encumbrance Certificate', value: 'encumbranceCertificate', ImgParam: 'encumbrance_Img', RegNoParam: 'encumbrance_No', DocParam: 'encumbrance' },
  { label: 'Latest Tax Paid Receipt', value: 'latestTaxPaidReceipt', ImgParam: 'taxPaidReceipt_Img', RegNoParam: 'taxPaidReceipt_No', DocParam: 'taxPaidReceipt' }
];





export const BusinessReg_pvtMap = [
  { label: 'Business Pan', value: 'Business_Pan', regType: "PAN", ImgParam: 'BusReg_PAN_Img', RegNoParam: 'BusReg_PAN_No', dedupeChkType: 'pan', kinaraMapName: 'PAN' },
  { label: 'Memorandum of Association', value: 'Memorandum_of_Association', regType: "Memorandum of Association", ImgParam: 'BusReg_MOA_Img', RegNoParam: 'BusReg_MOA_No', dedupeChkType: 'memorandumofassociation', kinaraMapName: 'Memorandum of Association' },
  { label: 'Articles of Association', value: 'Articles_of_Association', regType: "Articles of Association", ImgParam: 'BusReg_AOA_Img', RegNoParam: 'BusReg_AOA_No', dedupeChkType: 'articlesofassociation', kinaraMapName: 'Articles of Association' },
  { label: 'Certificate of Incorporation', value: 'Certification_of_Incorporation', regType: "Certificate of Incorporation", ImgParam: 'BusReg_CIN_Img', RegNoParam: 'BusReg_CIN_No', dedupeChkType: 'certificateofincorporation', kinaraMapName: 'Certificate of Incorporation' },
  { label: 'Board Resolution Certificate', value: 'BoardResolution_Certificate', regType: "Board Resolution Certificate", ImgParam: 'BusReg_BoardResolution_Img', RegNoParam: 'BusReg_BoardResolution_No', dedupeChkType: 'boardresolutioncertificate', kinaraMapName: 'Board Resolution Certificate' },
];


export const selectBusinessRegistrationProofDocs = [
  { code: { addr: '', reg: 'RT004' }, id: 'Business_Pan', label: 'Business Pan', value: 'Business_Pan', regType: "PAN", ImgParam: 'BusReg_PAN_Img', RegNoParam: 'BusReg_PAN_No', dedupeChkType: 'pan', kinaraMapName: 'Business Pan Card No' },
  { code: { addr: '', reg: 'RT008' }, id: 'ShopEstablishment_Certificate', label: 'Shop & Establishment Certificate', value: 'ShopEstablishment_Certificate', regType: "S & E", ImgParam: 'BusReg_ShopESTCert_Img', RegNoParam: 'BusReg_ShopESTCert_No', dedupeChkType: 's&e', kinaraMapName: 'S & E' },
  { code: { addr: '', reg: 'RT013' }, id: 'TradeLicense_Certificate', label: 'Trade License Certificate', value: 'TradeLicense_Certificate', regType: "Trade License Certificate", ImgParam: 'BusReg_TradeLicenseCert_Img', RegNoParam: 'BusReg_TradeLicenseCert_No', dedupeChkType: 'tradelicensecertificate', kinaraMapName: 'Trade License Certificate' },
  { code: { addr: '', reg: 'RT014' }, id: 'FactoryRegistration_Certificate', label: 'Factory Registration Certificate', value: 'FactoryRegistration_Certificate', regType: "Factory Registration Certificate", ImgParam: 'BusReg_FactoryRegCert_Img', RegNoParam: 'BusReg_FactoryRegCert_No', dedupeChkType: 'factoryregistrationcertificate', kinaraMapName: 'Factory Registration Certificate' },
  { code: { addr: '', reg: 'RT002' }, id: 'SmallScaleIndustry_Certificate', label: 'Small Scale Industry Certificate', value: 'SmallScaleIndustry_Certificate', regType: "SSI No", ImgParam: 'BusReg_SSICert_Img', RegNoParam: 'BusReg_SSICert_No', dedupeChkType: 'ssino', kinaraMapName: 'SSI No' },
  { code: { addr: '', reg: 'RT006' }, id: 'DistrictIndustrial_Certificate', label: 'District/Industrial Certificate', value: 'DistrictIndustrial_Certificate', regType: "District/Industrial Certificate", ImgParam: 'BusReg_DistrictIndusCert_Img', RegNoParam: 'BusReg_DistrictIndusCert_No', dedupeChkType: 'districtindustrialcertificate', kinaraMapName: 'District/Industrial Certificate' },
  { code: { addr: '', reg: 'RT025' }, id: 'SalesTax_Certificate', label: 'Sales Tax Certificate', value: 'SalesTax_Certificate', regType: "Sales Tax Certificate", ImgParam: 'BusReg_SalesTaxCert_Img', RegNoParam: 'BusReg_SalesTaxCert_No', dedupeChkType: 'salestaxcertificate', kinaraMapName: 'Sales Tax Certificate' },
];

export const BusinessVintageProofs = [
  { label: 'Latest Electricity Bill', value: 'latestElectricityBill',id:'latestElectricityBill', ImgParam: 'latestElectricityBillImg' },
  { label: 'Latest Water Bill', value: 'latestWaterBill',id:'latestWaterBill', ImgParam: 'latestWaterBillImg' },
  { label: 'Latest Telephone Bill', value: 'latestTelephoneBill',id:'latestTelephoneBill', ImgParam: 'latestTelephoneBillImg' },
  { label: ' Business Pan', value: 'businessPan',id:'businessPan', ImgParam: 'businessPanImg' },
  { label: 'Shop & Establishment Certificate', value: 'shopEstablishmentCertificate',id:'shopEstablishmentCertificate', ImgParam: 'shopEstablishmentCertificateImg' },
  { label: 'Trade License Certificate', value: 'tradeLicenseCertificate',id:'tradeLicenseCertificate', ImgParam: 'tradeLicenseCertificateImg' },
  { label: 'Factory Registration Certificate', value: 'factoryRegistrationCertificate',id:'factoryRegistrationCertificate', ImgParam: 'factoryRegistrationCertificateImg' },
  { label: 'Small Scale Industry Certificate', value: 'smallScaleIndustryCertificate',id:'smallScaleIndustryCertificate', ImgParam: 'smallScaleIndustryCertificateImg', },
  { label: 'District/Industrial Certificate', value: 'districtIndustrialCertificate',id:'districtIndustrialCertificate', ImgParam: 'districtIndustrialCertificateImg' },
  { label: 'Sales Tax Certificate', value: 'salesTaxCertificate',id:'salesTaxCertificate', ImgParam: 'salesTaxCertificateImg' },
  { label: 'Old Printed Invoice or Purchase Bills', value: 'oldPrintedInvoiceorPurchaseBills',id:'oldPrintedInvoiceorPurchaseBills', ImgParam: 'oldPrintedInvoiceorPurchaseBillsImg' },
  { label: 'Old ITR’s on Business Name', value: 'oldITRonBusinessName',id:'oldITRonBusinessName', ImgParam: 'oldITRonBusinessNameImg' },
  { label: 'Old Dated Business Bank Statement', value: 'oldDatedBusinessBankStatement',id:'oldDatedBusinessBankStatement', ImgParam: 'oldDatedBusinessBankStatementImg' },
  { label: 'Old Rental Agreement on Business Name or Proprietor Name, Premises used for same Business.', value: 'oldRentalAggreement',id:'oldRentalAggreement', ImgParam: 'oldRentalAggreementImg' },
  { label: 'GST returns – earlier dated', value: 'GSTRetrunsEarlierDated',id:'GSTRetrunsEarlierDated', ImgParam: 'GSTRetrunsEarlierDatedImg' },
  { label: 'Utility bills which are in business name', value: 'utilityBillswithBusinessName',id:'utilityBillswithBusinessName', ImgParam: 'utilityBillswithBusinessNameImg' },
  { label: 'Any other valid proof (to be verified by Field Credit)', value: 'otherBusinessVitageProof',id:'otherBusinessVitageProof', ImgParam: 'otherBusinessVitageProofImg' },
  { label: "Don't Have", value: 'dontHaveVintageProof',id:'dontHaveVintageProof', ImgParam: 'dontHaveVintageProofImg' },
]












export const BusinessAddr_Map = [
  {dedupeChkType: 's&e', code: { addr: 'BV005' }, label: 'Shop & Establishment Certificate', value: 'ShopEstablishment_Certificate', id: 'ShopEstablishment_Certificate', regType: "S & E", ImgParam: 'busAddr_ShopESTCert_Img', RegNoParam: 'busAddr_ShopESTCert_No' },
  {dedupeChkType: 'tradelicensecertificate', code: { addr: 'BV006' }, label: 'Trade License Certificate', value: 'TradeLicense_Certificate', id: 'TradeLicense_Certificate', regType: "Trade License Certificate", ImgParam: 'busAddr_TradeLicenseCert_Img', RegNoParam: 'busAddr_TradeLicenseCert_No' },
  {dedupeChkType: 'factoryregistrationcertificate', code: { addr: 'BV007' }, label: 'Factory Registration Certificate', value: 'FactoryRegistration_Certificate', id: 'FactoryRegistration_Certificate', regType: "Factory Registration Certificate", ImgParam: 'busAddr_FactoryRegCert_Img', RegNoParam: 'busAddr_FactoryRegCert_No' },
  {dedupeChkType: 'ssino', code: { addr: 'BV008' }, label: 'Small Scale Industry Certificate', value: 'SmallScaleIndustry_Certificate', id: 'SmallScaleIndustry_Certificate', regType: "SSI No", ImgParam: 'busAddr_SSICert_Img', RegNoParam: 'busAddr_SSICert_No' },
  {dedupeChkType: 'districtindustrialcertificate', code: { addr: 'BV009' }, label: 'District/Industrial Certificate', value: 'DistrictIndustrial_Certificate', id: 'DistrictIndustrial_Certificate', regType: "District/Industrial Certificate", ImgParam: 'busAddr_DistrictIndusCert_Img', RegNoParam: 'busAddr_DistrictIndusCert_No' },
  {dedupeChkType: 'salestaxcertificate', code: { addr: 'BV010' }, label: 'Sales Tax Certificate', value: 'SalesTax_Certificate', id: 'SalesTax_Certificate', regType: "Sales Tax Certificate", ImgParam: 'busAddr_SalesTaxCert_Img', RegNoParam: 'busAddr_SalesTaxCert_No' },
  {dedupeChkType: 'pan', code: { addr: 'BV018' }, label: "Do Not Have", value: "doNotHave", id: "doNotHave", regType: "", ImgParam: '', RegNoParam: '' },
  // { label: "Don't Have", value: 'none' ,id:'none'},
];
export const educationStatusMaping = [
  { id: 1, status: "Below SSLC" },
  { id: 2, status: "10th pass" },
  { id: 3, status: "12th pass" },
  { id: 4, status: "ITI/Diploma" },
  { id: 5, status: "Graduate" },
  { id: 6, status: "Post Graduate or above" },
]

//docuemnt address proof labels

export const addressProofDocs: any = [
  {
    parsertype: 'withoutParser',
    name: "Applicant_AddrProofBankStatement_Img",
    idProofCode: 'AD005',
    proofType: "Bank Statement",
    labelOne: "Upload your",
    labelTwo: "Latest Bank Statement",
    bottomLabel: "Important Note:Bank Statement must be less than 2 months old.",
    sherlockData: '',
    proofVal: 'BankStatement'
  },
  {
    idProofCode: { id: 'ID004', addr: 'AD003' },
    proofType: "Driver’s Licence",
    labelOne: "Upload your",
    labelTwo: "Valid Driver’s Licence",
    name: "dlsecondIdVar",
    name2: "dlsecondBackIdVar",
    NumUpdate: "dlNumber",
    numUpdateName: "DL_NUMBER",
    sherlockData: 'dl',
    proofVal: 'dl'
  },
  {
    idProofCode: { id: 'ID008', addr: 'AD009' },
    proofType: "Voter ID",
    labelOne: "Upload your",
    labelTwo: "Valid Voter ID",
    name: "voterIdsecondIdVar",
    NumUpdate: "voterIdNumber",
    name2: "voterIdsecondBackIdVar",
    existingValType: "Voter Card",
    numUpdateName: "VOTER_ID_NBR",
    updateValue: 'voterId',
    sherlockData: 'voterId',
    proofVal: 'voterId'
  },
  {
    idProofCode: { id: 'ID001', addr: 'AD001' },
    proofType: "Passport",
    name: "passportsecondIdVar",
    NumUpdate: "passportNumber",
    name2: "passportBacksecondIdVar",
    labelOne: "Upload your",
    labelTwo: "Valid Passport",
    numUpdateName: "PASSPORT",
    sherlockData: 'passport',
    proofVal: 'passport'
  },
  {
    parsertype: 'withoutParser',
    idProofCode: 'AD006',
    proofType: "Latest Property Tax Receipt",
    labelOne: "Upload your",
    labelTwo: "Valid Latest Property Tax Receipt",
    name: "Applicant_AddrProofPropertyTaxReceipt_Img",
    bottomLabel: "",
    sherlockData: '',
    proofVal: 'PropertyTaxReceipt'
  },
  {
    parsertype: 'withoutParser',
    idProofCode: 'AD010',
    proofType: "Telephone Bill",
    labelOne: "Upload your",
    labelTwo: "Valid Telephone bill",
    name: "Applicant_AddrProofTelephoneBill_Img",
    bottomLabel: "Important Note: Telephone bill   must be less than 2 months old.",
    sherlockData: '',
    proofVal: 'TelephoneBill'
  },
  {
    parsertype: 'withoutParser',
    idProofCode: 'AD007',
    proofType: "Water Bill",
    labelOne: "Upload your",
    labelTwo: "Valid Water bill",
    name: "Applicant_AddrProofWaterBill_Img",
    bottomLabel: "Important Note: Water bill  must be less than 2 months old.",
    sherlockData: '', proofVal: 'WaterBill'
  },
  {
    parsertype: 'withoutParser',
    idProofCode: 'AD008',
    proofType: "Electricity Bill",
    labelOne: "Upload your",
    labelTwo: "Valid Electricity bill",
    name: "Applicant_AddrProofElectricityBill_Img",
    bottomLabel: "Important Note: Electricity bill  must be less than 2 months old.",
    sherlockData: '', proofVal: 'ElectricityBill'
  },
  {
    parsertype: 'withoutParser',
    idProofCode: 'AD004',
    proofType: "Gas Bill",
    labelOne: "Upload your",
    labelTwo: "Valid Gas bill",
    name: "Applicant_AddrProofGasBill_Img",
    bottomLabel: "Important Note: Gas bill  must be less than 2 months old.",
    sherlockData: '', proofVal: 'GasBill'
  },
];


export function getDocuProofTypeBasedOnId({ id, document, type }: { id: string | any, document: any | any, type: string }) {
  return document.find((item: any) => {
    const compareId = item?.proofVal?.toLowerCase()?.replace(/\s/g, '');
    if (id?.toLowerCase()?.replace(/\s/g, '') === compareId) return item;
    else return false;
  })
}

///exit card maping values

export const mainAPPlicantExitCard = [
  {
    topLabelOne: "Are you sure you DO NOT want to continue the process?",
    topLabelTwo:
      " A Co-Applicant is REQUIRED to apply for a collateral-free loan from Kinara Capital.",
    bodyLabel:
      "Click the arrow below to select a Co-Applicant and continue or click Exit to end the application.",
  },
];

export const existCust_CoAppChangeMap = [
  { label: "Death of co applicant", value: "DeathOfCoapplicant", proofName: 'Death certificate', docType: 'common' },
  { label: "Marital status", value: "MaritalStatus", proofName: 'Marriage certificate/Marriage Invitation card / Photo', docType: 'common' },
  { label: "Divorced", value: "Divorced", proofName: 'Court issued document/certificate', docType: 'common' },
  { label: "Change - In partners", value: "ChangeInPartners", proofName: 'Reconstitution deed', docType: 'partner' },
  { label: "Change - In directors", value: "ChangeInDirectors", proofName: 'Form 32', docType: 'pvt' }
];

export const property_categoryTypeMap = [
  { label: 'Residential', value: 'residential' },
  { label: 'Commercial', value: 'commercial' },
  { label: 'Land', value: 'land' },
  { label: 'Industrial Shed', value: 'industrial shed' },
  { label: 'Residential Cum Commercial', value: 'residential cum commercial' },
  { label: 'Agriculture Property', value: 'agriculture property' }
];

export const property_occupencyTypeMap = [
  { label: 'Self Occupied', value: 'self occupied' },
  { label: 'Partially Self Occupied', value: 'partially self occupied' },
  { label: 'Fully Tenanted', value: 'fully tenanted' },
  { label: 'Vacant', value: 'vacant' }
];

export const ownershipTypeMap = [
  { label: 'Freehold', value: 'freehold' },
  { label: 'Leasehold', value: 'leasehold' },
]

export const yesNoData = [
  { label: 'Yes', value: 'YES', id: 'YES' },
  { label: 'No', value: 'NO', id: 'NO' },]
export const property_ownerRelationMap = [
  { label: 'Spouse', value: 'spouse' },
  { label: 'Parent', value: 'parent' },
  { label: 'Child', value: 'child' },
  { label: 'Siblings', value: 'siblings' },
  { label: 'Others', value: 'others' },
];


// stl loan amount 
export const stlLoanAmt = [
  { label: '50000', value: '50000' },
  { label: '75000', value: '75000' },
  { label: '100000', value: '100000' },
  { label: '125000', value: '125000' },
  { label: '150000', value: '150000' },
  { label: '200000', value: '200000' },
]

//end mainAPplicant messages

export const endMainApplicant = [
  {
    msgOne: "We are sorry to see you go Thank you for your time",
    msgTwo: "Please reach out with any questions",
  },
];

export const genderMaping_values = [
  { id: "male", gender: "Male" },
  { id: "Female", gender: "Female" },
  { id: "Other", gender: "Other" },
];

//co applicant id proof
export const coApplicantIdProof = [
  { label: "Driver’s Licence", id: "dl", value: "Driver’s Licence" },
  { label: "Voter ID", id: "voterId", value: "Voter ID" },
  { label: "Passport", id: "passport", value: "Passport" },
  { label: "Do Not Have", value: "doNotHave", id: "doNotHave", number: '' },
];

//curren address acknowledgement

export const isYourCurrentAddress = [
  { id: "yes", select: "Yes" },
  { id: "no", select: "No" },
];
export const addressProofType = [
  { id: "Udyog Aadhaar", select: "MSME(Udyog Aadhar/Udyam)" },
  { id: "Udyam", select: "MSME(Udyog Aadhar/Udyam) " },
  { id: 'GST', select: "GST" }
];

//type coApplicant address
export const coApplicantResidentAddress = [
  { language: "english", labelOne: "Type below  ", labelTwo: "Current Residential Address" },
];


//co applicant resident address proof label
export const coApplicantResidentAddressProofDocs = [
  {
    language: "english",
    labelOne: "Upload ANY ONE as ",
    labelTwo: "Proof of zzzzz Current Residential Address",
  },
];

//business address proof

export const businessAddressProof = [
  { label: 'Registration Documents', id: 'Registration_documents' },
  { id: "Latest_Electricity_Bill", label: "Latest Electricity Bill" },
  { label: 'Latest Water Bill', id: 'Latest_Water_Bill' },
  { label: 'Latest Telephone Bill', id: 'Latest_Telephone_Bill' },
  { label: "Do Not Have", value: "doNotHave", id: "doNotHave", number: '' },

];

//business address proof docs

export const businessAddressProofDocs: any = {

  Latest_Electricity_Bill: {
    labelTwo: "Latest Electricity Bill",
    bottomLabel: "",
    name: "Latest_Electricity_Bill_Img",
    number: 'Latest_Electricity_Bill_No'
  },
  Latest_Water_Bill: {
    labelTwo: "Latest Water Bill",
    bottomLabel: "",
    name: "Latest_Water_Bill_Img",
    number: 'Latest_Water_Bill_No',
  },
  Latest_Telephone_Bill: {
    labelTwo: "Latest Telephone Bill",
    bottomLabel: "",
    name: "Latest_Telephone_Bill_Img",
    number: 'Latest_Telephone_Bill_No'
  },
};

//business details document uploader dynamic names and labels

export const existingCustomerFieldNames: any = {
  businessName: "eligibile_BusinessName",
  email: "emailAddress",
  pincodeofBusiness: "pincode",
  // subsector:'subsector'
};
export function existingCustomerMainApp(variable: string, addrType?: string, addressOnly: boolean = false) {

  const addressVar: any = {
    doorNo: `Applicant_${addrType}_AddrHNo`,
    // :'Applicant_Resi_AddrLine_1',
    // :'Applicant_Resi_AddrLine_2',
    locality: `Applicant_${addrType}_AddrLocality`,
    street: `Applicant_${addrType}_AddrStreet`,
    landmark: `Applicant_${addrType}_AddrLandMark`,
    pincode: `Applicant_${addrType}_AddrPincode`,
    district: `Applicant_${addrType}_AddrDistrict`,
    state: `Applicant_${addrType}_AddrState`,
  }


  let variableConstructor: any = {
    panNumber: "panCardNumber",
    fatherName: "Applicant_fatherName",
    dob: "dateOfBirth",
    gender: "gender",
    businessOwnerName: "businessOwnerName",
    customerName: "businessOwnerName",
    businessRegisteredAs: "businessRegistered",
    applicantAadharFront: 'adharCard',
    applicantAadharBack: 'aadharCardAnotherSide',
    applicantPanCard: "panCardVar",
    ...addressVar
    // :'Applicant_Resi_AddrCity',
  }
  return addressOnly ? addressVar[variable] : variableConstructor[variable];
};

//co applicant existing values
export const coApplicantExistingValue = (procVarName: string, userType: any, addrtype: string, getAddressOnly: boolean = false) => {

  const addressVariable: any = {
    district: `${userType}_${addrtype}_AddrDistrict`,
    state: `${userType}_${addrtype}_AddrState`,
    doorNo: `${userType}_${addrtype}_AddrHNo`,
    landmark: `${userType}_${addrtype}_AddrLandMark`,
    locality: `${userType}_${addrtype}_AddrLocality`,
    pincode: `${userType}_${addrtype}_AddrPincode`,
    street: `${userType}_${addrtype}_AddrStreet`,
  }

  let dynamicNameVal: any = {
    coApplicantEmail: `${userType}_emailAddress`,
    coapplicantName: `${userType}_businessOwnerName`,
    customerName: `${userType}_businessOwnerName`,
    identityProof: "CoApp_Family_otherIdProof",
    mobileNumber: `${userType}_mobileNumber`,
    panNumber: `${userType}_panCardNumber`,
    proofNo: 'proofNo',
    dob: `${userType}_dateOfBirth`,
    fatherName: `${userType}_fatherName`,
    gender: `${userType}_gender`,
    addressProofNo: 'addressProofNo',

    coApplicantIdProofNo: "",
    ...addressVariable,
    //    coApplicantIdProofNo: "ACZPV6316R"
    //    coApplicantURN: "0000000007000487"

    //    loanId: "2217"
    //    villageName: ""
  };
  return getAddressOnly ? addressVariable[procVarName] : dynamicNameVal[procVarName];
};

export const gettingImgVar = (varName: any, userType: any) => {
  let data: any = {
    coApplicantAadharFront: `${userType}_aadharVar`,
    coApplicantAadharBack: `${userType}_aadharBackVar`,
    coApplicantPanCard: `${userType}_panCardVar`,
  }
  return data[varName]
}

export const businessDetailsProcessVarName: any = {
  doorNo: "Applicant_Business_AddrHNo",
  // :"Applicant_Business_AddrLine_1",
  // :"Applicant_Business_AddrLine_2",
  // :"Applicant_Business_AddrLocality",
  street: "Applicant_Business_AddrStreet",
  landMark: "Applicant_Business_AddrLandMark",
  pincodeofBusiness: "Applicant_Business_AddrPincode",
  district: "Applicant_Business_AddrDistrict",
  state: "Applicant_Business_AddrState",
  // :"Applicant_Business_AddrCity",
  uploadBusinessKYC: "Applicant_BusinessRegProof",
};

//machine details and macine coutnt

export const machineDetails: any = {
  totalNoofMachines: "machineryCount",
  machineType: "AssetMachineType",
  model: "",
  manufacturerName: "",
};

export const coAppRelationDetails = [
  { data: "Spouse" },
  { data: "Father" },
  { data: "Mother" },
  { data: "Son" },
  { data: "Daughter" },
  { data: "Brother" },
  { data: "Sister" },
  { data: "Daughter in Law" },
  { data: "Son in Law" },

]


export const relationshipProof = [
  { data: 'Marriage Certificate', id: 'MarriageCertificate', label: 'Marriage Certificate', value: 'MarriageCertificate' },
  { data: 'SSLC Marks Card', id: 'SSLCMarksCard', label: 'SSLC Marks Card', value: 'SSLCMarksCard' },
  { data: 'Pancard', id: 'Pancard', label: 'Pan Card', value: 'Pancard' },
  { data: 'Passport', id: 'Passport', label: 'Passport', value: 'Passport' },
  { data: 'Driving License', id: 'DrivingLicense', label: 'Driving License', value: 'DrivingLicense' },
  { data: 'Voter ID', id: 'VoterId', label: 'Voter ID', value: 'VoterId' },
  { data: 'Birth Certificate', id: 'BirthCertificate', label: 'Birth Certificate', value: 'BirthCertificate' },
  { data: 'Ration Card', id: 'RationCard', label: 'Ration Card', value: 'RationCard' },
  { data: 'Aadhaar Card', id: 'AadhaarCard', label: 'Aadhaar Card', value: 'AadhaarCard' },
];


//machinery proof
export const machineProofData = [
  { rest: 'annualMaintenance', label: 'AMC (Annual Maintenance)', value: 'AMC' },
  { rest: 'salesAgreement', label: 'Sale Agreement', value: 'SaleAgreement' },
  { rest: 'sparePurchase', label: 'Spares Purchased Receipt', value: 'SparesPurchasedReceipt' },
  { rest: 'balanceSheet', label: 'Balance Sheet Extract', value: 'BalanceSheetExtract' },
  { rest: 'serviceReceipt', label: 'Service Receipt', value: 'ServiceReceipt' },
  { rest: 'saleDeed', label: 'Sale Deed', value: 'SaleDeed' },
  { rest: 'purchaseInvoice', label: 'Purchase Invoice', value: 'PurchaseInvoice' },
]

/* ********* Business Constitution ************ */

export const businessConstitutionData = () => {
  return [
    { label: "Proprietor", id: 'Proprietorship / One Person Company' },
    { label: " Partnership", id: 'Partnership Firm' },
    { label: "Private Limited company", id: 'Private Limited Company' },
  ]
}


export const buyerDesignation = () => [
  { id: 'Self', label: 'Self (owner/partner/director)' },
  { id: 'Manager', label: 'Manager' },
  { id: 'AccountsPerson', label: 'Accounts Person' },
]
export const monthlyTurnover_Map = [
  { value: "0-49999", label: "0 - 49999" },
  { value: "50000-99999", label: "50000 - 99999" },
  { value: "100000-499999", label: "100000 - 499999" },
  { value: "500000-2000000", label: "500000 - 2000000" },
  { value: ">2000000", label: ">2000000" }
]

export const emailTypeMapping = [{ id: 'EMAIL01', label: "Personal" }, { id: 'EMAIL02', label: "Office" }]

export const language = [
  { value: 'PL006', id: "English", label: "English", language: "English" },
  { value: 'PL008', id: "Kannada", label: "Kannada", language: "ಕನ್ನಡ" },
  { value: 'PL001', id: "Tamil", label: "Tamil", language: "தமிழ்" },
  { value: 'PL009', id: "Marathi", label: "Marathi", language: "मराठी" },
  { value: 'PL011', id: 'Hindi', label: 'Hindi', language: "हिन्दी" },
  { value: 'PL010', id: "Gujarati", label: "Gujarati", language: "ગુજરાતી" },
  { value: 'PL007', id: "Telugu", label: "Telugu", language: "తెలుగు" },
];

export const numberOfTenants = [
  { value: '1', id: "1", label: "1 Tenant" },
  { value: '2', id: "2", label: "2 Tenants" },
  { value: '3', id: "3", label: "3 Tenants" },
  { value: '3+', id: "3+", label: "More than 3 Tenants" },

]