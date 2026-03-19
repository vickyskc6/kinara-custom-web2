/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useMemo, useState } from 'react';
import { Switch, Route, useHistory, useLocation } from 'react-router-dom';
import { Field, reduxForm, FormSection, getFormValues, getFormSyncErrors, isValid } from 'redux-form'
import { useEligibilityCheck, useLoginRegPage } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage';
import { yesNoData } from '../../../mapingValue/mapingValue';
import BackButton from '../../Helper/BackButton/BackButton';
import Button from '../../Helper/Button/Button';
import { combinedLabel, } from '../../Helper/form/antdRf/antdRF';
import { minLength8, required } from '../../Helper/form/Validation/Validate';
import Header from '../../Helper/header/Header';
import SliderStatus from '../../Helper/statusBar/Slider';
import NomineeDob from '../../LoanApproval/Nominee/NomineeDOB';
import ButtonControlsForPartnerCount from '../../MainApplicant/howManyPartnersYouHave/buttonControls';
import { assetPurchaseDetails as assetPurchaseDetailsHandler, cardComponent, inputField, openNotification, uploaderComponent, whiteBackGround } from '../Helper/commonField';
import { assetPurchase } from '../../../store/actions/MachineActionCreator';
import { useDispatch, useSelector } from 'react-redux';
import './indexAssetPurchase.css'
import { customeGet } from '../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant';
import { allProcessVarUpdateHandler, sectionpopulatore } from '../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection';
import { imageUpdateFormateHandler } from '../../BusinessDetails/businessDetailsServices/BusinessDetailsServices';
import { MachineText } from '../../../assets/languageStrings/MachineDetails/Machine';
import { IsJsonString } from '../../../store/actions/loanApprovalActionCreator';
import { message } from 'antd';
import { webLastAccessedScreen } from '../../../store/actions/loginRegister';

type Props = {}

const IndexAssetPurchase = (props: Props) => {
    const { pathname: location } = useLocation();
    const machineLanguageStr: any = MachineText;
    const { push, goBack } = useHistory();
    let [quotationCnt, urlParamMcCnt]: Array<any> = location.split('/').filter(Number);

    const [nextButton, setnextButton] = useState(false);

    urlParamMcCnt = urlParamMcCnt || 1;
    const { machineType, formValue, syncError, isValidform, loginReg, incomeData }: any = useSelector((state: any) => {
        const { machine } = state;
        return {
            machineType: machine,
            formValue: getFormValues('assetPurchase')(state),
            syncError: getFormSyncErrors('assetPurchase')(state),
            isValidform: isValid('assetPurchase')(state),
            loginReg: state.loginReg,
            incomeData: state.incomeVerification
        }
    });
    console.error(isValidform)
    const latestVariable = customeGet(incomeData, 'latestVariable', null);
    const {
        popupMessage: {
            lessthanThirtyDayQuotation,lessthanThirtyDayagreement,
            lessthanThirtyDayQuotationDelivery,
            pleaseAddQuoteNew,
            pleaseAddQuote,
            invalidMarginMoney,
            marginMoneyPaid,
            advancePayment,
            lessthanCurrentYear
        },
        secureSemiSecure: {
        /* machineDetails, */ agreementLetter,
            // uploadQuotation,
            howManyMcYouHave,
            vendorNameGst, vendorGstNumber,
            quotationNumberDate: quotationNumStr,
            refNumberAgreementDate,
            machineNameDescription: machineNameDescriptionStr,
            purposeModalBrand: purposeModalBrandStr,
            machineClassification,
            quantityPurchasePriceCost,
            advancePaidAmt: advancePaidAmtStr,
            paymentPercentage: paymentPercentageStr,
            termDuration, machineClassificationObj,
            expectedDateOfDelivery, yearOfManufacturing, uploadQuotationLetter,
            pleaseConfirm, newMachineHeading, machinesHeading, purchaseFrom, purchasedFrom,
            belowAretheDetails, doYouWantAnotherQuotation, machineSimilarPrev, pleaseSelectMc, machineDetailSummary,
        /* machineIntheQuote, */ typeOfMachine, quotationDetailHeader/* , quotationMachineDetails */
        }
    } = machineLanguageStr[loginReg.selectLanguage.valueInfo.currentLanguage];
    const assetDetails = JSON.parse(JSON.stringify(machineType.assetPurchase || {}));
    const dispatch = useDispatch();

    const [statusBarUpdate, setStatusBarUpdate] = useState(15)
    const [state, setState] = useState<any>(() => {
        return {
            uploader: {
                labelOne: '',
                labelTwo: uploadQuotationLetter.replace('1', quotationCnt),
                name: `quotationDoc_${quotationCnt}`,
                type: 'withoutParser',
                sizeCard: ''
            },
            machineCnt: {
                label: howManyMcYouHave,
                number: 'good',
                name: 'numberofMachine',
            },
            currentVariableNames: [],
            isImageVariable: false,
        }
    })
    const allProcValue = useMemo(() => {

        return state.currentVariableNames && state.currentVariableNames.reduce((allValue: any, variableName: string) => {
            const procVal = customeGet(formValue, `assetPurchase.${variableName}.value`, null);
            allValue += procVal;
            return allValue
        }, '');

    }, [formValue && formValue.assetPurchase && formValue.assetPurchase]);
    const notificationForPer = customeGet(formValue, `assetPurchase.advancePaidAmt_${quotationCnt}_${urlParamMcCnt}.value`, null)
    useEffect(() => {
        if (location === `/assetPurchase/${quotationCnt}/paymentPercentage/${urlParamMcCnt}` && parseInt(notificationForPer) === 0) {
            openNotification({
                description: marginMoneyPaid.replace('1', urlParamMcCnt),
                message: ``,
                placement: 'topRight',
                notificationType: 'info'
            })
        }
    }, [notificationForPer])

    const nextBtnEnable = location === `/assetPurchase/${quotationCnt}/machineDetails/${urlParamMcCnt}` ? true : false;
    useEffect(() => {
        console.log(location, 'location');


        footerHandler({ names: state.currentVariableNames })

        return () => {

        }
    }, [allProcValue, state.currentVariableNames, location]);
    useEffect(()=>{
            dispatch(webLastAccessedScreen(location))
    },[location])

    // footer handler

    function footerHandler({ names = state.currentVariableNames }: { names: Array<string> }) {
        const isAllFieldFilled = names.every(eachName => customeGet(formValue, `assetPurchase.${eachName}.${state.isImageVariable ? 'type' : 'value'}`, null));
        if (!isAllFieldFilled) return setnextButton(false);
        const getInvalidFields = Object.keys(syncError).length ? Object.keys(syncError.assetPurchase).some(invalid => names.includes(invalid)) : false;
        if (getInvalidFields) return setnextButton(false)
        setnextButton(true)


    }



    const { nextBtn, } = useEligibilityCheck();


    function machineCntHandler(params: any) {
        setStatusBarUpdate(25)
        const prefix = customeGet(formValue, `assetPurchase.quotationMachineType_${quotationCnt}.value`, 'New')
        updateCurrentVariable({ variable: [`${prefix}_quotation_${quotationCnt}_machineCnt`] })
        return <div className='md-height sm-mobileView fitMblView' >
            {combinedLabel('', howManyMcYouHave,)}
            <Field
                name={`${prefix}_quotation_${quotationCnt}_machineCnt`}
                label={''}
                component={ButtonControlsForPartnerCount}
                maxVal={99}
            ></Field>
        </div>
    }
    function getNumberOfMcCnt() {
        const prefix = customeGet(formValue, `assetPurchase.quotationMachineType_${quotationCnt}.value`, 'New')
        return `${prefix}_quotation_${quotationCnt}_machineCnt`;
    }
    const machineTypeValue = customeGet(formValue, `assetPurchase.quotationMachineType_${quotationCnt}.value`, null);


    async function updateMcDetails() {
        const getCurrentFields = formValue.assetPurchase;
        let currentMachineValue: any = {};
        let quotationValue: any = {};
        const upperCase = ['machinePurchaseFrom', 'quotationMachineType', 'machineClassification', 'quotationVendorName', "machineInfoSimilar"]
        const valueInfoData = ['copyMachineName', 'machineClassification', 'machinePurchaseFrom']
        for (let eachArr of Object.entries(getCurrentFields)) {
            const [key, value]: any = eachArr;
            // machine details
            if (key.endsWith(`_${quotationCnt}_${urlParamMcCnt}`)) {
                const makeValidKey = key.replace(`_${quotationCnt}_${urlParamMcCnt}`, '')
                const isUpperCase = upperCase.includes(makeValidKey);
                const isValueInfo = valueInfoData.includes(makeValidKey);
                if (value.valueInfo && value.valueInfo.date && value.valueInfo.date === 'Valid') currentMachineValue[makeValidKey] = { value: value.valueInfo.dateIsoFormate, type: 'string', valueInfo: {} };
                else currentMachineValue[makeValidKey] = {
                    value: isUpperCase && /^[a-z0-9,./@!#$%^&*()_+=-}{]+$/i.test(value.value) ? value.value.toUpperCase() : isValueInfo ? value.valueInfo && value.valueInfo?.value : value.value,
                    type: 'String',
                    valueInfo: {}
                };
                if (isUpperCase) currentMachineValue[makeValidKey].value = currentMachineValue[makeValidKey].value.toUpperCase()
            }
            //quotation details 
            if (key.endsWith(`_${quotationCnt}`) && !/[a-zA-Z][_][0-9][_]+/g.test(key)) {
                const validQuoteKey = key.replace(`_${quotationCnt}`, '');
                if (validQuoteKey === 'machinePurchaseFrom') quotationValue['machinePurchaseFrom'] = { value: value.valueInfo.value.toUpperCase(), type: 'String', valueInof: {} }
                else if (value.valueInfo && value.valueInfo.date) quotationValue[validQuoteKey] = { value: value.valueInfo.dateIsoFormate, type: 'string', valueInfo: {} };
                else quotationValue[validQuoteKey] = { value: upperCase.includes(validQuoteKey) ? value.value.toUpperCase() : value.value, valueInfo: {}, type: 'String' };

            }
        }
        assetDetails[`quotation_${quotationCnt}`].machineDetails[urlParamMcCnt - 1] = currentMachineValue;
        assetDetails[`quotation_${quotationCnt}`] = { ...assetDetails[`quotation_${quotationCnt}`], ...quotationValue }
        await dispatch(assetPurchase(assetDetails))
    }
    async function nextButtonHandler() {
        switch (location) {
            case `/assetPurchase/${quotationCnt}`:
                if (machineTypeValue && machineTypeValue.toLowerCase() === 'used') return push(`/assetPurchase/${quotationCnt}/purchaseFrom`)
                setState((prevState: any) => {
                    return {
                        ...prevState,
                        isImageVariable: true,
                    }
                })

                push(`/assetPurchase/${quotationCnt}/quotationImg`)
                break;
            case `/assetPurchase/${quotationCnt}/purchaseFrom`:
                setState((prevState: any) => {
                    return {
                        ...prevState,
                        isImageVariable: true,
                        uploader: {
                            ...prevState.uploader,
                            labelTwo: agreementLetter
                        }
                    }
                })
                push(`/assetPurchase/${quotationCnt}/quotationImg`)
                break;
            case `/assetPurchase/${quotationCnt}/quotationImg`:
                push(`/assetPurchase/${quotationCnt}/machineCount`);
                break;
            case `/assetPurchase/${quotationCnt}/machineCount`:

                const machineCnt = customeGet(formValue, `assetPurchase.${getNumberOfMcCnt()}.value`, 1)
                assetDetails[`quotation_${quotationCnt}`] = {
                    totalMachineCnt: Number(machineCnt),
                    machineDetails: []
                }
                await dispatch(assetPurchase(assetDetails))
                push(`/assetPurchase/${quotationCnt}/vendorNameGst`)
                break;
            case `/assetPurchase/${quotationCnt}/vendorNameGst`:
                push(`/assetPurchase/${quotationCnt}/quotationNumberDate`);
                break;
            case `/assetPurchase/${quotationCnt}/quotationNumberDate`:
                push(`/assetPurchase/${quotationCnt}/machineNameDescription/${urlParamMcCnt}`)
                break;
            case `/assetPurchase/${quotationCnt}/machineNameDescription/${urlParamMcCnt}`:
                push(`/assetPurchase/${quotationCnt}/purposeModalBrand/${urlParamMcCnt}`)
                break;
            case `/assetPurchase/${quotationCnt}/purposeModalBrand/${urlParamMcCnt}`:
                push(`/assetPurchase/${quotationCnt}/machineClasification/${urlParamMcCnt}`)
                break;
            case `/assetPurchase/${quotationCnt}/machineClasification/${urlParamMcCnt}`:
                push(`/assetPurchase/${quotationCnt}/quantityPriceCost/${urlParamMcCnt}`)
                break;
            case `/assetPurchase/${quotationCnt}/quantityPriceCost/${urlParamMcCnt}`:
                const calculateTotalVal = customeGet(formValue, `assetPurchase.purchasePriceWithGst_${quotationCnt}_${urlParamMcCnt}.value`, 0)
                const quantityCount = customeGet(formValue, `assetPurchase.machineQuantity_${quotationCnt}_${urlParamMcCnt}.value`, 0)
                const isValidFields = calculateTotalVal && quantityCount ? true : false;
                if (isValidFields) sectionpopulatore('assetPurchase', { [`machineTotalCost_${quotationCnt}_${urlParamMcCnt}`]: { value: calculateTotalVal * quantityCount, type: 'String', valueInfo: '' } }, props)

                push(`/assetPurchase/${quotationCnt}/paymentPercentage/${urlParamMcCnt}`);
                break;
            case `/assetPurchase/${quotationCnt}/paymentPercentage/${urlParamMcCnt}`:
                push(`/assetPurchase/${quotationCnt}/yearOfManufacture/${urlParamMcCnt}`)
                break;
            case `/assetPurchase/${quotationCnt}/yearOfManufacture/${urlParamMcCnt}`:
                // '/assetPurchase/:id/machineNameDescription'
                const reduxmachineCnt = customeGet(assetDetails, `quotation_${quotationCnt}.totalMachineCnt`, 1);
                await updateMcDetails()
                if (reduxmachineCnt !== Number(urlParamMcCnt)) return push(`/assetPurchase/${quotationCnt}/machineInfoSimilar/${Number(urlParamMcCnt) + 1}`)
                push(`/assetPurchase/${quotationCnt}/machineDetails/${urlParamMcCnt}`)
                break;
            case `/assetPurchase/${quotationCnt}/machineDetails/${urlParamMcCnt}`:
                /*  return push(`/assetPurchase/${quotationCnt}/machineNameDescription/${Number(urlParamMcCnt) + 1}`) */
                push(`/assetPurchase/${quotationCnt}/addAnotherQuotation`);
                break;
            case `/assetPurchase/${quotationCnt}/machineInfoSimilar/${urlParamMcCnt}`:
                const copyData = customeGet(formValue, `assetPurchase.machineInfoSimilar_${quotationCnt}_${urlParamMcCnt}.value`, 'no').toLowerCase();
                if (copyData === 'yes') push(`/assetPurchase/${quotationCnt}/copyMachineList/${Number(urlParamMcCnt)}`)
                else {
                    for (let keyval of Object.entries(formValue.assetPurchase)) {
                        const [key, value]: any = keyval;
                        const findValidQuoteIndex = key.search(/[0-9]/);


                        if (key[findValidQuoteIndex] === quotationCnt && key.slice(-1) === urlParamMcCnt && !key.startsWith('machineInfoSimilar_') && value && key.endsWith(`_${urlParamMcCnt}`) && /[a-zA-Z][_][0-9][_]+/g.test(key)) {
                            delete formValue.assetPurchase[key]
                            // console.log(key)
                            // sectionpopulatore('assetPurchase', { [`${key.slice(0, key.length - 1)}${urlParamMcCnt}`]: { ...value } }, props)
                        }
                        push(`/assetPurchase/${quotationCnt}/machineNameDescription/${urlParamMcCnt}`)
                    }
                    push(`/assetPurchase/${quotationCnt}/machineNameDescription/${Number(urlParamMcCnt)}`)
                }
                break;
            case `/assetPurchase/${quotationCnt}/copyMachineList/${Number(urlParamMcCnt)}`:
                const selectMachineName = copyMachineData()
                const getselectedMachine = customeGet(formValue, `assetPurchase.${selectMachineName.name}.value`, null);
                for (let keyval of Object.entries(formValue.assetPurchase)) {
                    const [key, value]: any = keyval;
                    const findValidQuoteIndex = key.search(/[0-9]/);

                    if (key.slice(-1) === getselectedMachine.slice(-1) && key[findValidQuoteIndex] === quotationCnt && !key.startsWith('machineInfoSimilar_') && key.endsWith(`_${quotationCnt}_${key.slice(-1)}`)) {
                        sectionpopulatore('assetPurchase', { [`${key.slice(0, key.length - 1)}${urlParamMcCnt}`]: { ...value } }, props)
                    }
                    push(`/assetPurchase/${quotationCnt}/machineNameDescription/${urlParamMcCnt}`)
                }
                break;

            case `/assetPurchase/${quotationCnt}/addAnotherQuotation`:
                const addAnotherQuote = customeGet(formValue, `assetPurchase.addAnotherQuotation_${quotationCnt}.value`, 'no');
                if (addAnotherQuote.toLowerCase() === 'no') {
                    let machineType = latestVariable?.machinePurposeCategory?.value;
                    const getMcVal = IsJsonString(machineType) ? JSON.parse(machineType) : machineType;
                    console.log(machineTypeValue, getMcVal);
                    const capturedMc = new Array(parseInt(quotationCnt)).fill('0').map((value, index: any) => {
                        return customeGet(formValue, `assetPurchase.quotationMachineType_${parseInt(index) + 1}.value`, null).toUpperCase();
                    });
                    console.log({ capturedMc })
                    const needToCapture = getMcVal.filter((item: string) => capturedMc.indexOf(item) === -1)[0]
                    const msgStr = needToCapture && needToCapture.toLowerCase() === 'new' ? pleaseAddQuoteNew : pleaseAddQuote
                    if (needToCapture) return message.info(msgStr)
                    const totalVal = JSON.parse(JSON.stringify(assetDetails));
                    const data = Object.values(totalVal).map((value: any) => {
                        delete value.totalMachineCnt
                        return value
                    })
                    const imgValue: any = {};

                    const allQuotation = new Array(parseInt(quotationCnt)).fill(1);
                    allQuotation.forEach((element, quoteIndex: any) => {
                        const imgIndx = parseInt(quoteIndex) + 1
                        const docimg = customeGet(formValue, `assetPurchase.quotationDoc_${imgIndx}`, null)
                        imgValue[`quotationDoc_${imgIndx}`] = { value: imageUpdateFormateHandler(docimg), type: 'String', valueInfo: {} };
                    });
                    const resp = await allProcessVarUpdateHandler(loginReg.instanceID, { assetMachineQuotRecords: { value: JSON.stringify(data), type: 'Json', valueInfo: {} }, ...imgValue });
                    if (resp) push('/insurerDetails')
                    else message.info('Something went wrong please try again')
                    return
                } else push(`/assetPurchase/${Number(quotationCnt) + 1}`)
                break;

            default:
                break;
        }
    }

    //vendor name and gst
    function vendorNameAndGst(params: any) {
        setStatusBarUpdate(30)
        const vendorName = {
            rmClassName: true,
            errorMsg: false,
            labelTwo: '',
            labelOne: `${vendorNameGst.vendorName}-${quotationCnt}`,
            name: `quotationVendorName_${quotationCnt}`,
            type: 'text',
            placeholder: 'Type here',
            minLength: 3,
            smText: true,
            maxVal: false
        }
        const typeOfMc = customeGet(formValue, `assetPurchase.quotationMachineType_${quotationCnt}.value`, 'New');
        const vendorGST = {
            rmClassName: true,
            errorMsg: false,
            labelTwo: '',
            labelOne: vendorGstNumber.replace('1', quotationCnt),
            name: `quotationVendorGstNo_${quotationCnt}`,
            type: 'text',
            placeholder: 'Type here',
            minLength: 3,
            smText: true,
            maxVal: false,
            removeSpecialChar: true,
            gstValidation: typeOfMc.toLowerCase() === 'new' ? true : false
        }
        const gstMandatoryField = [vendorName.name];
        if (typeOfMc.toLowerCase() === 'new') gstMandatoryField.push(vendorGST.name)
        updateCurrentVariable({ variable: gstMandatoryField, isImage: false });

        return (<div className='md-height sm-mobileView'>
            {inputField(vendorName)}
            {inputField(vendorGST)}
        </div>)
    }

    //quotation number and date
    function quotationNumberDate(params: any) {
        const typeOfMc = customeGet(formValue, `assetPurchase.quotationMachineType_${quotationCnt}.value`, 'New');
        const purchaseFrom = customeGet(formValue, `assetPurchase.machinePurchaseFrom_${quotationCnt}.valueInfo.value`, 'vendor');
        setStatusBarUpdate(30)
        const newMachineFlow = [`quotationNumber_${quotationCnt}`, `quotationDate_${quotationCnt}`, quotationNumStr.quotationNum, quotationNumStr.quotationDate]
        const usedMachineFlow = [`referenceNumber_${quotationCnt}`, `agreementDate_${quotationCnt}`, refNumberAgreementDate.refNumber, refNumberAgreementDate.agreementDate]
        const quotationFLow = typeOfMc.toLowerCase() === 'new' || (typeOfMc.toLowerCase() === 'used' && purchaseFrom.toLowerCase() === 'vendor') ? true : false;
        const [refNumberName, quotationName, numberLabel, dateLabel] = quotationFLow ? newMachineFlow : usedMachineFlow;
        let startQuoteDate = new Date(); startQuoteDate.setDate(startQuoteDate.getDate() - 30);
        const errorMessage = quotationFLow ? lessthanThirtyDayQuotation : lessthanThirtyDayagreement;
        let endQuoteDate = new Date();
        const quotationNumber = {
            rmClassName: true,
            errorMsg: false,
            labelTwo: '',
            labelOne: numberLabel + "-" + quotationCnt,
            name: refNumberName,
            type: 'text',
            placeholder: 'Type here',
            minLength: 3,
            smText: true,
            maxVal: false,
            removeSpecialChar: true
        };
        updateCurrentVariable({ variable: [quotationName, refNumberName] })
        return (<div className='md-height sm-mobileView'>
            {inputField(quotationNumber)}

            {dateOfBirth({ name: quotationName, label: dateLabel + "-" + quotationCnt, stateUpdate: false, startValue: startQuoteDate, endValue: endQuoteDate, errorMessage })}

        </div>)
    }


    //dob field 
    function dateOfBirth({ name, label, stateUpdate = true, startValue = '', endValue = '', errorMessage = '' }: { name: string, label: string, stateUpdate?: boolean, startValue?: any, endValue?: any, errorMessage?: string }) {
        if (stateUpdate) updateCurrentVariable({ variable: [name], isImage: false });
        let start = startValue, end = endValue;
        if (location.includes('quotationNumberDate')) {
            const dateOne = new Date();
            const dateTwo = new Date();
            dateTwo.setDate(dateOne.getDate() - 30)
            end = dateOne;
            start = dateTwo;
        }
        console.log({ errorMessage })
        return (<>
            <div>
                {combinedLabel(label, '')}
            </div>
            <Field
                component={NomineeDob}
                placeholder="Type here"
                labelOne={"Give Us Your "}
                validate={[required, minLength8]}
                labelTwo={`'`}
                name={name}
                criteria={{ start: start, end: end }}
                errorMsg={errorMessage}
            />
        </>)
    }

    //machine name and description
    function machineNameDescription(params: any) {
        setStatusBarUpdate(35)
        const machine = {
            rmClassName: true,
            errorMsg: false,
            labelTwo: '',
            labelOne: machineNameDescriptionStr.machineName,
            name: `machineName_${quotationCnt}_${urlParamMcCnt}`,
            type: 'text',
            placeholder: 'Type here',
            minLength: 3,
            smText: true,
            maxVal: false
        }
        const description = {
            rmClassName: true,
            errorMsg: false,
            labelTwo: '',
            labelOne: machineNameDescriptionStr.description,
            name: `machineDescription_${quotationCnt}_${urlParamMcCnt}`,
            type: 'text',
            placeholder: 'Type here',
            minLength: 3,
            smText: true,
            maxVal: false
        }
        updateCurrentVariable({ variable: [machine.name, description.name], isImage: false })
        return (<div className='md-height sm-mobileView'>
            {inputField(machine)}
            {inputField(description)}
        </div>)
    }
    function purposeModalBrand(params: any) {
        setStatusBarUpdate(45)
        const purpose = {
            rmClassName: true,
            errorMsg: false,
            labelTwo: '',
            labelOne: purposeModalBrandStr.purpose,
            name: `machinePurchasePurpose_${quotationCnt}_${urlParamMcCnt}`,
            type: 'text',
            placeholder: 'Type here',
            minLength: 3,
            smText: true,
            maxVal: false, removeSpecialChar: false

        }
        const modal = {
            rmClassName: true,
            errorMsg: false,
            labelTwo: '',
            labelOne: purposeModalBrandStr.modal,
            name: `machineModel_${quotationCnt}_${urlParamMcCnt}`,
            type: 'text',
            placeholder: 'Type here',
            minLength: 3,
            smText: true,
            maxVal: false, removeSpecialChar: true
        }
        const brand = {
            rmClassName: true,
            errorMsg: false,
            labelTwo: '',
            labelOne: purposeModalBrandStr.brand,
            name: `machineBrandName_${quotationCnt}_${urlParamMcCnt}`,
            type: 'text',
            placeholder: 'Type here',
            minLength: 3,
            smText: true,
            maxVal: false, removeSpecialChar: true
        }
        updateCurrentVariable({ variable: [purpose.name, modal.name, brand.name], isImage: false })

        return (<div className='md-height sm-mobileView'>
            {inputField(purpose)}
            {inputField(modal)}
            {inputField(brand)}
        </div>)
    }
    ///machine clarification
    function machineClarification(params: any) {
        setStatusBarUpdate(55)
        const machineConditionCard = { centerAlign: false, spaceBetween: false, callBackHandler: () => { }, name: `machineClassification_${quotationCnt}_${urlParamMcCnt}`, labelOne: '', labelTwo: machineClassification, sizeCard: 'md-card', data: [{ label: machineClassificationObj.labelOne.trim(), value: 'Standard' }, { label: machineClassificationObj.labelTwo.trim(), value: 'Customised' }], minLength: 3, maxLength: 3 };
        updateCurrentVariable({ variable: [machineConditionCard.name], isImage: false })
        return (
            <div>
                {cardComponent(machineConditionCard)}
            </div>
        )
    };

    //update current variable inside state 
    function updateCurrentVariable({ variable, isImage = false }: { variable: Array<string>, isImage?: boolean }) {
        if (!state.currentVariableNames.length || variable.join() !== state.currentVariableNames.join()) setState((prevState: any) => {
            return {
                ...prevState,
                currentVariableNames: variable,
                isImageVariable: isImage,
            }
        })
    }

    function deleteFormVal(params: Array<string>) {
        if (params.length && formValue && formValue.assetPurchase) params.forEach(item => delete formValue.assetPurchase[item])
    }

    //machine type
    function machineTypeFields(params: any) {
        setStatusBarUpdate(15)
        let machineType = latestVariable?.machinePurposeCategory?.value;
        const getMcVal = IsJsonString(machineType) ? JSON.parse(machineType) : machineType;



        updateCurrentVariable({ variable: [`quotationMachineType_${quotationCnt}`] })
        const machineConditionCard = {
            centerAlign: false,
            spaceBetween: false,
            callBackHandler: () => {
                if (formValue && formValue.assetPurchase) {
                    let delItem: Array<string> = [];
                    for (let varArr of Object.entries(formValue.assetPurchase)) {
                        let [key, value]: any = varArr;
                        const getIndx = key.search(/[0-9]/g);

                        if (key[getIndx] === quotationCnt && value) delItem.push(key)
                    }
                    if (delItem.length) deleteFormVal(delItem)

                }
            },
            name: `quotationMachineType_${quotationCnt}`,
            labelOne: '', labelTwo: typeOfMachine,
            sizeCard: 'sm-card',
            data: [{ label: 'New', value: 'NEW' }, { label: 'Used', value: 'USED' }].filter((v: any) => getMcVal.includes(v.value)), minLength: 3, maxLength: 3
        };
        const docs = <div>
            {cardComponent(machineConditionCard)}
        </div>
        const getCurrentMcType = customeGet(formValue, `assetPurchase.quotationMachineType_${quotationCnt}.value`, null)
        if (parseInt(quotationCnt) === 1 && !getCurrentMcType && getMcVal) {

            sectionpopulatore('assetPurchase', {
                [`quotationMachineType_${quotationCnt}`]: { value: getMcVal[0].charAt(0).toUpperCase() + getMcVal[0].slice(1), valueInfo: {}, type: "String" }
            }, props);
        }
        return docs;

    };
    //machine purchase 
    function machinePurchase(params: any) {
        updateCurrentVariable({ variable: [`machinePurchaseFrom_${quotationCnt}`] })
        setStatusBarUpdate(20)
        const deleteFieldVal = [`quotationNumber_${quotationCnt}`, `quotationDate_${quotationCnt}`, `referenceNumber_${quotationCnt}`, `agreementDate_${quotationCnt}`, `quotationVendorGstNo_${quotationCnt}`, `quotationVendorName_${quotationCnt}`];
        const machineConditionCard = { centerAlign: false, spaceBetween: false, callBackHandler: () => { deleteFieldVal.forEach((variable: any) => delete formValue.assetPurchase[variable]) }, name: `machinePurchaseFrom_${quotationCnt}`, labelOne: '', labelTwo: purchaseFrom.replace(quotationCnt), sizeCard: 'sm-card', data: [{ label: purchasedFrom.label.trim(), value: 'INDIVIDUAL' }, { label: purchasedFrom.labelTwo.trim(), value: 'VENDOR' }], minLength: 3, maxLength: 3 };
        return (
            <div>
                {cardComponent(machineConditionCard)}
            </div>
        )
    };


    //quantity price total cost
    function quantityPriceCost(params: any) {
        setStatusBarUpdate(60)
        const purchasePrice = {
            rmClassName: true,
            errorMsg: false,
            labelTwo: '',
            labelOne: quantityPurchasePriceCost.price,
            name: `purchasePriceWithGst_${quotationCnt}_${urlParamMcCnt}`,
            type: 'number',
            placeholder: 'Type here',
            minLength: 3,
            maxLength: 99999999,
            smText: true,
            maxVal: false,
            reqMinlength: false,
            rupeesFormate:true,
        }
        const quantity = {
            rmClassName: true,
            errorMsg: 'Maximum Machine Count 99',
            name: `machineQuantity_${quotationCnt}_${urlParamMcCnt}`,
            type: 'number',
            placeholder: '',
            maxLength: 99,
            minLength: 1,
            smText: true,
            reqMinlength: true,
            maxVal: false,minimumAmt:true,
        };
        const calculateTotalVal = customeGet(formValue, `assetPurchase.purchasePriceWithGst_${quotationCnt}_${urlParamMcCnt}.value`, 0)
        const quantityCount = customeGet(formValue, `assetPurchase.machineQuantity_${quotationCnt}_${urlParamMcCnt}.value`, 0)
        updateCurrentVariable({ variable: [quantity.name, purchasePrice.name], isImage: false });
        const isValidFields = calculateTotalVal && quantityCount ? true : false;
        return (
            <div className='md-height sm-mobileView'>
                {combinedLabel(quantityPurchasePriceCost.quantity, '')}
                <div className='machineQuantity'>
                    {inputField(quantity)}
                </div>
                {inputField(purchasePrice)}
                {combinedLabel(quantityPurchasePriceCost.totalCost, '')}
                <div className='totalCost'>{isValidFields ? `₹${calculateTotalVal * quantityCount}` : null}</div>
            </div>
        )
    }





    //expected date of delivery 
    console.log(advancePayment)
    function fourInputFields(param: any) {
        setStatusBarUpdate(70)
        const paymentPercentage = {
            rmClassName: true,
            labelTwo: '',
            labelOne: paymentPercentageStr,
            name: `paymentPercent_${quotationCnt}_${urlParamMcCnt}`,
            type: 'number',
            placeholder: '',
            maxLength: 100,
            minLength: 1,
            smText: true,
            maxVal: false,
            reqMinlength: true,
            errorMsg: advancePayment.replace('1', urlParamMcCnt)

        };
        const totalCost = customeGet(formValue, `assetPurchase.machineTotalCost_${quotationCnt}_${urlParamMcCnt}.value`, 99999999);
        const advancePaidAmt = {
            rmClassName: true,
            labelTwo: '',
            labelOne: advancePaidAmtStr,
            name: `advancePaidAmt_${quotationCnt}_${urlParamMcCnt}`,
            type: 'number',
            placeholder: '',
            maxLength: totalCost,
            minLength: 1,
            smText: true,
            errorMsg: invalidMarginMoney.replace('1', urlParamMcCnt),
            maxVal: false,


        }
        //
        updateCurrentVariable({
            variable: [`machineExpectedDeliveryDate_${quotationCnt}_${urlParamMcCnt}`, `paymentDuration_${quotationCnt}_${urlParamMcCnt}`,
            paymentPercentage.name, advancePaidAmt.name], isImage: false
        })
        let [date1, date2] = [new Date(), new Date()];
        date1.setDate(date1.getDate() - 1);
        date2.setDate(date2.getDate() + 30)
        const nextThirtyDay = lessthanThirtyDayQuotationDelivery;


        return (<div className='md-height sm-mobileView'>
            {dateOfBirth({
                startValue: date1, endValue: date2, name: `machineExpectedDeliveryDate_${quotationCnt}_${urlParamMcCnt}`,
                label: expectedDateOfDelivery, stateUpdate: false, errorMessage: nextThirtyDay.replace('xxxxxx', 'date of delivery')
            })}
            {dateOfBirth({ errorMessage: nextThirtyDay.replace('xxxxxx', 'payment term duration'), startValue: date1, endValue: date2, name: `paymentDuration_${quotationCnt}_${urlParamMcCnt}`, label: termDuration, stateUpdate: false })}
            {inputField(paymentPercentage)}
            {inputField(advancePaidAmt)}
        </div>)
    }

    //add another quotation
    const anotherQuotationObj = {
        name: `addAnotherQuotation_${quotationCnt}`,
        data: yesNoData,
        sizeCard: 'xs-card',
        labelTwo: '',
        labelOne: doYouWantAnotherQuotation,
        callBackHandler: () => { },
        centerAlign: true,
        spaceBetween: false,
    };
    //machineInfoSimilar
    const machineInfoSimilarObj = {
        name: `machineInfoSimilar_${quotationCnt}_${urlParamMcCnt}`,
        data: yesNoData,
        sizeCard: 'xs-card',
        labelTwo: '',
        labelOne: machineSimilarPrev,
        callBackHandler: () => { },
        centerAlign: true,
        spaceBetween: false,
    };
    //machineInfoSimilar
    function copyMachineData() {
        const listOfMachine = Array(parseInt(urlParamMcCnt) - 1).fill('2').map((item, index: any) => {
            const getCount = parseInt(index) + 1;
            return { value: `Machine_${getCount}`, label: `Machine - ${getCount}` }
        });
        return {
            name: `copyMachineName_${quotationCnt}_${urlParamMcCnt}`,
            data: listOfMachine,
            sizeCard: 'sm-card',
            labelTwo: pleaseSelectMc,
            labelOne: '',
            callBackHandler: () => { },
            centerAlign: true,
            spaceBetween: false,
        };
    }

    function backButtonHandler() {
        switch (location) {
            case 'path':

                break;

            default:
                goBack();
                break;
        }
    }

    //machine details
    const machineDetailsData = () => {

        const label = belowAretheDetails;;
        const data = assetPurchaseDetailsHandler([assetDetails[`quotation_${quotationCnt}`]], loginReg.selectLanguage.valueInfo.currentLanguage, quotationCnt) || [];

        console.log(data)
        return (<>
            {whiteBackGround({
                border: false,
                label,
                data,
                maxHeight: '300px',
                bottomLabel: pleaseConfirm
            })}
        </>)
    }
    let header;
    const { verifyOtpBtn } = useLoginRegPage();
    let footerButton = nextBtn;

    const commonHeaderForQuotation = [`/assetPurchase/${quotationCnt}`, `/assetPurchase/${quotationCnt}/quotationImg`, `/assetPurchase/${quotationCnt}/purchaseFrom`,
    `/assetPurchase/${quotationCnt}/machineCount`, `/assetPurchase/${quotationCnt}/vendorNameGst`, `/assetPurchase/${quotationCnt}/quotationNumberDate`]
    console.log(machineTypeValue)
    if (location === `/assetPurchase/${quotationCnt}/machineDetails/${urlParamMcCnt}`) {
        footerButton = verifyOtpBtn;
        header = machineDetailSummary
    } else if (commonHeaderForQuotation.includes(location)) header = quotationDetailHeader.replace('1', quotationCnt);
    else if (location === `/assetPurchase/${quotationCnt}/addAnotherQuotation`) {
        header = quotationDetailHeader.replace('1', '');
    } else {


        // newMachineHeading,machinesHeading
        if (machineTypeValue.toLowerCase() === 'new') { header = newMachineHeading.replace('#', quotationCnt).replace('*', urlParamMcCnt) }
        if (machineTypeValue.toLowerCase() === 'used') { header = machinesHeading.replace('#', quotationCnt).replace('*', urlParamMcCnt) }
        //  = `Quotation-${quotationCnt} ${machineTypeValue.charAt(0).toUpperCase() + machineTypeValue.slice(1).toLowerCase()} Machine-${urlParamMcCnt} Details`
    }
    return (<>
        <Header title={header} phoneICon={true} />
        <div>
            <div className={`document_container isSliderTopTrue `}>
                <div className="status_slider_top" >
                    <SliderStatus step={5} value={statusBarUpdate} />
                </div>
                <form>
                    <FormSection name="assetPurchase">
                        <Switch>
                            <Route exact path={'/assetPurchase/:id'} render={() => (<>{machineTypeFields({})}</>)} />
                            <Route exact path={'/assetPurchase/:id/purchaseFrom'} render={() => (<>{machinePurchase({})}</>)} />
                            <Route exact path={'/assetPurchase/:id/quotationImg'} render={() => {
                                updateCurrentVariable({ variable: [`quotationDoc_${quotationCnt}`], isImage: true })
                                setStatusBarUpdate(25)
                                return (<>{uploaderComponent({ ...state.uploader, name: `quotationDoc_${quotationCnt}`, ...(machineTypeValue && machineTypeValue.toLowerCase() === 'used' && { labelOne: `${agreementLetter}-${quotationCnt}`, labelTwo: '' }) })}</>)
                            }
                            } />
                            <Route exact path={'/assetPurchase/:id/machineCount'} render={() => machineCntHandler({})} />
                            <Route exact path={'/assetPurchase/:id/vendorNameGst'} render={() => vendorNameAndGst({})} />
                            <Route exact path={'/assetPurchase/:id/quotationNumberDate'} render={() => quotationNumberDate({})} />
                            <Route exact path={'/assetPurchase/:id/machineNameDescription/:machineCnt'} render={() => machineNameDescription({})} />
                            <Route exact path={'/assetPurchase/:id/purposeModalBrand/:machineCnt'} render={() => purposeModalBrand({})} />
                            <Route exact path={'/assetPurchase/:id/machineClasification/:machineCnt'} render={() => machineClarification({})} />
                            <Route exact path={'/assetPurchase/:id/quantityPriceCost/:machineCnt'} render={() => quantityPriceCost({})} />
                            <Route exact path={'/assetPurchase/:id/paymentPercentage/:machineCnt'} render={() => fourInputFields({})} />
                            <Route exact path={'/assetPurchase/:id/yearOfManufacture/:machineCnt'} render={() => {
                                updateCurrentVariable({ variable: [`machineManufactureYear_${quotationCnt}_${urlParamMcCnt}`], isImage: false })
                                setStatusBarUpdate(75)
                                const ManufactureYear: any = {
                                    rmClassName: true,
                                    labelTwo: '',
                                    labelOne: yearOfManufacturing,
                                    name: `machineManufactureYear_${quotationCnt}_${urlParamMcCnt}`,
                                    type: 'number',
                                    placeholder: '',
                                    maxVal: new Date().getFullYear(),
                                    minLength: 4,
                                    maxLength: 4,
                                    smText: true,
                                    errorMsg: lessthanCurrentYear.replace('1', urlParamMcCnt),

                                }

                                return (<div className='md-height sm-mobileView'>
                                    {inputField(ManufactureYear)}
                                </div>
                                )
                            }} />
                            <Route exact path={'/assetPurchase/:id/machineDetails/:machineCnt'} render={() => {
                                setStatusBarUpdate(100)
                                return machineDetailsData()
                            }} />
                            <Route exact path={'/assetPurchase/:id/addAnotherQuotation'} render={() => {
                                setStatusBarUpdate(95)
                                updateCurrentVariable({ variable: [anotherQuotationObj.name], isImage: false })
                                return cardComponent(anotherQuotationObj)
                            }} />
                            <Route exact path={'/assetPurchase/:id/machineInfoSimilar/:machineCnt'} render={() => {
                                updateCurrentVariable({ variable: [machineInfoSimilarObj.name], isImage: false })
                                setStatusBarUpdate(85)
                                return cardComponent(machineInfoSimilarObj)
                            }} />
                            <Route exact path={'/assetPurchase/:id/copyMachineList/:machineCnt'} render={() => {
                                const machineCopy = copyMachineData();
                                setStatusBarUpdate(90)
                                updateCurrentVariable({ variable: [machineCopy.name], isImage: false })
                                return cardComponent(machineCopy)
                            }} />
                        </Switch>
                    </FormSection>
                </form>
            </div>
            <div className={`button_control_wraper`}>
                <div className={`back_button_wraper`}>
                    {" "}
                    <BackButton text={false} back={backButtonHandler} />
                </div>
                <div className={`status_slider status_slider_bottom_responsive `}>
                    <SliderStatus step={5} value={statusBarUpdate} />
                </div>
                <div className={`nextArrowBtn `} tabIndex={1}>
                    <Button
                        name={footerButton}
                        color={nextButton || nextBtnEnable ? false : true}
                        forawardArr={true}
                        appStart={nextButtonHandler}
                        loadingNextBtn={false}
                    />
                </div>

                <div></div>
            </div>

        </div>
    </>)
}
const AssetForm = reduxForm({
    // a unique name for the form
    form: 'assetPurchase',
    destroyOnUnmount: false
})(IndexAssetPurchase)

export default AssetForm;