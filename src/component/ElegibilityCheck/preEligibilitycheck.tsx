import React, { useEffect, useState } from 'react';
import { Field, getFormValues } from 'redux-form';
import { BusinessTypeHandler, DashedInputField, combinedLabel } from '../Helper/form/antdRf/antdRF';
import { email, minLength4, minLength6, panNumberValidate, required, validAmount, validateNumber, zeroInput } from '../Helper/form/Validation/Validate';
import { inputField } from '../BillDiscounting/commonMethod';
import { useEligibilityCheckSectionString, useExistingCustomer, useMonthAndYearTranslation } from '../../customeHooks/getCurrentLanuage/useCurrentLanguage';
import { useSelector } from 'react-redux';
import { getFieldValues } from '../BusinessDetails/businessDetailsServices/BusinessDetailsServices';
import { convertNumberToWords } from '../Helper/numberToLetters/NumbersToLetters';
import Style from './preEligibility.module.css'
import { getBusinessSectors, getMdmDatas, sectionpopulatore } from './PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection';
import './AverageMonthlyTurnOver/AverageIncome.css'
import { emailTypeMapping, monthlyTurnover_Map, yesNoData } from '../../mapingValue/mapingValue';
import { useLocation } from 'react-router-dom';
import { customeGet } from '../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant';
import CardComponent from '../BillDiscounting/CardComponent';
import { whiteBackGround } from '../IncomeVerification/Helper/commonField';
import { storeItem } from '../IncomeVerification/Helper/helper';
import { debounceMethod } from '../Helper/helperMethod';

import { Typography } from 'antd';

const { Title } = Typography;


function dropdownList({ name, labelOne, labelTwo, data, callBack }: { name: string, labelOne: string, labelTwo: string, data: Array<string> | Array<{ label: string, value: string }>, callBack?: any }) {
    return <>
        <Field
            name={name}
            component={BusinessTypeHandler}
            labelOne={labelOne}
            labelTwo={labelTwo}
            validate={[required]}
            businessData={data}
            typeOfData={"loanPurpose"}
            onChangeHandler={callBack}
        />
    </>
}


function otpComponent({ name, labelOne, labelTwo, validation = [], isNumber = true, ...rest }: {

    name: string, labelOne: string,
    labelTwo: string,
    validation: Array<any>
    isNumber: boolean,
    placeholder?: string
}) {
    return (<Field
        type="number"
        component={DashedInputField}
        placeholder={rest.placeholder && rest.placeholder}
        labelOne={labelOne}
        labelTwo={labelTwo}
        name={name}
        maxLength={6}
        validate={validation}
        isNumber={isNumber}
        {...rest}
    />)
}


function bottomLabelstring(text: string | any, style = {}) {
    return <div className={Style.rupeeText} style={style}>
        {text}
    </div>
}

function averageTurnOverWithRupeeSymbol({ name, labelOne, labelTwo, MonthLabel, formValue, smallText, errorMsg = '', moreSpace = true, monthStrOne = true, monthStrTwo = true }: {
    errorMsg?: any, smallText: boolean, formValue: any, name: string, labelOne: string | any, labelTwo: string | any, MonthLabel: string, moreSpace?: boolean,
    monthStrOne?: boolean,
    monthStrTwo?: boolean,

}) {
    const rupees = getFieldValues(formValue, name)
    let monthLabelStr = `/${MonthLabel}`;
    return <>
        {inputField({
            type: 'number',
            name,
            labelOne: labelOne.labelOne || labelOne,
            labelTwo: labelTwo.labelTwo || labelTwo,
            minLength: 4,
            maxLength: 10,
            validateArr: [required, minLength4, validAmount],
            moreSpace: moreSpace, fontBold: true, rupeesFormate: true,
            smallTextLabel: smallText,
            errorMsg: errorMsg
        })}
        {bottomLabelstring(`₹${monthStrOne ? monthLabelStr : ''}`)}
        {bottomLabelstring(convertNumberToWords(rupees) || 'Zero', { fontSize: '20px' })}
        {bottomLabelstring(`₹${monthStrTwo ? monthLabelStr : ''}`)}
    </>
}


function extractlabels(label: any) {
    if (typeof label === 'object') return label;
    else return { textOne: '', textTwo: label }
}



export default function DynamicFields(props: { fieldType: string, rest?: any }) {
    const { fieldType } = props
    const { languageValues, preEligibility,

        businessTypeLabels,
        mainBusinessSectorLabel,
        specificBusinessSectorLabel,
        purposeOfYourLoanLabels, preferredEmi, enhancementOfHervikas, memorandoDetails
    } = useEligibilityCheckSectionString();
    const { pathname } = useLocation();
    let { formValue, storeVal, eligibilityContainer: { propertyCount } }: any = useSelector((state: any) => {
        return {
            formValue: getFormValues("eligibilityCheck")(state),
            storeVal: state.eligibilityContainer.processVariableUpdateList,
            eligibilityContainer: state.eligibilityContainer
        }
    });

    formValue = formValue && formValue.eligibilityCheck;
    const [dropdownData, setdropdownData] = useState<any>([]);
    let { MonthLabel } = useMonthAndYearTranslation();
    const [children, setChildren] = useState<any>(null)
    const [businessNameChildren, setBusinessNameChildren] = useState<any>(null)



    // extractlabels
    const {
        requiredLoan,
        selectAvgTurnOver,
        businessPin,
        giveBusinessName,
        enterPersonalPan,
        enterApplicantName,
        reasonForLoanLabel,
        reasonForLoanValue: { startNewBusiness,
            expandCurrentBusiness }, howLongBusinessRun, emailLabel, turnOverExactFig
    } = preEligibility;

    const { verifyBusinessDetail, typeOfLoan, loanProduct, lapFlow: { coOwnerAgeAbove70, coOwnerAgeBelow21, /* whatTypeLoanYouNeed */ propertyCoOwnerCnt, valueOfProperty, currentLoanAgainstProperty, propertyPincode, doyouhaveOriginalPropertyDoc } } = useExistingCustomer();
    const {
        pleaseVerify,
        // businessName: businessNameStr,
    } = verifyBusinessDetail;

    const getPurposeOfYourLoan = () => {
        const businessType = getFieldValues(formValue, 'businessType');
        const customer_productType = getFieldValues(formValue, 'customer_productType').toLowerCase();
        const isBillDiscounting = getFieldValues(formValue, "customer_productCategory", null) === 'nonEmiBased' ? true : false;
        // const purposeLoan = purposeOfloanStrings['English'];
        // if (isBillDiscounting) return setdropdownData(purposeLoan['billDiscounting'].map((v: any) => v.label));
        // if (businessType === "Manufacturing") {
        //     setdropdownData((prevVal: any) => { return purposeLoan["manufacturingLoanPurpose"].map((val: any) => val.label) })
        // } else {
        //     setdropdownData((prevVal: any) => {
        //         return purposeLoan["tradingAndService"].map((value: any) => value.label)
        //     });
        // }

        const manufacturingLoanPurposeMDMCodes = ['LP010', 'LP012', 'LP013', 'LP014', 'LP015', 'LP016'];

        const tradingLoanPurposeMDMCodes = ['LP017', 'LP013', 'LP014', 'LP015', 'LP016'];
        const aplLoanPurposeMdmCode = ['LP011']




        function filterLoanPurpose(data: Array<{ label: string, value: string }>, flowType: any) {

            return data.filter((item: { label: string, value: string }) => {
                if (customer_productType === 'apl') return aplLoanPurposeMdmCode.includes(item.value)
                else return businessType && businessType === "BT001" ? manufacturingLoanPurposeMDMCodes.includes(item.value) : tradingLoanPurposeMDMCodes.includes(item.value)

            })
        }

        getMdmDatas({ name: 'a8loanPurpose', "query_type": "LOAN PURPOSE" }).then(resp => {
            setdropdownData(filterLoanPurpose(resp, isBillDiscounting ? 'billDiscounting' : businessType));
        }).catch(e => console.log(e))
    };





    useEffect(() => {


        //update dropdown data
        if (pathname.endsWith(fieldType) && !dropdownData.length && ['businessType', 'sector', 'subSector'].includes(fieldType) && ['businessType', 'sector', 'subSector'].some(path => pathname.endsWith(path))) {

            getBusinessSectors({ dataType: `get${fieldType[0].toUpperCase() + fieldType.slice(1)}`, formValue }).then(resp => {

                setdropdownData(resp)
            }).catch(e => console.log(e))
        }


        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [fieldType, formValue])
    useEffect(() => {

        if (fieldType === 'loanPurpose') debounceMethod({
            callBack: getPurposeOfYourLoan(),
            delay: 250
        })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    function howOldYourBusiness() {

        return <>
            {combinedLabel('', howLongBusinessRun.label, false)}
            {combinedLabel(howLongBusinessRun.month, "",)}
            {inputField({ type: 'text', maxVal: 1000, moreSpace: true, name: 'vintage', minLength: 1, maxLength: 5, labelOne: '', labelTwo: '', validateArr: [required, validateNumber] })}
        </>
    }


    const reasonForLoanLabels = extractlabels(reasonForLoanLabel)
    const applicantNameLabels = extractlabels(enterApplicantName)
    const panLabels = extractlabels(enterPersonalPan)
    const businessNameLabel = extractlabels(giveBusinessName)
    const pincodeLabel = extractlabels(businessPin)
    const avgTurnOverLabel = extractlabels(selectAvgTurnOver)
    const requiredLoanLabel = extractlabels(requiredLoan);
    let eligiblityCheckResp = getFieldValues(storeVal, 'Applicant_eligiblityCheckResp', 'JSONString');
    let product_type_available = [];

    const businessName = getFieldValues(formValue, 'eligibile_BusinessName')
    const ownerName = getFieldValues(formValue, 'businessOwnerName')
    const pincodeVal = getFieldValues(formValue, 'pincode')

    let newcustEligbleProduct = customeGet(eligiblityCheckResp, 'data.eligibilityStageData.eligibleProducts', "");

    product_type_available = (newcustEligbleProduct && typeof newcustEligbleProduct === 'string' && newcustEligbleProduct?.split(",")) || [];
    let productCategory = getFieldValues({ ...storeVal, ...formValue }, 'customer_productCategory');

    let mapping: any = {
        ltl: 'Long Term Loan',
        stl: 'Short Term Loan',
        lap: 'Loan Against Property',
        apl: 'Machine Purchase Loan'
    }

    const dropDwonData = product_type_available?.filter((val: any) => {
        if (propertyCount === 2 && ['lap', 'apl'].includes(val.toLowerCase())) return false;
        if (productCategory === 'emiBased' && val !== 'bill discounting') return true;
        else if (productCategory === 'nonEmiBased' && val === 'bill discounting') return true;
        else return false

    }).map((v: any) => {
        const label = productCategory === 'nonEmiBased' ? 'Receivable Financing / Bill Discounting' : v.toUpperCase();
        return {
            label: mapping[label.toLowerCase().replace(/\s/g, '')],
            id: v,
            value: v,
        }
    })

    // if(product_type_available.length) product_type_available = product_type_available.split(",");
    // property_coOwnersCount
    const businessLoanReason = getFieldValues(formValue, 'businessLoanReason');
    const optedForMoratorium = getFieldValues(formValue, 'optedForMoratorium');
    let fields: any = {
        memorandomDetails: <>
            <CardComponent
                callbackFun={() => {
                    sectionpopulatore('eligibilityCheck', { optedMoratoriumInDays: { value: '', type: 'string' } }, props)
                }}
                data={yesNoData}
                labelOne=''
                labelTwo={memorandoDetails.wishToMemo}
                className={false}
                name={`optedForMoratorium`}
                showLabel={true}
                dataName={'id'}
                sizeCard={'xs-card'}
                centerAlignCard=''
            />
            {optedForMoratorium === 'YES' ? <CardComponent
                callbackFun={() => { }}
                data={[
                    { label: '30 Days', id: '30', value: '30' },
                    { label: '60 Days', id: '60', value: '60' },
                    { label: '90 Days', id: '90', value: '90' },
                ]}
                labelOne=''
                labelTwo={memorandoDetails.howmanyDay}
                className={false}
                name={"optedMoratoriumInDays"}
                showLabel={true}
                dataName={'id'}
                sizeCard={'xs-card'}
                centerAlignCard=''
            /> : null}

        </>,
        pincodeOriginalDocs: <>
            <>
                {combinedLabel('', propertyPincode?.labelTwo)}
                <span style={{ fontWeight: 500 }}>PIN code</span>
                {otpComponent({ name: `property_pincode_${propertyCount}`, placeholder: '------', labelOne: '', labelTwo: '', isNumber: true, validation: [required, minLength6] })}
            </>
            <CardComponent
                callbackFun={() => { }}
                data={yesNoData}
                labelOne=''
                labelTwo={doyouhaveOriginalPropertyDoc}
                className={false}
                name={`property_originalDocsPresent_${propertyCount}`}
                showLabel={true}
                dataName={'id'}
                sizeCard={'xs-card'}
                centerAlignCard=''
            />
        </>,
        propertyValueLoanAgainstProperty: <>
            {averageTurnOverWithRupeeSymbol({
                name: `property_approxValue_${propertyCount}`,
                labelOne: '',
                labelTwo: valueOfProperty,
                MonthLabel,
                formValue,
                smallText: true,
                errorMsg: 'Maximum loan amount 99,99,999/-  only',
                moreSpace: false,
                monthStrOne: false,
                monthStrTwo: false,
            })}
            <CardComponent
                callbackFun={() => { }}
                data={yesNoData}
                labelOne=''
                labelTwo={currentLoanAgainstProperty}
                className={false}
                name={`property_currentLoanPresent_${propertyCount}`}
                showLabel={true}
                dataName={'id'}
                sizeCard={'xs-card'}
                centerAlignCard=''
            />
        </>,
        coOwnerCount: inputField({ textAlign: true, type: 'text', disabledField: false, upperCase: false, moreSpace: false, name: `property_coownerCount_${propertyCount}`, minLength: 1, maxLength: 1, labelOne: '', labelTwo: propertyCoOwnerCnt, validateArr: [required, zeroInput] }),
        coOwnerAge: <>
            <CardComponent
                callbackFun={() => { }}
                data={yesNoData}
                labelOne=''
                labelTwo={coOwnerAgeBelow21}
                className={false}
                name={`property_coownerBelowMinAge_${propertyCount}`}
                showLabel={true}
                dataName={'id'}
                sizeCard={'xs-card'}
            />,
            <CardComponent
                callbackFun={() => { }}
                data={yesNoData}
                labelOne=''
                labelTwo={coOwnerAgeAbove70}
                className={false}
                name={`property_coownerAboveMaxAge_${propertyCount}`}
                showLabel={true}
                dataName={'id'}
                sizeCard={'xs-card'}
            />
        </>,
        existingNamePincode: whiteBackGround({
            overflowY: '',
            data: [{
                label: "Applicant Name",
                value: ownerName,
                labelBold: true,
            }, {

                label: "Business Name",
                labelBold: true,
                value: businessName,
                icon: businessLoanReason && businessLoanReason.toLowerCase() === 'new' ? true : false,
                callBackFun: () => {
                    setBusinessNameChildren(inputField({ moreSpace: true, name: 'eligibile_BusinessName', minLength: 4, maxLength: 40, labelOne: '', labelTwo: '', validateArr: [required, minLength4] }))
                },
                children: businessNameChildren
            }, {

                label: "Business pincode",
                labelBold: true,
                value: pincodeVal,
                icon: true,
                callBackFun: (first: any) => {
                    setChildren(otpComponent({ name: 'pincode', placeholder: '------', labelOne: '', labelTwo: '', isNumber: true, validation: [required, minLength6] }))
                },
                children: children

            }],
            label: pleaseVerify,
            isClassName: false,
        }),
        loanType: <>
            {dropDwonData && dropDwonData.length ? <CardComponent
                callbackFun={() => {

                    sectionpopulatore('eligibilityCheck', { loanPurpose: { value: '', type: 'string' } }, props)
                }}
                data={dropDwonData}
                labelOne=''
                labelTwo={loanProduct}
                className={false}
                name={'customer_productType'}
                showLabel={true}
                sizeCard='md-card'
                dataName={'id'}
            /> :<Title level={3} type="warning">{"There is no eligible product type"}</Title>},
        </>,
        customerCategory:
            <CardComponent
                callbackFun={() => { }}
                data={[{ label: 'Emi Based', id: 'emiBased', value: 'emiBased' }]}
                labelOne=''
                labelTwo={typeOfLoan}
                className={false}
                name={'customer_productCategory'}
                showLabel={true}
                dataName={'id'}
            />,
        businessOwnerName: inputField({ moreSpace: false, name: 'businessOwnerName', minLength: 2, maxLength: 40, labelOne: applicantNameLabels.textOne, labelTwo: applicantNameLabels.textTwo, validateArr: [required] }),
        panNumber: inputField({ disabledField: false, upperCase: true, moreSpace: false, name: 'panCardNumber', minLength: 10, maxLength: 10, labelOne: panLabels.textOne, labelTwo: panLabels.textTwo, validateArr: [required, panNumberValidate] }),
        businessName: inputField({ moreSpace: true, name: 'eligibile_BusinessName', minLength: 4, maxLength: 40, labelOne: businessNameLabel.textOne, labelTwo: businessNameLabel.textTwo, validateArr: [required, minLength4] }),
        email: <>
            {combinedLabel(emailLabel.labelOne || '', ``)}
            <div style={{ maxWidth: '262px' }}>

                <b style={{ fontSize: '22px' }}>{emailLabel.label} </b><span style={{ fontSize: '18px' }}>{emailLabel.smallTxt}</span>
            </div>
            {inputField({
                isEmail: true,
                moreSpace: true, name: 'emailAddress', minLength: 6,
                maxLength: 40, labelOne: '',
                labelTwo: '', validateArr: [email],
                smallTextLabel: languageValues === "Tamil" ? true : false
            })}
            <CardComponent
                callbackFun={() => { }}
                data={emailTypeMapping}
                labelOne={'Select your'}
                labelTwo={'Email type'}
                className={false}
                name={'emailType'}
                showLabel={true}
                dataName={'id'}
                sizeCard={'md-card'}
            />,

        </>,
        pincode: otpComponent({ name: 'pincode', placeholder: '------', labelOne: pincodeLabel.textOne, labelTwo: pincodeLabel.textTwo, isNumber: true, validation: [required, minLength6] }),
        vintage: howOldYourBusiness(),
        turnOver: dropdownList({ name: 'avgMonthlyTurnover', labelOne: avgTurnOverLabel.textOne, labelTwo: avgTurnOverLabel.textTwo, data: monthlyTurnover_Map }),
        rupeeInput: <>
            {/* {rupeeInput({
                name: 'loanAmount',
                minLength: 4,
                maxLength: 15,
                labelOne: requiredLoanLabel.textOne,
                labelTwo: requiredLoanLabel.textTwo,
                maxVal: 999999999,
                errorMsg: 'Maximum loan amount 99,99,999/-  only',
                smText: true,
                validation: [validAmount, minLength4]
            })}
            <div className={Style.rupeeText}>
                {convertNumberToWords(getFieldValues(formValue, 'loanAmount') || 0)}
            </div> */}
            {averageTurnOverWithRupeeSymbol({
                name: 'loanAmount',
                errorMsg: 'Maximum loan amount 99,99,999/-  only',
                labelOne: requiredLoanLabel.textOne,
                labelTwo: requiredLoanLabel.textTwo,
                MonthLabel,
                formValue,
                smallText: true,
                monthStrOne: false,
                monthStrTwo: false
            })}
        </>,
        businessType: dropdownList({
            name: 'businessType', labelOne: businessTypeLabels.labelOne, labelTwo: businessTypeLabels.labelTwo || businessTypeLabels.label, data: dropdownData, callBack: () => {
                sectionpopulatore('eligibilityCheck', {
                    sector: { value: '', type: 'string' },
                    loanPurpose: { value: '', type: 'string' }
                }, props)
                storeItem({ name: 'getSector', item: '' })
            }
        }),
        sector: dropdownList({
            name: 'sector', labelOne: mainBusinessSectorLabel.labelOne, labelTwo: mainBusinessSectorLabel.labelTwo || mainBusinessSectorLabel.label, data: dropdownData, callBack: () => {
                sectionpopulatore('eligibilityCheck', { subSector: { value: '', type: 'string' } }, props)
                storeItem({ name: 'getSubSector', item: '' })
            }
        }),
        reasonForLoan: <CardComponent
            callbackFun={() => { }}
            data={[{ id: 'new', label: startNewBusiness }, { label: expandCurrentBusiness, id: 'old' }]}
            labelOne={reasonForLoanLabels.textOne}
            labelTwo={reasonForLoanLabels.textTwo}
            className={false}
            name={'businessLoanReason'}
            showLabel={true}
            dataName={'id'}
            sizeCard={'md-card'}
        />,

        // dropdownList({name: 'businessLoanReason', labelOne: reasonForLoanLabels.texOne, labelTwo: reasonForLoanLabels.textTwo, data: [{value: 'newBusiness', label: startNewBusiness }, {label: expandCurrentBusiness, value: 'expandBusiness' }] }),

        subSector: dropdownList({ name: 'subsector', labelOne: specificBusinessSectorLabel.labelOne, labelTwo: specificBusinessSectorLabel.labelTwo || specificBusinessSectorLabel.label, data: dropdownData }),
        turnoverExactFigure: <>
            {combinedLabel(turnOverExactFig.labelOne || '', ``)}
            <div style={{ maxWidth: '262px' }}>

                <b style={{ fontSize: '22px' }}>{turnOverExactFig.label} </b><span style={{ fontSize: '18px' }}>{turnOverExactFig.smallLabel}</span>
            </div>
            {averageTurnOverWithRupeeSymbol({
                name: 'annualTurnOver',
                labelOne: '',
                labelTwo: '',
                MonthLabel,
                formValue,
                smallText: languageValues === "Tamil" ? true : false,
                monthStrOne: true,
                monthStrTwo: false
            })}</>,
        preferredEmi: <>

            {averageTurnOverWithRupeeSymbol({
                name: 'loanTerm',
                labelOne: preferredEmi.labelOne /* || 'Enter how much you are willing to pay each month' */,
                labelTwo: preferredEmi.labelTwo /* || 'Preferred Monthly EMI' */,
                MonthLabel,
                formValue,
                smallText: languageValues === "Tamil" ? true : false,
                monthStrOne: true,
                monthStrTwo: false
            })}
        </>,
        loanPurpose: dropdownList({ name: 'loanPurpose', labelOne: purposeOfYourLoanLabels.labelOne, labelTwo: purposeOfYourLoanLabels.label, data: dropdownData }),
        isFemaleApplicant: <CardComponent
            callbackFun={() => { }}
            data={yesNoData}
            labelOne={enhancementOfHervikas.isFemaleApp}
            labelTwo={""}
            className={false}
            name={`isFemalePrimaryApp`}
            showLabel={true}
            dataName={'id'}
            sizeCard={'xs-card'}
            centerAlignCard=''
        />
    }


    return <>{fields[fieldType]}</>
};

function preScreening(url: string, count: string | number) {
    return [
        {
            buttonRange: 20,
            backBtn: false, isRequired: true, names: ['businessType'], path_name: `${url}/businessType`,
            component: ['businessType']
        },
        {
            buttonRange: 75,
            backBtn: true, isRequired: true, names: ['isFemalePrimaryApp'], path_name: `${url}/isFemalePrimaryApp`,
            component: ['isFemaleApplicant']
        },
        {
            buttonRange: 30,
            backBtn: true, isRequired: true, names: ['sector'], path_name: `${url}/sector`,
            component: ['sector']
        },
        {
            buttonRange: 30,
            backBtn: true, isRequired: true, names: ['subsector'], path_name: `${url}/subSector`,
            component: ['subSector']
        },
        {
            buttonRange: 40,
            backBtn: true, isRequired: true, names: ['vintage'], path_name: `${url}/vintage`,
            component: ['vintage']
        },
        {
            buttonRange: 60,
            backBtn: true, isRequired: true, names: ['annualTurnOver'], path_name: `${url}/annualTurnOver`,
            component: ['turnoverExactFigure']
        },
        {
            buttonRange: 60,
            backBtn: true, isRequired: true, names: [
                `property_coownerBelowMinAge_${count}`,
                `property_coownerAboveMaxAge_${count}`
            ], path_name: `${url}/lap-coOwnerAge`,
            component: ['coOwnerAge']
        },
        {
            buttonRange: 60,
            backBtn: true, isRequired: true, names: [`property_coownerCount_${count}`], path_name: `${url}/property_coOwnersCount`,
            component: ['coOwnerCount']
        },
        {
            buttonRange: 60,
            backBtn: true, isRequired: true, names: [
                `property_approxValue_${count}`,
                `property_currentLoanPresent_${count}`
            ], path_name: `${url}/propertyValue-status`,
            component: ['propertyValueLoanAgainstProperty']
        },
        {
            buttonRange: 60,
            backBtn: true, isRequired: true, names: [`property_pincode_${count}`,
            `property_originalDocsPresent_${count}`], path_name: `${url}/property_pincode`,
            component: ['pincodeOriginalDocs']
        },
        {
            buttonRange: 80,
            backBtn: true, isRequired: true, names: ['loanTerm'], path_name: `${url}/preferredEmi`,
            component: ['preferredEmi']
        },
        {
            buttonRange: 90,
            backBtn: true, isRequired: true, names: ['loanPurpose'], path_name: `${url}/loanPurpose`,
            component: ['loanPurpose']
        },
        {
            buttonRange: 100,
            backBtn: true, isRequired: false, names: ['emailAddress', 'emailType'], path_name: `${url}/emailAddress`,
            component: ['email']
        },
        {
            buttonRange: 100,
            backBtn: true, isRequired: true, names: ['optedForMoratorium', 'optedMoratoriumInDays'], path_name: `${url}/memorandomDetails`,
            component: ['memorandomDetails']
        },
    ]
}

export function EligibilityCheckFields(url: string, count: string | number) {
    return [
        {
            buttonRange: 20,
            backBtn: true, isRequired: true, names: ['customer_productType'], path_name: `${url}/preScreeningloanType`,
            component: ['loanType']
        },
        {
            buttonRange: 30,
            backBtn: false, isRequired: true, names: ['customer_productCategory'], path_name: `${url}/customerCategory`,
            component: ['customerCategory']
        },
        {
            buttonRange: 20,
            backBtn: false, isRequired: true, names: ['businessLoanReason'], path_name: `${url}/reasonForLoan`,
            component: ['reasonForLoan',]
        },
        {
            buttonRange: 20,
            backBtn: false, isRequired: true, names: ['pincode', 'eligibile_BusinessName', 'businessOwnerName'], path_name: `${url}/existingNamePincode`,
            component: ['existingNamePincode',]
        },

        {
            buttonRange: 40,
            backBtn: true, isRequired: true, names: ['businessOwnerName', "panCardNumber"], path_name: `${url}/applicantName`,
            component: ['businessOwnerName', "panNumber"]
        },
        {
            buttonRange: 80,
            backBtn: true, isRequired: true, names: ['avgMonthlyTurnover'], path_name: `${url}/turnOver`,
            component: ['turnOver']
        },
        {
            buttonRange: 100,
            backBtn: true, isRequired: true, names: ['loanAmount'], path_name: `${url}/requiredLoanAmount`,
            component: ['rupeeInput']
        },
        {
            buttonRange: 60,
            backBtn: true, isRequired: true, names: ['pincode', 'eligibile_BusinessName'], path_name: `${url}/businessName`,
            component: ['businessName', 'pincode']
        },
        //pre screening eligibility
        ...preScreening(url, count)

    ]
}