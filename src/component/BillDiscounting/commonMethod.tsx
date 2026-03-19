import React, { ReactElement, useState } from 'react';
import { Field } from 'redux-form';
import { useSelector, useDispatch } from 'react-redux';
import { Icon } from 'antd';
import { businessConstitutionData, buyerDesignation, yesNoData } from '../../mapingValue/mapingValue';
import { combinedLabel, MobileNumber, TextBox } from '../Helper/form/antdRf/antdRF';
import { required, minLength3, email, validateMobile, minLength8, gstValidator, udyogRegistration, rePaymentDueDate, invoiceDateValidation } from '../Helper/form/Validation/Validate';
import { a8GetFunction } from '../IncomeVerification/Helper/helper';
import { uploaderComponent } from '../IncomeVerification/Helper/commonField';
import NomineeDob from '../LoanApproval/Nominee/NomineeDOB';
import CardComponent, { cardProps } from './CardComponent';
import { bureauBusiness, bureauCustomer, getCompleteFileVar } from '../../constant/Api';
import { api, serviceApi } from '../../baseUrl/baseUrl';
import { customeGet, dayDiff, ddMMYYYY } from '../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant';
import { getFieldValues, get_coApp_type_info, isBdProductAvail } from '../BusinessDetails/businessDetailsServices/BusinessDetailsServices';
import { useCustomeButtonControls } from '../../customeHooks/buttonControls/buttonControls';
import { sectionpopulatore } from '../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection';
import { reporteeCountUpdate, reporteeCurrentCountUpdate } from '../../store/actions/mainApplicantActionCreator';
import { reporteeCurrCountUpdate, reporteeTotalCountUpdate } from '../../store/actions/coApplicantActionCreator';

export type BillDiscountingString = {
    buyerDetailsHeadTitle: string,
    buyerBusinessName: string,
    businessConstitution: string,
    isGstAvailable: string,
    gstNumber: string,
    businessRegistration: string,
    registrationNum: string,
    contactPerson: string,
    mobileNumber: string,
    emailId: string,
    buyerBusinessAddr: string,
    designation: string,
    doYouWantAddMoreBuyer: string,
    invoiceDetails: string,
    chooseBuyerToAddInvoice: string,
    uploadInvoice: string,
    invoiceRefNum: string,
    invoiceAmt: string,
    invoiceData: string,
    paymentTermsDay: string,
    invoiceDueDate: string,
    rePaymentDueDate: string,
    doYouWantAddInvoice: string,
    doYouWantDeleteBuyer: string,
    selectBuyerYouWishTotDelete: string,
    buyerWillBeDeleted: string,
    clickOkToDelete: string,
    buyersHaveBeenDeleted: string,
    pleaseProceedWithApplicant: string,
    doYouWantDeleteInvoice: string,
    selectTheInvoiceWishToDelete: string,
    selectedInvoiceWillDelete: string,
    invoiceHaveBeenDeleted: string,
    thereIsNoInvoiceAdded: string,
    addInvoiceDetails: string,
}

interface propNames {
    buyerName: string, buyerConstitutionName: string, gstRegisteredName: string,
    buyerBusinessName: string,
    businessConstitution: string,
    isGstAvailable: string
}

type InputField = {
    name: string
    minLength?: number,
    maxLength?: number,
    labelOne: string,
    labelTwo: string,
    validateArr: any,
    smallTextLabel?: boolean,
    type?: string,
    maxVal?: number | string,
    moreSpace?: boolean,
    fontBold?: boolean, rupeesFormate?: boolean
    isEmail?: boolean
    errorMsg?: any,
    upperCase?: boolean
    disabledField?: boolean, textAlign?: boolean | any

}

export function DobField(name: string, labelOne: string, labelTwo: string = '', isDisabled = false, validation = [], filedType = 'dob') {
    let validationArr = filedType === "dob" ? [required, minLength8].concat(validation) : validation;
    console.log(validationArr)
    return (<>
        <div>
            {combinedLabel(labelOne, labelTwo)}
        </div>
        <Field
            component={NomineeDob}
            placeholder="Type here"
            labelOne={"Give Us Your "}
            validate={validationArr}
            labelTwo={""}
            isDisabled={isDisabled}
            name={name}
        />
    </>)
}
export function inputField({
    name,
    minLength = 3,
    maxLength = 25,
    labelOne,
    labelTwo,
    validateArr, smallTextLabel = false,
    type = 'text',
    ...rest
}: InputField): ReactElement {
    return (
        <Field
            type={type}
            component={TextBox}
            placeholder="Type here"
            minLength={minLength}
            maxLength={maxLength}
            labelOne={labelOne}
            labelTwo={labelTwo}
            validate={validateArr}
            name={name}
            smallTextLabel={smallTextLabel}
            {...rest}
        />
    )
}

export function BuyerNameConstitution({ buyerName, buyerConstitutionName, gstRegisteredName, ...rest }: propNames): ReactElement {



    const businessConstitutionProps: cardProps = {
        dataName: 'label',
        sizeCard: 'md-card',
        centerAlignCard: '',
        data: businessConstitutionData(),
        className: false,
        labelOne: rest.businessConstitution,
        labelTwo: "",
        name: buyerConstitutionName,
        validate: [required],
        callbackFun(e) {
            console.log('event')
        }
    }

    const isBuyerHaveGstProps: cardProps = {
        dataName: 'label',
        sizeCard: 'md-card',
        centerAlignCard: '',
        data: yesNoData.map(v => ({ label: v.label, id: v.value })),
        className: false,
        labelOne: rest.isGstAvailable,
        labelTwo: "",
        name: gstRegisteredName,
        validate: [required],
        callbackFun(e) {
            console.log('event')
        }
    }
    console.log('element')
    return (<>

        {inputField({ name: buyerName, labelOne: rest.buyerBusinessName, labelTwo: '', validateArr: [required, minLength3] })}
        <CardComponent {...businessConstitutionProps} />
        <CardComponent {...isBuyerHaveGstProps} />

    </>)

}

type BuyerName = {
    gstNum: string, contactPerson: string, designation: string,
    registrationNum: string, registrationType: string, languageStr: BillDiscountingString
}

export function BuyerNameDesignation({ gstNum, contactPerson, designation, registrationNum, registrationType, languageStr }: BuyerName) {

    const designationProps: cardProps = {
        dataName: 'label',
        sizeCard: 'md-card',
        centerAlignCard: '',
        data: buyerDesignation(),
        className: false,
        labelOne: languageStr.designation,
        labelTwo: "",
        name: designation,
        validate: [required],
        callbackFun(e) {
            console.log('event')
        }
    }
    const registerNumberValidation = [required, minLength3];
    if (["MSME", "Udyam_RegNo"].includes(registrationType)) registerNumberValidation.push(udyogRegistration)
    return (<>
        {registrationNum && inputField({ name: registrationNum, labelOne: languageStr.registrationNum, labelTwo: '', validateArr: registerNumberValidation })}
        {gstNum && inputField({ name: gstNum, labelOne: languageStr.gstNumber, labelTwo: '', validateArr: [required, minLength3, gstValidator] })}
        {inputField({ name: contactPerson, labelOne: languageStr.contactPerson, labelTwo: '', validateArr: [required, minLength3] })}
        <CardComponent {...designationProps} />

    </>)
}


export function mobileNumber({ name, labelOne, labelTwo }: { name: string, labelOne: string, labelTwo: string }) {
    return (<Field
        name={name}
        component={MobileNumber}
        labelOne={labelOne}
        labelTwo={labelTwo}
        validate={[required, validateMobile]}
    />)
}

export function MobileNumberEmail({ emailName, mobileNumName, languageStr }: { mobileNumName: string, emailName: string, languageStr: BillDiscountingString }) {
    return (<>

        {mobileNumber({ name: mobileNumName, labelOne: languageStr.mobileNumber, labelTwo: '' })}
        {inputField({ name: emailName, labelOne: languageStr.emailId, labelTwo: '', validateArr: [email, required] })}
    </>)
}

export function DoYouWantDelete({ deleteType, itemList, formValue, callBack, languageStr }: { deleteType: string, itemList: { label: string, id: string }[], formValue: object | any, callBack: (str: string) => void, languageStr: BillDiscountingString }) {
    let yesNoLabel = deleteType === 'buyer' ? {
        labelOne: languageStr.doYouWantDeleteBuyer,
        labelTwo: languageStr.selectBuyerYouWishTotDelete,
        nameOne: 'deleteBuyerDetails',
        nameTwo: 'selectBuyerList',

    } : {
        labelOne: languageStr.doYouWantDeleteInvoice,
        labelTwo: languageStr.selectTheInvoiceWishToDelete,
        nameOne: "deleteInvoiceDetails",
        nameTwo: "selectInvoiceList"
    }
    const doYouWantDeleteData: cardProps = {
        dataName: 'label',
        sizeCard: 'xs-card',
        centerAlignCard: '',
        data: yesNoData.map(v => ({ label: v.label, id: v.value })),
        className: false,
        labelOne: yesNoLabel.labelOne,
        labelTwo: "",
        name: yesNoLabel.nameOne,
        validate: [required],
        callbackFun(e) {
            const delItem = a8GetFunction({ object: formValue, path: `${yesNoLabel.nameTwo}.valueInfo.value`, defValue: null });
            if (e.id.toLowerCase() === 'yes' && delItem) {
                callBack(delItem)
            } else if (e.id.toLowerCase() === 'no') callBack('')
        }
    }
    const selectItem: cardProps = {
        dataName: 'label',
        sizeCard: 'lg-card',
        centerAlignCard: '',
        data: itemList,
        className: false,
        labelOne: yesNoLabel.labelTwo,
        labelTwo: "",
        name: yesNoLabel.nameTwo, validate: [required],
        callbackFun(e) {
            const delDecision = a8GetFunction({ object: formValue, path: `${yesNoLabel.nameOne}.value`, defValue: null })
            if (delDecision && delDecision.toLowerCase() === 'yes') {
                callBack(e.id)
            } else if (delDecision && delDecision.toLowerCase() === 'no') callBack('')
        }
    }

    return (<>
        <CardComponent {...doYouWantDeleteData} />
        <CardComponent {...selectItem} />
    </>)
}

type InvoiceNumImg = {
    imgName: string,
    amtName: string,
    refNumberName: string, count: number, languageStr: BillDiscountingString
}
export function InvoiceNumAmtImg({
    imgName,
    amtName,
    refNumberName, count, languageStr
}: InvoiceNumImg) {
    return (<>
        {uploaderComponent({ labelOne: languageStr.uploadInvoice, name: imgName, type: 'withoutParser', sizeCard: 'md-box' })}
        {inputField({ name: refNumberName, minLength: 2, maxLength: 20, labelOne: languageStr.invoiceRefNum, labelTwo: '', validateArr: [required] })}
        {inputField({ name: amtName, minLength: 2, maxLength: 8, labelOne: languageStr.invoiceAmt, labelTwo: '', validateArr: [required], type: 'number' })}
    </>)
}

type InvoiceDueRepaymentDateProps = { invoiceDate: string, paymentTerm: string, invoiceDue: string, rePaymentDue: string, languageStr: BillDiscountingString }
export function InvoiceDueRepaymentDate({ invoiceDate, paymentTerm, invoiceDue, rePaymentDue, languageStr }: InvoiceDueRepaymentDateProps): JSX.Element {
    const dueDateValidation: any = [rePaymentDueDate]
    const invoiceDateValidate: any = [invoiceDateValidation]
    return (<>
        {DobField(invoiceDate, languageStr.invoiceData, '', false, invoiceDateValidate)}
        {inputField({ name: paymentTerm, minLength: 1, maxLength: 3, labelOne: languageStr.paymentTermsDay, labelTwo: '', validateArr: [required], maxVal: 999, })}
        {DobField(invoiceDue, languageStr.invoiceDueDate, '', true)}
        {DobField(rePaymentDue, languageStr.rePaymentDueDate, '', true, dueDateValidation)}
    </>)
}

type RupeeInputType = {
    name: string,
    minLength: number | string,
    maxLength: number | string,
    labelOne: string,
    labelTwo: string,
    maxVal: number | string,
    errorMsg: string,
    smText: boolean,
    validation?: any
}

export function rupeeInput(props: RupeeInputType) {
    const { name, minLength, maxLength,
        labelOne,
        labelTwo, maxVal, errorMsg, smText, ...rest } = props;
    const extraValidation = rest.validation ? rest.validation : [];
    return <>
        <Field
            name={name}
            type={"number"}
            component={TextBox}
            minLength={minLength}
            maxLength={maxLength}
            labelOne={labelOne}
            labelTwo={labelTwo}
            maxVal={maxVal}
            placeholder={"Enter here"}
            validate={[required, ...extraValidation]}
            errorMsg={errorMsg}
            moreSpace={true}
            fontBold={true}
            rupeesFormate={true}
            textAlign={'center'}
            smallTextLabel={smText}

        />
    </>
}


export function sleep(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export const getSubmoduleInfo = (submodule: any) => ({
    submoduleType: submodule.replace(/[0-9]/g, '') || "",
    submoduleNo: submodule.match(/\d+/g) ? Number(submodule.match(/\d+/g).toString()) : "",
    submoduleLabel: submodule === 'Applicant' ? 'Applicant' : submodule.startsWith('CoApp_Family') ? 'CoApplicant-1' :
        submodule.startsWith('Guarantor') && submodule.match(/\d+/g) ? `Guarantor-${Number(submodule.match(/\d+/g).toString())}` :
            submodule.startsWith('CoApp') && submodule.match(/\d+/g) ? `CoApplicant-${Number(submodule.match(/\d+/g).toString())}` : ""
})

export const genderMdmMapping = (gender:string):string => {
    const mapping:Record<string,string> = {
      male  :"GN001",
      gn001  :"GN001",
      gn002  :"GN002",
      female  :"GN002"
    }
    return mapping[gender.toLowerCase()]
} 

export async function bureauCustomerScreening({ formValue, customerType }: { formValue: unknown | any, customerType: string }): Promise<any> {

    try {
        if (!customerType) throw new Error('Please provide valid customer type');
        if (!formValue || !Object.keys(formValue).length) throw new Error('Please Provide valid form data');


        // const currentAddrType = 'Resi', address = getcustomerCompleteAddr(formValues, custType, currentAddrType);
        const custType = customerType.toLowerCase() === 'applicant' ? 'Applicant' : customerType;
        const pincode = customeGet(formValue, `${custType}_Resi_AddrPincode.value`, '').toString()
        const state = customeGet(formValue, `${custType}_Resi_AddrState.value`, null)
        const city = customeGet(formValue, `${custType}_Resi_AddrCity.value`, null)
        const door = customeGet(formValue, `${custType}_Resi_AddrHNo.value`, null)
        const line1 = customeGet(formValue, `${custType}_Resi_AddrLine_1.value`, null)
        const line2 = customeGet(formValue, `${custType}_Resi_AddrLine_2.value`, null)
        const locality = customeGet(formValue, `${custType}_Resi_AddrLocality.value`, null)
        const street = customeGet(formValue, `${custType}_Resi_AddrStreet.value`, null)
        const district = customeGet(formValue, `${custType}_Resi_AddrDistrict.value`, null);
        const landmark = customeGet(formValue, `${custType}_Resi_AddrLandMark.value`, null);

        const reportId = customeGet(formValue, 'Applicant_reportId.value', null);

        const addressline = `${door} ${line1} ${line2} ${locality} ${street} ${landmark} ${city} ${state} ${district} ${pincode}`;
        const isApplicantFlow = custType === 'Applicant';
        let uid_No = isApplicantFlow ? customeGet(formValue, `aadharNumber.value`, '') : customeGet(formValue, `${custType}_aadharNumber.value`, '');
        let customer_Name = isApplicantFlow ? `${customeGet(formValue, `businessOwnerName.value`, null)} ${customeGet(formValue, `${custType}_fatherName.value`, null)}` : `${customeGet(formValue, `${custType}_businessOwnerName.value`, null)} ${customeGet(formValue, `${custType}_fatherName.value`, null)}`;
        const gender = isApplicantFlow ? customeGet(formValue, 'gender.value', '') : customeGet(formValue, `${custType}_gender.value`, '')
        let mobile_no = isApplicantFlow ? customeGet(formValue, `mobileNumber.value`, '') : customeGet(formValue, `${custType}_mobileNumber.value`, '');
        let pan_No = isApplicantFlow ? customeGet(formValue, `panCardNumber.value`, null) : customeGet(formValue, `${custType}_panCardNumber.value`, null);
        const dob = isApplicantFlow ? customeGet(formValue, 'dateOfBirth.value', '') : customeGet(formValue, `${custType}_dateOfBirth.value`, '');
        const custEntityId =  getFieldValues(formValue, `${custType}_custEntityId`);
        const payload: any = {
            application_Id: customeGet(formValue, 'application_Id.value', null),
            custType: customerType.charAt(0).toUpperCase() + customerType.slice(1),
            customerName: customer_Name,
            customerGender: genderMdmMapping(gender),
            customerDob: ddMMYYYY(dob).replaceAll('/', '-'),
            product_type: customeGet(formValue, 'customer_productType.value', ''),
            business_type: customeGet(formValue, 'businessType.value', ''),
            requested_loan_amount: customeGet(formValue, 'loanAmount.value', '').toString(),
            mobileNumber: mobile_no.toString(),
            requested_emi_amount: customeGet(formValue, 'loanTerm.value', '').toString(),
            monthly_turnover: customeGet(formValue, 'annualTurnOver.value', '').toString(),
            business_structure_type: customeGet(formValue, 'businessStructure.value', ''),
            business_registered_type: customeGet(formValue, 'businessRegistered.value', ''),
            sector: customeGet(formValue, 'sector.value', ''),
            is_existing_customer: customeGet(formValue, 'customerFlowType.value', "") === "Existing" ? true : customeGet(formValue, 'customerFlowType.value', "") === "New" ? false : false,
            uid: uid_No.toString(),
            pan: pan_No,
            city: city,
            state: state,
            pincode: pincode,
            addressLine: addressline,
            bureauReportId: reportId,
            custEntityId
        }
        if(isApplicantFlow) {payload['prescreening_gender'] = getFieldValues(formValue,`isFemalePrimaryApp`) === 'YES' ? 'GN002':'GN001'}
        if (isBdProductAvail(formValue)) {
            payload['bd_LimitType'] = customeGet(formValue, 'customer_productLimitType.value', '');
            payload['requested_emi_amount'] = "0";
        }

        if (custType && custType.startsWith('CoApp')) {
            let coAppIndex = 0, { submoduleNo } = getSubmoduleInfo(custType);
            let coApplicant_type = custType.toLowerCase() === 'coapp_family' ? get_coApp_type_info(formValue, coAppIndex) : get_coApp_type_info(formValue, submoduleNo);
            payload['coapplicant_type'] = coApplicant_type;
        }

        const config: any = {
            url: bureauCustomer,
            method: "POST",
            data: payload,
        }
        console.log(config)
        const { data } = await serviceApi(config)
        console.log(data, 'data')
        return data;


    } catch (error) {
        const errorMsg = error instanceof Error ? error.message : 'something went wrong';
        return {
            status: false,
            message: errorMsg
        }
    }
}
export const getcustomerCompleteAddr = (formValues: any, custType: string, currentAddrType: string) => {
    let address = customeGet(formValues, `${custType}_${currentAddrType}_AddrHNo.value`, null) + ', ';
    address += customeGet(formValues, `${custType}_${currentAddrType}_AddrLine_1.value`, null) + ', ';
    address += customeGet(formValues, `${custType}_${currentAddrType}_AddrLine_2.value`, null) + ', ';
    address += customeGet(formValues, `${custType}_${currentAddrType}_AddrLocality.value`, null) + ', ';
    address += customeGet(formValues, `${custType}_${currentAddrType}_AddrStreet.value`, null) + ', ';
    address += customeGet(formValues, `${custType}_${currentAddrType}_AddrLandMark.value`, null) + ', ';
    address += customeGet(formValues, `${custType}_${currentAddrType}_AddrDistrict.value`, null) + ', ';
    address += customeGet(formValues, `${custType}_${currentAddrType}_AddrState.value`, null) + ', ';
    address += customeGet(formValues, `${custType}_${currentAddrType}_AddrCity.value`, null) + ', ';
    address += customeGet(formValues, `${custType}_${currentAddrType}_AddrPincode.value`, null) + ',';
    return address ? address : "";
};


export const getBureaueBusResp = async (formValues: any, custType: string) => {
    try {


        let currentAddrType = 'Business', address = getcustomerCompleteAddr(formValues, custType, currentAddrType);
        let custBusinessName = customeGet(formValues, 'eligibile_BusinessName.value', null), loan_type = customeGet(formValues, 'loanType.value', null);
        let mobile_no = customeGet(formValues, `mobileNumber.value`, null), pan_No = customeGet(formValues, `panCardNumber.value`, null);
        let bureauReportId = customeGet(formValues, `Applicant_commercial_cibil_Report_Id.value`, null);
        let customer_productType = customeGet(formValues, 'customer_productType.value', null)
        let isExistingFlow = customeGet(formValues, 'customerFlowType.value', null) === "Existing" ? true : false;
        let bureaueCheckSkip = ((customer_productType === 'stl' && isExistingFlow) || customeGet(formValues, 'businessRegistered.value', '') === 'LC001') ? true : false;
        const custEntityId =  getFieldValues(formValues, `${custType}_custEntityId`);
        let busScreenReqBody: any = {
            'custType': custType,
            'application_Id': customeGet(formValues, 'application_Id.value', null),
            'custBusinessName': custBusinessName,
            'loan_type': loan_type,
            'business_registered_type': customeGet(formValues, 'businessRegistered.value', null),
            'business_structure_type': customeGet(formValues, 'businessStructure.value', null),
            'loan_purpose': customeGet(formValues, 'loanPurpose.value', null),
            'mobileNumber': mobile_no.toString(),
            'pan': pan_No,
            'cin': '',
            'others': '',
            'city': customeGet(formValues, `${custType}_Business_AddrCity.value`, null),
            'state': customeGet(formValues, `${custType}_Business_AddrState.value`, null),
            'pincode': customeGet(formValues, `${custType}_Business_AddrPincode.value`, '').toString(),
            'addressLine': address,
            'bureauReportId': bureauReportId,
            'bureaueCheckSkip': bureaueCheckSkip,
            busEntityId:custEntityId
        };
        if (isBdProductAvail(formValues)) { busScreenReqBody['bd_LimitType'] = customeGet(formValues, 'customer_productLimitType.value', null); }
        //  busScreenReqBody;
        const config: any = {
            url: bureauBusiness,
            method: 'POST',
            data: busScreenReqBody
        }
        const { data } = await serviceApi(config);
        return data;
        // const 
    } catch (e) {
        const error: any = e;
        return {
            status: false,
            message: error.message ? error.message : error
        }
    }
}




export function getDynamicVariables({ custType, addrType }: { custType: string, addrType: string }) {

    const isAppFlow = custType === 'Applicant'
    const variables = {
        addrMatch: `${custType}_aadhaarAddrMatch`,
        ownerName: isAppFlow ? 'businessOwnerName' : `${custType}_businessOwnerName`,
        gender: isAppFlow ? 'gender' : `${custType}_gender`,
        dob: isAppFlow ? 'dateOfBirth' : `${custType}_dateOfBirth`,
        hNo: `${custType}_${addrType}_AddrHNo`,
        line1: `${custType}_${addrType}_AddrLine_1`,
        line2: `${custType}_${addrType}_AddrLine_2`,
        landmark: `${custType}_${addrType}_AddrLandMark`,
        pinCode: `${custType}_${addrType}_AddrPincode`,
        locality: `${custType}_${addrType}_AddrLocality`,
        city: `${custType}_${addrType}_AddrCity`,
        district: `${custType}_${addrType}_AddrDistrict`,
        state: `${custType}_${addrType}_AddrState`
    }

    return variables;
}


export function isApplicationRejected(formValue: object): { status: boolean, message: string } {
    try {
        if (!formValue.hasOwnProperty('mobileNumber')) throw new Error('invalid form values');
        const applicationStatus = getFieldValues(formValue, 'ApplicationStatus')
        const rejectStatus = applicationStatus === 'Rejected';
        const manuallyRejected = getFieldValues(formValue, 'ManuallyRejected') === 'true';
        const lastUpdatetime = getFieldValues(formValue, 'lastUpdatedTime');
        const lastupdate = dayDiff(lastUpdatetime, new Date()) > 30;

        return applicationStatus === 'In-Progress' ? { status: true, message: 'return customer' } : { status: rejectStatus || manuallyRejected || lastupdate, message: 'allow customer to create new application' }
    } catch (e) {
        return {
            status: false,
            message: e.message ? e.message : 'something went wrong please try again'
        }
    }
}



export function getProcessVariable(id: string): Promise<any> {
    return new Promise((resolve, reject) => {
        const url = getCompleteFileVar(id)
        api.get(url).then((resp) => {
            const resultObj = resp.data.reduce((result: any, { name, value, type, valueInfo }: any) => {
                result[name] = { value, type, valueInfo }
                return result;
            }, {});
            console.log(resultObj)
            resolve(resultObj)
        }).catch(e => reject(e))
    })
}



//task 770

type DirectReporteeDetailsType = {
    custType: string,
    count: number,
    formName: string,
    languageStr: {
        managementName: string,
        role: string,
        mobileNumber: string,
        email: string,
        reporteeHeading: string, reportee: string
    },
    componentType: string,
}



export function dynamicReportee({ custType, count }: { custType: string, count: number | string }): Array<string> {
    return [
        `${custType}_name${count}`,
        `${custType}_designation${count}`,
        `${custType}_mobileNo${count}`,
        `${custType}_email${count}`
    ]
}
function isValidPage({ formValue, fields }: { formValue: any, fields: string[] }) {
    if (Array.isArray(fields) && fields.length) {
        return fields.every(variable => getFieldValues(formValue, variable))
    }
    return false;

}
export function allFieldShouldEmpty({ formValue, fields }: { formValue: any, fields: string[] }) {
    if (Array.isArray(fields) && fields.length) {
        return fields.every(variable => getFieldValues(formValue, variable) === '')
    }
    return false;

}

export function DirectReporteeDetails({
    custType,
    count, languageStr, componentType = 'managementGroup', formName = 'mainApplicant',
    ...props
}: DirectReporteeDetailsType) {
    const {
        managementName: managementNameStr,
        role: designationStr,
        mobileNumber: mobileNumStr,
        email: emailStr, reporteeHeading, reportee
    } = languageStr;

    const rest: any = props
    const { formValue, formError }: any = useSelector((state: any) => {
        return {
            formValue: state?.form[formName] ? state?.form[formName]?.values[formName] : {},
            formError: state?.form[formName] && state?.form[formName]?.syncErrors ? state?.form[formName]?.syncErrors[formName] : {},
        }
    });
    const optionalFields = dynamicReportee({ count, custType })
    const emptyFieldCheck = allFieldShouldEmpty({ formValue, fields: optionalFields })
    const checkAllVarAvail = isValidPage({ formValue, fields: optionalFields })
    const firstSectionOptional = count < 2 ? optionalFields.every((item: string) => formError?.hasOwnProperty(item)) && emptyFieldCheck : false;
    const checkValidForm = checkAllVarAvail && rest?.valid;
    useCustomeButtonControls(true, 29, firstSectionOptional || checkValidForm);


    return (<>
        {componentType === 'managementGroup' ? <div className='md-height sm-mobileView fitMblView mobileViewCenter mobileHeight'>
            {combinedLabel("", reporteeHeading)}
            {combinedLabel("", `${reportee} - ${count}`)}
            {inputField({ name: `${custType}_name${count}`, minLength: 2, maxLength: 30, labelOne: managementNameStr, labelTwo: '', validateArr: [required] })}
            {inputField({ name: `${custType}_designation${count}`, minLength: 2, maxLength: 8, labelOne: designationStr, labelTwo: '', validateArr: [required] })}
            {mobileNumber({ name: `${custType}_mobileNo${count}`, labelOne: mobileNumStr, labelTwo: '' })}
            <p></p>
            {inputField({ name: `${custType}_email${count}`, labelOne: emailStr, labelTwo: '', validateArr: [email, required] })}
        </div> : <></>

        }
    </>)
}


export function YeOrNoComponent({ langStr, name, formValue }: { formValue: object, langStr: { labelOne: string, labelTwo: string }, name: string }) {
    const [btn, setBtn] = useState(false)
    useCustomeButtonControls(true, 29, !!getFieldValues(formValue, name) || btn);

    const isBuyerHaveGstProps: cardProps = {
        dataName: 'label',
        sizeCard: 'xs-card',
        centerAlignCard: '',
        data: yesNoData.map(v => ({ label: v.label, id: v.value })),
        className: true,
        labelOne: langStr.labelOne,
        labelTwo: "",
        name,
        validate: [required],
        callbackFun(e) {
            setBtn(true)
            console.log('event')
        }
    }
    return <CardComponent {...isBuyerHaveGstProps} />
}





export function ManageReportee({
    custType, reportee,
    formName, props, label
}: { custType: string, formName: any, props: object, label?: string, reportee: string },
) {
    const { formValue, totalCount }: any = useSelector((state: any) => {

        return {
            formValue: state?.form[formName]?.values[formName],
            totalCount: formName?.toLowerCase()?.startsWith("coapp") ? state[formName]['reporteeCountState'][custType]?.reporteeCount : state[formName]?.reporteeCount
        }
    });
    const dispatch = useDispatch()
    const listOfReportee = Array.from({ length: totalCount }, (_, i) => +i + 1);


    async function reporteeDeleteHandler({ custType, index, totalCnt }: { custType: string, index: number, totalCnt: number }) {
        await sleep(1000)
        const count = index;
        let reIndexVar: any = {};
        for (let start = count; start <= totalCnt; start++) {
            const variableList = [`${custType}_name${start}`,
            `${custType}_designation${start}`,
            `${custType}_mobileNo${start}`,
            `${custType}_email${start}`,]
            variableList.forEach(item => {
                if (start > count) {
                    const changeKey = item.replace(`${start}`, `${start - 1}`);
                    console.log(changeKey, 'changeKey')
                    reIndexVar[changeKey] = formValue[item]
                }
                delete formValue[item];
            })

        }
        if (formName.startsWith("CoApp")) {
            dispatch(reporteeTotalCountUpdate({ count: totalCnt - 1, userType: custType }))
            dispatch(reporteeCurrCountUpdate({ count: totalCnt - 1, userType: custType }))
        } else {

            dispatch(reporteeCountUpdate(totalCnt - 1))
            dispatch(reporteeCurrentCountUpdate(totalCnt - 1))
        }
        sectionpopulatore(formName, reIndexVar, props);
    }



    function eachReporteeDetails({ item }: { item: number | any }) {
        const containerStyle: any = {
            display: 'flex',
            flexDirection: 'column',

        }
        const parentStyle = {
            display: 'flex',
            justifyContent: 'space-between',
            width: '280px',
            alignItems: 'center',
            minHeight: '80px',
            fontSize: '18px',
        }
        const eachItemStyle = {
            display: 'flex',
            justifyContent: 'space-between',
        }
        const reporteeName = getFieldValues(formValue, `${custType}_name${item}`)
        return <>{reporteeName ? <><div style={parentStyle}>
            <div style={containerStyle}>

                <div style={eachItemStyle}><b>{`${reportee} - ${item}`}</b></div>
                <div style={eachItemStyle}><b>Management Name</b> :{reporteeName}</div>
                <div style={eachItemStyle}><b>Designation</b>   :{getFieldValues(formValue, `${custType}_designation${item}`)}</div>
                <div style={eachItemStyle}><b>Mobile Number</b>   :{getFieldValues(formValue, `${custType}_mobileNo${item}`)}</div>
                <div style={eachItemStyle}><b>Email</b>           :{getFieldValues(formValue, `${custType}_email${item}`)}</div>
            </div>
            {parseInt(item) > 1 && <Icon style={{ cursor: 'pointer' }} onClick={() => reporteeDeleteHandler({ custType, index: item, totalCnt: totalCount })} type="delete" theme="twoTone" twoToneColor="#cc363f" rotate={0} />}
        </div> <hr></hr></> : null}

        </>
    }

    useCustomeButtonControls(false, 100, true);


    return <div className='md-height sm-mobileView'>
        <br></br>
        {combinedLabel('', label || 'Manage Reportee', false, true)}
        {
            listOfReportee.map(item => <React.Fragment key={JSON.stringify(item)}>{eachReporteeDetails({ item })}</React.Fragment>)
        }
    </div>
}


export function generateReporteeDetailsList({ formValue, custType, count }: { formValue: object, custType: string, count: number }): Array<{ name: string, designation: string, mobileNo: string | number, email: string }> {

    const result: any = [];
    for (let index = 1; index <= count; index++) {
        const name = getFieldValues(formValue, `${custType}_name${index}`)
        const designation = getFieldValues(formValue, `${custType}_designation${index}`)
        const mobileNo = getFieldValues(formValue, `${custType}_mobileNo${index}`)
        const email = getFieldValues(formValue, `${custType}_email${index}`)
        result.push({
            name: { value: name, type: 'string', valueInfo: {} },
            designation: { value: designation, type: 'string', valueInfo: {} },
            mobileNo: { value: mobileNo, type: 'string', valueInfo: {} },
            email: { value: email, type: 'string', valueInfo: {} }
        })
    };
    return result.length ? result : [{
        name: { value: "", type: 'string', valueInfo: {} },
        designation: { value: "", type: 'string', valueInfo: {} },
        mobileNo: { value: "", type: 'string', valueInfo: {} },
        email: { value: "", type: 'string', valueInfo: {} }
    }];

}


export function getEntityId(firstHit_resp: any, customerType: string) {
    const entityIdArr = firstHit_resp?.data?.data?.entityIdDetails ||  [] ;
    if(customerType.toLowerCase().startsWith('coapp')){
        let entityTypeObj: any = { "Applicant": 'applicant', "CoApp_Family": 'coApp1', "CoApp1": 'coApp1', "CoApp2": 'coApp2', "CoApp3": 'coApp3', "CoApp4": 'coApp4', "CoApp5": 'coApp5', "Guarantor1": 'guarantor1', "Business": 'business', }
        customerType = entityTypeObj[customerType]
    }
    const entityIdOb = entityIdArr.find((value: any) => value?.type?.toLowerCase() === customerType?.toLowerCase());
    return customeGet(entityIdOb, 'value.entity_id', '') || customeGet(entityIdOb, 'value.ENTITY_ID', '')

}