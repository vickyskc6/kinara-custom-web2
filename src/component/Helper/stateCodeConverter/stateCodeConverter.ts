export const stateCodeConverter = [
  { state: "andhra pradesh", code: "AP" },
  { state: "arunachal pradesh", code: "AR" },
  { state: "assam", code: "AS" },
  { state: "bihar", code: "BR" },
  { state: "chattisgarh", code: "CG" },
  { state: "delhi", code: "DL" },
  { state: "goa", code: "GA" },
  { state: "gujarat", code: "GJ" },
  { state: "haryana", code: "HR" },
  { state: "himachal pradesh", code: "HP" },
  { state: "jammu and kashmir", code: "JK" },
  { state: "jharkhand", code: "JH" },
  { state: "karnataka", code: "KA" },
  { state: "kerala", code: "KL" },
  { state: "lakshadweep islands  ", code: "LD" },
  { state: "madhya pradesh", code: "MP" },
  { state: "maharashtra", code: "MH" },
  { state: "manipur", code: "MN" },
  { state: "meghalaya", code: "ML" },
  { state: "mizoram", code: "MZ" },
  { state: "nagaland", code: "NL" },
  { state: "odisha", code: "OD" },
  { state: "pondicherry", code: "PY" },
  { state: "ounjab", code: "PB" },
  { state: "rajasthan", code: "RJ" },
  { state: "sikkim", code: "SK" },
  { state: "tamil nadu", code: "TN" },
  { state: "telangana", code: "TS" },
  { state: "tripura", code: "TR" },
  { state: "uttar pradesh", code: "UP" },
  { state: "uttarakhand", code: "UK" },
  { state: "west bengal", code: "WB" },
  { state: "andaman and nicobar islands", code: "AN" },
  { state: "chandigarh", code: "	CH" },
  { state: "dadra & nagar haveli and daman & diu	", code: "DNHDD" },
  { state: 'ladakh', code: 'LA' },
  { state: 'other territory', code: "OT" }
];

export const countryCode = (stateCode: any) => {

  let stateVal = stateCode.toLowerCase().trim();
  let value = stateCodeConverter.filter((value: any, inde: any) => {
    if (value.state.trim() === stateVal) {
      let codeValue = value.code.trim();
      return codeValue;
    }
    return '';
  });
  return value[0].code.trim();
};


//state covert to upper case ==> Tamil Nadu 

export const stateNameFormate = (stateName: any) => {

  let lowerCaseStateName = stateName.toLocaleString().toLowerCase().split(' '),
    formattedValues = lowerCaseStateName.map((splitedStateName: any) => {

      if (lowerCaseStateName.length > 1) {
        return splitedStateName.charAt(0).toUpperCase() + splitedStateName.slice(1)

      } else {
        return lowerCaseStateName[0].charAt(0).toUpperCase() + lowerCaseStateName[0].slice(1)

      }

    }
    )
    return formattedValues.join(' ')
}