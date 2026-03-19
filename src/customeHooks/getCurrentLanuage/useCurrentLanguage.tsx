import { useSelector } from "react-redux";
import {
  loginRegPageTitles,
  acknowledgement,
  eligibilityCheckLabel,
  mainApplicantTitles,
} from "../../assets/languageStrings/Headline/Titile";
import { acknowledgementString } from "../../assets/languageStrings/acknowledgmentString/acknowledgementContent";
import { buttonStrings } from "../../assets/languageStrings/buttons/buttonText";
import {
  mobileNumberSendOtpString,
  eligibilityCheckWelcomePageLabels,
} from "../../assets/languageStrings/inputLabels/inputLabel";
import { eligibilityCheckLabels } from "../../assets/languageStrings/eligigbilityCheckSectionLabels/eligibilityCheckSectionLabels";
import { contackUsStrings } from "../../assets/languageStrings/contackUsScreenStrings/contactUseScreenStrings";
import { eligibleSuccessFailureLabels, taskCompletionStepString } from "../../assets/languageStrings/eligibleSuccessFailureStrings/eligibleSuccessFailureStrings";
import { monthYearTranslate } from "../../assets/languageStrings/monthYeartranslate/monthYeartranslate";

import { mapingValuesMainApplicant } from "../../assets/languageStrings/MainApplicant/mainApplicantMapingValues";
import { addressIsIncomplete, doclistMsg, mainApplicantLabels, toolTipMsg } from "../../assets/languageStrings/MainApplicant/mainApplicantLabels";
import { uploadLabels } from "../../assets/languageStrings/uploadLabels/uploadlabel";
import { currentResiAddressString } from "../../assets/languageStrings/currentResiAddress/currentResiAddress";
import { coApplicantLabels } from "../../assets/languageStrings/coApplicant/coApplicantLabel";
import { businessDetailsSuccessFailure } from "../../assets/languageStrings/BusinessDetails/businessDetails";
import { existingCustomer } from "../../assets/languageStrings/ExistingCustomer/existingCustLang";
import { customeGet } from "../../component/MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";

//phone number and otp compoent headings
export const useGetInstanceId = () => {
  return useSelector((state: any) => state.loginReg.instanceID);
}

export const useLanguageString = () => {
  let currentLanguageVal = useSelector((state: any) => state.loginReg.selectLanguage);
  return (currentLanguageVal && currentLanguageVal?.valueInfo?.currentLanguage) || "English";
}
export const useLoginRegPage = () => {
  let values = useLanguageString()
  let { loanAppFormConsent, digitalForm, title: pageTitle, confirmOtpHeader } = loginRegPageTitles[values];

  // let otpSendTo = otpSendToStrins[values].title;


  const { verifyOtp: verifyOtpBtn, resendOtpString: resendOtp, sentOpt: sendOtpButtonString, verifyProceed } = buttonStrings[values];
  let { mobileNumberLabel, coAppMobile, coAppEmail, title: mobileNumbeOtpSend, sendOtp } = mobileNumberSendOtpString[values];

  return {
    pageTitle, digitalForm,
    sendOtpButtonString,
    values,
    verifyOtpBtn,
    resendOtp, confirmOtpHeader,
    otpSendTo: mobileNumberLabel.otpSendTo,
    mobileNumbeOtpSend, sendOtp, verifyProceed,
    mobileNumberLabel, coAppMobile, coAppEmail, loanAppFormConsent
  };
};


// acknowledgement heading and content
export const useAcknowledgementTitleAndContent = () => {
  //page title
  let values = useLanguageString()

  //  page content
  let pageTitle = acknowledgement[values].title;

  //button text
  let pageButton = buttonStrings[values].acceptBtn;

  let pageContent = acknowledgementString[values];
  return { pageTitle, pageContent, pageButton };
};

//eligibilityCheck
export const useEligibilityCheck = () => {
  let values = useLanguageString()


  //  next btn
  let { nextButton: nextBtn, capture, sendLink, submit } = buttonStrings[values];

  //welcome title
  let {
    welcomeTitle,
    eligibilityCheckTitle,
    eligibileCompleteTitle,
    conntackUsTitle,
    processing, eligibilityFail
  } = eligibilityCheckLabel[values];

  return {
    nextBtn,
    welcomeTitle,
    eligibilityCheckTitle,
    eligibileCompleteTitle,
    conntackUsTitle,
    processing, capture, sendLink, eligibilityFail, submit
  };
};

//eligibilityCheck
export const useEligibilityCheckSectionString = () => {
  let languageValues = useLanguageString()
  //welcome title
  let {
    howOldyourBusinessLabel,
    averageTurnOveLabel,
    requiredLoanAmoundLabel,
    preferredEmi,
    businessTypeLabels,
    mainBusinessSectorLabel,
    specificBusinessSectorLabel,
    purposeOfYourLoanLabels,
    panCardNumber,
    applicantname, optional, assetPurchase,businessStructure,preEligibility,enhancementOfHervikas,memorandoDetails
  } = eligibilityCheckLabels[languageValues];

  //welcome page labels
  let {
    businessName,
    businessPinCode,
    emailAddressOptionalStrins, getInTouch
  } = eligibilityCheckWelcomePageLabels[languageValues];



  //business type sector subsector mainsector labels

  return {
    howOldyourBusinessLabel,
    averageTurnOveLabel,
    requiredLoanAmoundLabel,
    preferredEmi,
    businessName,
    businessPinCode,
    emailAddressOptionalStrins,
    businessTypeLabels,
    mainBusinessSectorLabel,
    specificBusinessSectorLabel,
    purposeOfYourLoanLabels,
    languageValues,
    getInTouch, panCardNumber,
    applicantname, optional, assetPurchase,
    businessStructure,preEligibility,enhancementOfHervikas,memorandoDetails
  };
};

//contack use translation

export const useContackUsTranslation = () => {
  let values = useLanguageString()

  let {
    helpLabel,
    tollFreeLabel,
    monToFriLabel,
    callUsLabel,
    emailUsAnyTimeLabel,
  } = contackUsStrings[values];

  //eligible failure

  let { failureLabel, successLabel, applcationInProgress, apiFailure,failureErrorMsg } = eligibleSuccessFailureLabels[values],
    { eligibility, kycVerification, incomVerification, loanApproval, threeStepToGo, twoStepToGo, twoStepComplete, threeStepComplete, fourStepComplete } = taskCompletionStepString[values]

  return {
    helpLabel,
    tollFreeLabel,
    monToFriLabel,
    emailUsAnyTimeLabel,
    callUsLabel,failureErrorMsg,
    failureLabel,
    successLabel, applcationInProgress, apiFailure,
    eligibility, kycVerification, incomVerification, loanApproval, threeStepToGo, twoStepToGo, twoStepComplete, threeStepComplete, values, fourStepComplete
  };
};

//months and Year translate

export const useMonthAndYearTranslation = () => {
  let values = useLanguageString()
  let { MonthLabel, YearLabel } = monthYearTranslate[values];
  return { MonthLabel, YearLabel, values };
};

//mainApplicant
export const useMainApplicantMapingValues = () => {
  let currentLanguageVal = useSelector((state: any) => state.loginReg);
  let loanCurrentLanguageVal = useSelector((state: any) => state.loan)
  let values = "";

  if (loanCurrentLanguageVal !== undefined && loanCurrentLanguageVal.existingValues !== undefined && loanCurrentLanguageVal.existingValues["eligibilityPrefferedLanguage"] !== undefined && loanCurrentLanguageVal.existingValues["eligibilityPrefferedLanguage"].value) {
    values = loanCurrentLanguageVal.existingValues["eligibilityPrefferedLanguage"].value;
  } else {
    values = customeGet(currentLanguageVal, 'selectLanguage.valueInfo.currentLanguage', 'English')

  }


  //maping values
  let {
    businessRegistration,
    chooseCoApplicantProceed,
    genderMaping_values
  } = mapingValuesMainApplicant['English'];

  //labels
  let {
    businessRegisteredAsLabel,
    highestEducationLevelLabel,
    chooseCoApplicantLabel,
    genderlabels,
    howManyPartnerDoesYouHave, currentResiAddressList, chooseRelativeCoapp, whiteBgImage, isthisCurrentResiAddress,
  } = mainApplicantLabels[values];

  //titles
  let {
    businessRegistrationTitle,
    kycMainApplicantTitle,
    DocumentListTitle,
    KycPrimaryPartner,
    kycPrimaryDirector, kycpartnerAndDir
  } = mainApplicantTitles[values];

  //next button
  let { nextButton, retry } = buttonStrings[values],

    //doclist value
    { required,
      preferred,
      docListTitle,
      mainAppKycNeedDoc,
      coAppKycNeedDoc,
      needDoc,
      anyOneProofOfId, mainAppDocListFooter } = doclistMsg[values]

  //uploade labels
  let { UploadYour, individualPanCard, aadharCard, aadharImg, clickhereToUpload, voterId, dl, passPort, bankStatement, voterIdUpload,
    dlUpload,
    passportUpload, passportImg,
    bankUpload, rendalAgreUpload,
    bankStatementBottomLabel, rendalAgreement, rendalAgreementBottomLabel, voterIdImg } = uploadLabels[values];

  //tooltip msg 
  let { uploadAadharAndPanToolTip, existingAdharToolTip, coAppNewFlow, coAppExistFlow, coAppFamilyFlow } = toolTipMsg[values]


  return {
    //maping values
    businessRegistration,
    chooseCoApplicantProceed,
    genderMaping_values,

    //labels
    businessRegisteredAsLabel,
    highestEducationLevelLabel,
    chooseCoApplicantLabel,
    genderlabels,
    howManyPartnerDoesYouHave,
    currentResiAddressList, chooseRelativeCoapp, whiteBgImage, isthisCurrentResiAddress,

    //main applicant titles
    businessRegistrationTitle,
    kycMainApplicantTitle,
    DocumentListTitle,
    KycPrimaryPartner,
    kycPrimaryDirector, kycpartnerAndDir,

    //nex button
    nextButton,
    retry, values,

    //uploade section labels
    UploadYour,
    individualPanCard,
    aadharCard, aadharImg,
    clickhereToUpload,
    uploadAadharAndPanToolTip, existingAdharToolTip,
    coAppNewFlow, coAppExistFlow, coAppFamilyFlow,
    voterId, dl, passPort, bankStatement,
    bankStatementBottomLabel, rendalAgreement, rendalAgreementBottomLabel,
    voterIdUpload,
    dlUpload, rendalAgreUpload,
    passportUpload, passportImg,
    bankUpload, voterIdImg,
    //doclist valusw
    required,
    preferred,
    docListTitle,
    mainAppKycNeedDoc,
    coAppKycNeedDoc,
    needDoc,
    anyOneProofOfId, mainAppDocListFooter,

  };
};

export const useAdressCardString = () => {
  let values = useLanguageString()
  let { incompleteAddOne, incompleteAddTwo, missingDocumentValues, aadharBasedAddr, loanType
  } = addressIsIncomplete[values];
  return { incompleteAddOne, incompleteAddTwo, missingDocumentValues, aadharBasedAddr, loanType }
}



//type current address 
export const useCurrentResiAddress = () => {
  let values = useLanguageString()
  let { typeBelowAddr,
    residenceAddr,
    houseNo,
    adressLine,
    landMark,
    street,
    pinCode,
    locality } = currentResiAddressString[values]

  return {
    typeBelowAddr,
    residenceAddr,
    houseNo,
    adressLine,
    landMark,
    street,
    pinCode,
    locality
  }

};

//co applicant labels
export const useCoApplicantLabels = () => {
  let values = useLanguageString()


  let { coAppIdProofList, heading, educationStatus, idProof, coAppImage, selectIdProof, coAppaddressProof,
    isCoAppCorrectAddress, typeCoAppAdd, selectAddrDoc, gender, coAppDeletion,coAppAlsoCoOwner,reporteeDetails } = coApplicantLabels[values]
  return {
    coAppIdProofList, heading, educationStatus, idProof, coAppImage, selectIdProof, coAppaddressProof,
    isCoAppCorrectAddress, typeCoAppAdd, selectAddrDoc, gender, coAppDeletion,coAppAlsoCoOwner,reporteeDetails
  }
}


///businessDetail
export const useBusinessDetailsLabels = () => {
  let values = useLanguageString()
  let { documentLists, udyogAdhar, chooseBusinessRegProof, uploadGstCertificate, businessPan,
    shopEstables, tradeLicence, factoryRegCert, smaillScale, regNumAreaCod, udyogAdharNumber, matchBusinessAdd,matchBusinessAddPvt,
    businessAddProof, businessRendalAgg, businessBankDoc, buisnessElectricBill, kycVerify, kycSuccess, registrationProof,
    udyogRegNumber, businessAddTit, specialCase, kycComplete, businessDetalsHeading, businessWaterBill, businessTelephoneBill, udyamAadhaarRegCert, doNotHave, udyogAdhaar,
    salesTaxNum,
    salesTaxUpload,
    industCertUpload,
    districIndCert,
    smallScall,
    facRegCert,
    tradelicenseCert,
    businessPanNum,
    uploadeRelProofDoc,
    relTypeProof,
    relType,
    resideWithCoApp,
    areRelatedCoApp,
    telephoneBillBottom,
    phoneBill,
    waterBillBottom,
    waterBill,
    gasBillBottom,
    gasBill,
    electricBillBottom,
    electricBill,
    appFailed,
    typeOvdAdd, selectOvdAddr,
    addrProofType,
    udyogAckNum,
    udyogAckDoc,
    udyamRegNum,
    udyamRegDoc,
    documentType,
    isUdyamDataAvail,
    udyamRegLinkConvertionSendToMb, udyamRegLinkNewSendToMb,businessPermisesPic,
    vintageDeclaration

  } = businessDetailsSuccessFailure[values];

  return {
    documentLists, udyogAdhar, chooseBusinessRegProof, uploadGstCertificate, regNumAreaCod, specialCase,
    udyogRegNumber, businessPan, shopEstables, tradeLicence, factoryRegCert, smaillScale, udyogAdharNumber, businessAddTit,
    matchBusinessAdd,matchBusinessAddPvt, businessAddProof, businessRendalAgg, businessBankDoc, buisnessElectricBill, kycVerify, kycSuccess, registrationProof,
    kycComplete, businessDetalsHeading, businessWaterBill, businessTelephoneBill, udyamAadhaarRegCert, doNotHave, udyogAdhaar,
    salesTaxNum, salesTaxUpload, industCertUpload, districIndCert, smallScall, facRegCert, tradelicenseCert, businessPanNum,
    uploadeRelProofDoc, relTypeProof, relType, resideWithCoApp, areRelatedCoApp, telephoneBillBottom, phoneBill,
    waterBillBottom, waterBill, gasBillBottom, gasBill, electricBillBottom, electricBill, appFailed,
    typeOvdAdd, selectOvdAddr, addrProofType, udyogAckNum, udyogAckDoc, udyamRegNum, udyamRegDoc, documentType, isUdyamDataAvail, udyamRegLinkConvertionSendToMb, udyamRegLinkNewSendToMb,businessPermisesPic,
    vintageDeclaration
  }
}
///businessDetail
export const useExistingCustomer = () => {
  let values = useLanguageString()
  let {
    whoIsInvolved,nomineeHeader,
    loanProduct, currentCoAppDetail, belowAreYourCurrentDetails, verifyBusinessDetail, foreCloseDetail, pancardVerifyPage, newFlowToExisting, lapFlow,typeOfLoan

  } = existingCustomer[values]
  return {typeOfLoan,loanProduct,whoIsInvolved,nomineeHeader,
    currentCoAppDetail, belowAreYourCurrentDetails, verifyBusinessDetail, foreCloseDetail, pancardVerifyPage, newFlowToExisting, lapFlow
  }
}