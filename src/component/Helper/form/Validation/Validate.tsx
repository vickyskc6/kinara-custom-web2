// import validator from "validator";

import { message } from "antd";

// export const validate = (values: any) => {
//     let error: any = {};

//     if(values.eligibilityCheck) {
//       let { businessName,email,loanAmount } = values.eligibilityCheck;
//       // if(!validator.isEmail(email)){
//       //   error.eligibilityCheck['email']='Invalid Email'
//       // }
//       if(loanAmount <300000) {
//         error.loanAmount='Plase select valid amound'
//       }
//     }
//     if(!values.check) {
//       error.check='hass error god'
//     }

//   return error;
// };

//required field validation

export const required = (value: any) => { return (value && value.value && value.value.toString().trim() ? undefined : "Required Field !") };

//udyog aadhar number
export const udyogAadharNum = (value: any) => {
  if (value.value) return !/^([A-Z|a-z]{2}[0-9]{2}[A-Z|a-z|0-9]{1}[0-9]{7})$/gi.test(value.value) ? 'Please provide a valid udyog number' : undefined;
}
export const udyogRegistration = (value: any) => {
  // eslint-disable-next-line no-useless-escape
  if (value.value) return !/^[UDYAM]{5}[-]{1}[A-Z|a-z]{2}[-]{1}[0-9]{2}[-]{1}[0-9]{7}$/gmi.test(value.value) ? 'Please provide valid register number' : undefined;

}
// email validation
export const email = (value: any) =>
  value && value.value.toString().trim() && !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(value.value.toString().trim())
    ? "Invalid email address"
    : undefined;

//passport number validation
export const passportNumberValidate = (number: any) => {
  const regex = new RegExp("^[a-zA-Z]{1}[0-9]{7}$");
  if (number.value.length === 8) return !regex.test(number.value) ? 'Please provide valid number' : '';
}
//passport number validation
export const voterIdNumberValidate = (number: any) => {
  const regex = new RegExp("^[a-zA-Z]{3}[0-9]{7}$");
  if (number.value.length === 10) return !regex.test(number.value) ? 'Please provide valid number' : '';
}
//passport number validation
export const dlNumberValidate = (number: any) => {
  //  const regex = new RegExp("^[a-zA-Z]{2}[0-9]{13}$");
  if (number.value.length > 5 && number.value.length < 21) return '';
  else return 'Please provide valid number';
}

//adharcard number validation 
export const aadharNumberValidation = (value: any) => {
  var multiplicationNo = [
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 2, 3, 4, 0, 6, 7, 8, 9, 5],
    [2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
    [3, 4, 0, 1, 2, 8, 9, 5, 6, 7],
    [4, 0, 1, 2, 3, 9, 5, 6, 7, 8],
    [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
    [6, 5, 9, 8, 7, 1, 0, 4, 3, 2],
    [7, 6, 5, 9, 8, 2, 1, 0, 4, 3],
    [8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
    [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]
  ]
  var permutationNo = [
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 5, 7, 6, 2, 8, 3, 0, 9, 4],
    [5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
    [8, 9, 1, 6, 0, 4, 3, 5, 2, 7],
    [9, 4, 5, 3, 1, 2, 6, 8, 7, 0],
    [4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
    [2, 7, 9, 3, 8, 0, 6, 4, 1, 5],
    [7, 0, 4, 6, 9, 1, 3, 2, 5, 8]
  ];
  var checksum = 0;
  var invertedNumber = value.value.split('').map(Number).reverse();
  invertedNumber.forEach(function (val: any, i: number) {
    checksum = multiplicationNo[checksum][permutationNo[(i % 8)][val]];
  })
  return checksum !== 0 ? 'Please provide Valid Aadhar number' : undefined
}


//gst number validation
// export function gstValidator(gstNum:any){
//   if(gstNum.value.toString().length<15) return'';
//   let regTest = /\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}/.test(gstNum.value)
//    if(regTest){
//       let a=65,b=55,c=36;
//       return Array['from'](gstNum.value).reduce((i:any,j:any,k:any,g:any)=>{ 
//         let p;
//          p=(p=(j.charCodeAt(0)<a?parseInt(j):j.charCodeAt(0)-b)*(k%2+1))>c?1+(p-c):p;
//          return k<14?i+p:j===((c=(c-(i%c)))<10?c:String.fromCharCode(c+b));
//       },0); 
//   }
//   return regTest ?'Please provide valid GST number':''
// }
export function gstValidator(valObj: any) {
  const { value } = valObj;
  return value.match(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/gi) !== null ? '' : 'Please provide valid gst number';
}



//pancard number validation
export const panNumberValidate = (value: any) => value && value.value && !/^(\D{5})(\d{4})(\D{1})$/i.test(value && value.value) ? 'Please provide valid pan number' : undefined;
export const dateOfBirthValidation = ((value: any) => {
  const dateStr = String(value.value).replace(/[-/]/g, '')
  if (dateStr.length === 8 || dateStr.length === 10) {
    const date = dateStr.slice(0, 2);
    const month = dateStr.slice(2, 4);
    const year = dateStr.slice(4);
    const age = getAge(`${year}/${month}/${date}`)
    console.log(age, 'validation')/* value && value.value &&  */
    if (age >= 71 || age < 21) {
      const errMsg = age >= 71 ? "Age cannot be more than 70 Years.Please provide correct age" : "Age should be more than 21 years.Please enter a valid Date of Birth"

      message.error(errMsg)
      return errMsg
    }
  }
  return undefined;
});


//min lenth validation
const minLength = (min: any) => (value: any) => {
  return (value && value.value && value.value.toString().trim().length < min ? `You must enter ${min} character values ` : undefined)
}
//max length
const maxnLength = (max: any) => (value: any) => { return (value && value.value && value.value.toString().trim().length < max ? `You must enter ${max} character values ` : undefined) }
const maxValidNum = (max: any) => (value: any) => { return (value && value.value && Number(value.value) <= max ? `Please enter minimum ${max} ` : undefined) }

export const maxValidNum1 = maxValidNum(1);

export const minLength4 = minLength(4)
export const minLength1 = minLength(1)
export const minLength2 = minLength(2)
export const minLength3 = minLength(3)
export const minLength6 = minLength(6)
export const minLength8 = minLength(8)
export const minLength15 = minLength(15)
export const minLength12 = minLength(12)
export const minLength20 = minLength(20)

export const maxnLength7 = maxnLength(7)
export const minLength10 = minLength(10)
export const maxLength10 = maxnLength(10)
export const validAmount = ((value: any) => {
  return parseInt(value.value) >= 1000 ? '' : 'Please enter valid amount'
})
const validateNumberValue = (number: number) => (value: any) => { return Number(value.value) >= number ? '' : 'invalid input' };
export const validateNumber = validateNumberValue(1);
export const zeroInput = validateNumberValue(0);

//mobile number validation separate functionality
export const validateMobile = (mobilenumber: any) => {
  let validateNum: any;
  if (mobilenumber && mobilenumber.value) {
    validateNum = mobilenumber.value
  } else {
    validateNum = mobilenumber;
  }
  var regmm = '^([0|+[0-9]{1,5})?([6-9]{1}[0-9]{9})$';
  var regmob = new RegExp(regmm);
  if (regmob.test(validateNum)) {
    return;
  } else {
    return false || "invalid mobile number";
  }
}

//regex for remove special character
export const removeSpecialCharacter = (value: any) => {
  return value && value.value && value.value.replace(/[^a-zA-Z0-9]/g, '');
}



// export function getAge(dateString: any) {
//   var today = new Date();

//   var birthDate = new Date(dateString);
//   var age = today.getFullYear() - birthDate.getFullYear();
//   var m = today.getMonth() - birthDate.getMonth();

//   if ((m < 0) || (m === 0 && today.getDate() < birthDate.getDate())) {
//     age--;
//   }
//   return age;
// }

export function getAge(dateString: any) {
  var now: any = new Date();
  var today = new Date(now.getYear(), now.getMonth(), now.getDate());
  console.log(today)
  var yearNow = now.getYear();
  var monthNow = now.getMonth();
  var dateNow = now.getDate();

  var dob: any = new Date(dateString);

  var yearDob = dob.getYear();
  var monthDob = dob.getMonth();
  var dateDob = dob.getDate();
  var age: any = {};

  let yearAge = yearNow - yearDob;
  let monthAge, dateAge;
  if (monthNow >= monthDob)
    monthAge = monthNow - monthDob;
  else {
    yearAge--;
    monthAge = 12 + monthNow - monthDob;
  }

  if (dateNow >= dateDob)
    dateAge = dateNow - dateDob;
  else {
    monthAge--;
    dateAge = 31 + dateNow - dateDob;

    if (monthAge < 0) {
      monthAge = 11;
      yearAge--;
    }
  }

  age = {
    years: yearAge,
    months: monthAge,
    days: dateAge
  };
  return age.years;
}


export const rePaymentDueDate = (value: any): string => {
  if (value?.valueInfo?.date === 'Valid' && value.value.toString().length === 8) {
    const inputDate = new Date(value.valueInfo.dateIsoFormate);
    const currentDate = new Date();
    let errorMsg;
    if (currentDate.getDate() > inputDate.getDate() && currentDate.getMonth() >= inputDate.getMonth() ) errorMsg = 'Repayment due date is less than the current date. Please Check';
    else errorMsg = inputDate.getDate() > 5 ? 'Invalid Repayment Due Date' : '';
    errorMsg && message.info(errorMsg);
    return errorMsg;
  } return 'Invalid Repayment Due Date'

};
function monthDiff(date1: any, date2: any) {
  let months;
  months = (date2.getFullYear() - date1.getFullYear()) * 12;
  months -= date1.getMonth() + 1;
  months += date2.getMonth();
  return months <= 0 ? 0 : months;
}



export function invoiceDateValidation(value: any) {
  console.log("eeeee")
  if (value?.valueInfo?.date === 'Valid' && value.value.toString().length === 8) {
    const inputDate = new Date(value.valueInfo.dateIsoFormate);
    const currentDate = new Date();
    let errorMessage;
    if (monthDiff(inputDate, currentDate) > 3) {
      errorMessage = 'This invoice is not eligible for Discounting as it is three months old';
    } else errorMessage = (inputDate.getDate() > currentDate.getDate() || inputDate.getFullYear() > currentDate.getFullYear() || inputDate.getMonth() > currentDate.getMonth()) ? 'You cannot select a future date.' : '';
    errorMessage && message.info(errorMessage)
    return errorMessage;
  } return 'Invalid Invoice Date'
}
