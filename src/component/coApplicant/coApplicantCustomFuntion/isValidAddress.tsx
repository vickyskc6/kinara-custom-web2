export const isValidAddressHandler = (
  aadharCardFullAddress: any,
  curretnResiAddress: any,
  baseProcessVarName: any
) => {
  
  let coApplicantFullAddress: any = {};

  if (curretnResiAddress[`coApplicant_AddrHNo`]) {
    coApplicantFullAddress.AddrHNo = curretnResiAddress.coApplicant_AddrHNo["value"];
    coApplicantFullAddress.AddrLine_1 = curretnResiAddress.coApplicant_AddrLine_1["value"];
    coApplicantFullAddress.AddrLine_2 = curretnResiAddress.coApplicant_AddrLine_2["value"];
    coApplicantFullAddress.AddrLocality = curretnResiAddress.coApplicant_AddrLocality["value"];
    coApplicantFullAddress.AddrLandMark = curretnResiAddress.coApplicant_AddrLandMark["value"];
    coApplicantFullAddress.AddrPincode = curretnResiAddress.coApplicant_AddrPincode["value"];
    coApplicantFullAddress.AddrStreet = curretnResiAddress.coApplicant_AddrStreet?.value;
    coApplicantFullAddress.AddrDistrict = curretnResiAddress.coApplicant_AddrDistrict["value"] || curretnResiAddress.coApplicant_AddrDistrict;
    coApplicantFullAddress.AddrState = curretnResiAddress.coApplicant_AddrState["value"] || curretnResiAddress.coApplicant_AddrState;
    coApplicantFullAddress.AddrCity = curretnResiAddress.coApplicant_AddrCity["value"] ||curretnResiAddress.coApplicant_AddrCity;
  }else if (aadharCardFullAddress["aadharCardAddress"][`${baseProcessVarName}_aadhaar`]) {
      let aadharCardAddr =
      aadharCardFullAddress["aadharCardAddress"][`${baseProcessVarName}_aadhaar`];
    coApplicantFullAddress.AddrHNo = aadharCardAddr.coApplicant_AddrHNo.value;
    coApplicantFullAddress.AddrLine_1 = aadharCardAddr.coApplicant_AddrLine_1.value;
    coApplicantFullAddress.AddrLine_2 = aadharCardAddr.coApplicant_AddrLine_2.value;
    coApplicantFullAddress.AddrLocality = aadharCardAddr.coApplicant_AddrLocality.value;
    coApplicantFullAddress.AddrLandMark = aadharCardAddr.coApplicant_AddrLandMark.value;
    coApplicantFullAddress.AddrPincode = aadharCardAddr.coApplicant_AddrPincode.value;
    coApplicantFullAddress.AddrStreet = aadharCardAddr.coApplicant_AddrStreet?.value;
    coApplicantFullAddress.AddrDistrict = aadharCardAddr.coApplicant_AddrDistrict.value;
    coApplicantFullAddress.AddrState = aadharCardAddr.coApplicant_AddrState.value;
    coApplicantFullAddress.AddrCity = aadharCardAddr.coApplicant_AddrCity.value;

    // coApplicantFullAddress.HNO = aadharCardAddr[]
  } 
  return coApplicantFullAddress;
};

//id proof type and number

export const idProofTypeAndNumberHandler = (
  idProofValue: any,
  idProofDocs: any,
  baseName: any,
  secondIdProof: any
) => {
  let secondIdProofVarName = secondIdProof.varName;
  let proof: any, proofVal: any, idProofDetails: any, dobDetails: any;
  if (idProofDocs[baseName] && idProofDocs[secondIdProofVarName]) {
    idProofDetails =idProofDocs[baseName] && idProofDocs[baseName]["valueInfo"]["full_name"]
        ? idProofDocs[baseName]["valueInfo"]["full_name"]
        : idProofDocs[secondIdProofVarName]["valueInfo"]["full_name"];
        dobDetails = idProofDocs[baseName]["valueInfo"]["dob"]
        ? idProofDocs[baseName]["valueInfo"]["dob"]
        : idProofDocs[secondIdProofVarName]["valueInfo"]["dob"];
        // return idProofDetails,dobDetails;
  }
  if(secondIdProofVarName && idProofDocs[baseName]){
    if ( 
      idProofValue.value === "Bank_Statement_3_months" ||
      idProofValue.value === "Rental_Agreement"
      ) {
        proof = "";
      } else if (idProofValue.value === "Passport") {
        proofVal = idProofDocs[baseName]["value"];
        proof = "PASSPORT";
        // return { proof, proofVal };
    } else if (idProofValue.value === "Voter ID" ) {
      proof = "VOTER_ID_NBR";
      proofVal = idProofDocs[baseName].value;
      // return { proof, proofVal };
    } else if (idProofValue.value === "Driver’s Licence") {
      let dlVal = idProofDocs[baseName];
      proof = "DL_NUMBER";
      proofVal = dlVal.value;
    }
  }
  
  
  return { proof, proofVal, idProofDetails,dobDetails };
};
