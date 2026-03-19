/* eslint-disable react/react-in-jsx-scope */
import React from 'react';
import { Field, } from "redux-form";
import ValueButton from '../../Helper/form/incrementDegrement/ValueShowButtons/ValueButton';
import { combinedLabel, TextBox } from '../../Helper/form/antdRf/antdRF';
import SelectCardItem from "../../Helper/selectCardItem/SelectCardItem";
import { minLength4, required, gstValidator, minLength3, minLength1, validateNumber } from "../../Helper/form/Validation/Validate";
import Uploader from '../../Helper/Uploader/Uploader';
import './cardLoader.css';
import { convertNumberToWords } from '../../Helper/numberToLetters/NumbersToLetters';
import { MachineText } from '../../../assets/languageStrings/MachineDetails/Machine';
import { notification } from 'antd';
import { customeGet, dateMonthYearFormate } from '../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant'
import Pencil from '../../Helper/successTickMark/pensil';
import CardComponent from '../../BillDiscounting/CardComponent';
import { numberOfTenants, yesNoData } from '../../../mapingValue/mapingValue';


export function circleValueShow({ label = '', number = 0, name = 'count' }) {
    const centerContent = {
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'column',

    }
    return (<div className='md-height sm-mobileView' style={centerContent}>
        <div style={{ marginBottom: '12px' }}>

            {combinedLabel('', label)}
        </div>
        <Field
            name={name}
            component={ValueButton}
            number={number}
            label={''}
        />
    </div>)
}

export function cardComponent(params) {
    const { name, data = [], sizeCard, labelTwo, labelOne, callBackHandler, centerAlign, spaceBetween, smallText = false, ...rest } = params;
    return (
        <div className="md-height sm-mobileView">

            <Field
                name={name}
                type="text"
                component={SelectCardItem}
                data={data.length ? data : []}
                dataName={"label"}
                sizeCard={sizeCard}
                labelTwo={labelTwo ? labelTwo : ""}
                labelOne={labelOne ? labelOne : ""}
                callbackFun={callBackHandler}
                isEducationComponent={true}
                required={true}
                centerAlignCard={centerAlign ? 'centerAlign' : ''}
                spaceBetween={spaceBetween ? true : ''}
                smallText={smallText}
                {...rest}
            />
        </div>
    )
}

//input field 
export function inputField(params) {
    const { rmClassName = false, labelOne = '', labelTwo = '', name = '', type = 'text', placeholder = 'Type here', maxLength = 100, minLength = 6, smText = false, maxVal = false, reqMinlength = false, ...rest } = params;
    let rmMinlenReq = reqMinlength ? [] : minLength === 3 ? [minLength3] : minLength === 1 ? [minLength1] : [minLength4];

    if (rest.gstValidation) rmMinlenReq.push(gstValidator);
    if (rest.minimumAmt) rmMinlenReq.push(validateNumber)
    return (
        <div className={rmClassName ? '' : "md-height sm-mobileView"}>
            <Field
                component={TextBox}
                placeholder={placeholder}
                minLength={minLength}
                maxLength={maxLength}
                labelOne={labelOne}
                labelTwo={labelTwo}
                name={name}
                type={type}
                isEmail={true}
                errorMsg={params?.errorMsg && params?.errorMsg ? params?.errorMsg : 'Please enter valid Input'}
                maxVal={maxVal || maxLength}
                validate={[required, ...rmMinlenReq]}
                smallTextLabel={smText ? true : false}
                {...rest}
            />
        </div>
    )
};

//uploader component 

export function uploaderComponent(params) {
    const { labelOne = '', labelTwo = '', name = '', type = '', sizeCard = 'md-box', removeClassName = false, ...rest } = params
    return (
        <div className={removeClassName ? '' : "md-height sm-mobileView"}>
            <Field
                name={name}
                type={type}
                component={Uploader}
                labelOne={labelOne}
                labelTwo={labelTwo}
                size={sizeCard}
                aadharSide={false}
                {...rest}
                existingDocsValues={[]}
            />
        </div>
    )
}

export function whiteBackGround({ overflowY = 'scroll', data, label, border = false, maxHeight = "250px", bottomLabel = '', bgColor = '#fff', isClassName = true, labelOne = '' }) {
    const white_background = {
        backgroundColor: bgColor,
        minHeight: '52px',
        maxWidth: "410px",
        minWidth: "300px",
        maxHeight: maxHeight,
        overflowY: overflowY
    }
    const eachItem = {
        borderBottom: border ? "1px solid rgba(196, 196, 196, 0.6)" : 'none',
        margin: 'auto',
        padding: '7px 0px',
        width: '80%',
        fontSize: '18px',
        fontWeight: '500',
        display: 'flex',
        justifyContent: "space-between"
    }
    if (!data.length || !data) return null;
    return (
        <div className={isClassName ? "md-height sm-mobileView" : ''}>
            <div style={{ padding: '10px', marginRight: '10px' }}>
                {combinedLabel(labelOne, label)}
            </div>
            <div style={white_background}>
                {data.map((v) => {
                    return (<div key={v.label}>
                        <div style={eachItem} >
                            {v.label && v.labelBold ? <strong>{v.label}</strong> : v.label}
                        </div>
                        <div style={eachItem} >
                            {v.children ? v.children : <>
                                {v.boldTxt !== undefined ? <strong>{v.boldTxt}</strong> : <span>{v.value ? v.value : ''}</span>}  {v.icon && v.callBackFun && <span onClick={() => v.callBackFun(v)}><Pencil /></span>}
                            </>}
                        </div>
                    </div>)
                })}
            </div>
            {
                bottomLabel && <div style={{ padding: '10px', marginRight: '10px' }}>
                    {combinedLabel(bottomLabel, '')}
                </div>
            }
        </div >
    )
}
const fontStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    marginTop: '4%',
    fontSize: '18px',
    fontWeight: '700',
    color: '#989898'
}
const dark = { color: '#484848' };
const combineData = { ...fontStyle, ...dark }
export const machineryDetails = (params) => {
    let { labelOne = '', labelTwo = '', model = '', marketValue = 0, secondSection = true, twoSectionData = {} } = params
    const twoSectionAvail = Object.keys(twoSectionData).length ? true : false;
    console.log(twoSectionAvail, twoSectionData)

    return (
        <div className="md-height sm-mobileView">
            <div style={{ padding: '10px', marginRight: '10px' }}>
                {combinedLabel('', labelOne, true)}
            </div>
            {!twoSectionAvail && secondSection && <>
                <div style={fontStyle}>{marketValue}</div>
                <div style={combineData}>
                    <p >{`₹`}</p>
                    <p style={{ maxWidth: '91%' }}>
                        {convertNumberToWords(marketValue)}
                    </p>
                    <div>{`₹`}</div>
                </div>
            </>}
            {twoSectionAvail && twoSectionData.hasOwnProperty('stock_value_finished_goods') && <>
                {combinedLabel(twoSectionData.stock_value_finished_goods.label, '', true)}
                <div style={fontStyle}>{twoSectionData.stock_value_finished_goods.value}</div>
                <div style={combineData}>
                    <p >{`₹`}</p>
                    <p style={{ maxWidth: '91%' }}>
                        {twoSectionData.stock_value_finished_goods.value ? convertNumberToWords(twoSectionData.stock_value_finished_goods.value) : 'Zero'}
                    </p>
                    <div>{`₹`}</div>
                </div>
            </>}
            {twoSectionAvail && twoSectionData.hasOwnProperty('stock_value_raw_material') && <>
                {combinedLabel(twoSectionData.stock_value_raw_material.label, '', true)}
                <div style={fontStyle}>{twoSectionData.stock_value_raw_material.value}</div>
                <div style={combineData}>
                    <p >{`₹`}</p>
                    <p style={{ maxWidth: '91%' }}>
                        {twoSectionData.stock_value_raw_material.value ? convertNumberToWords(twoSectionData.stock_value_raw_material.value) : 'Zero'}
                    </p>
                    <div>{`₹`}</div>
                </div></>}

            {secondSection && <> <div style={{ padding: '10px', marginRight: '10px' }}>
                {combinedLabel('', labelTwo, true)}
            </div>
                <div style={{ fontSize: '18px', margin: '1% auto auto 3%', fontWeight: '700', }}>
                    {model}
                </div> </>}
        </div>
    )
}

//asset purchase details
export function assetPurchaseDetails(assetPurchase = [], language = 'English', quotationCnt = 0) {
    const machineTextStr = MachineText;

    const { typeOfMachine,
        // machineIntheQuote,
        machineNameDescription,
        // refNumberAgreementDate,
        vendorNameSellerName, quoteRefNum, newMachineHeading, machinesHeading,
        yearOfManufacturing, pricePlusGst, quoteAgreementDate, vendorGstNumber,
        purposeModalBrand, /* quotationMachineDetails, */
        quantityPurchasePriceCost, quotationDetailHeader, costValue, machineSerialNumber
        // vendorNameGst.vendorGst,vendorNameGst
        // vendorNameGst.vendorName
    } = machineTextStr[language].secureSemiSecure;
    let result = {};
    if (!Array.isArray(assetPurchase) && !assetPurchase.length) return [];
    function updateHeaderLabel(machineTypeValue, quoteCnt, urlParamMcCnt) {
        let header;
        if (machineTypeValue.toLowerCase() === 'new') { header = newMachineHeading.replace('#', quoteCnt).replace('*', urlParamMcCnt) }
        if (machineTypeValue.toLowerCase() === 'used') { header = machinesHeading.replace('#', quoteCnt).replace('*', urlParamMcCnt) }
        return header;
    }

    assetPurchase.map((eachObj, index) => {
        let machinetype = eachObj?.quotationMachineType?.value;
        const vendorName = eachObj?.quotationVendorName?.value;
        const gstNumber = customeGet(eachObj, 'quotationVendorGstNo.value', null)
        const refNum = eachObj?.referenceNumber?.value || eachObj?.quotationNumber?.value;
        const quoteRefNumber = eachObj.agreementDate && eachObj.agreementDate.value ? eachObj.agreementDate.value : eachObj.quotationDate.value
        const description = eachObj.machineDetails;

        return result[index + 1] = [
            { label: ``, value: ``, boldTxt: quotationDetailHeader.replace('1', quotationCnt || index + 1) },
            { label: typeOfMachine, value: 'Type of Machine(s)', boldTxt: machinetype },
            // { label: vendorNameGst.vendorName, value: 'Vendor Name', boldTxt: vendorName },
            { label: quoteRefNum, value: 'Reference Number', boldTxt: refNum },
            { label: vendorNameSellerName, value: 'Vendor Name/Seller Name', boldTxt: vendorName },
            ...eachObj.hasOwnProperty('quotationVendorGstNo') && eachObj.quotationVendorGstNo.value ? [{ label: vendorGstNumber.replace('-1', ''), value: 'Vendor GST', boldTxt: gstNumber }] : [],
            { label: quoteAgreementDate, value: 'Quotation/Agreement Date', boldTxt: dateMonthYearFormate(quoteRefNumber) },
            ...description.map((machineDetails, mcIndex) => {
                return [{ label: ``, value: ``, boldTxt: updateHeaderLabel(machinetype, (quotationCnt || (parseInt(index) + 1)), mcIndex + 1) },

                {
                    label: machineNameDescription.machineName, value: 'Machine Name', boldTxt: `${machineDetails.machineName.value}`,
                },
                { label: machineNameDescription.description, value: 'Value', boldTxt: `${machineDetails.machineDescription.value}` },
                { label: purposeModalBrand.modal, value: 'Value', boldTxt: machineDetails?.machineModel?.value },
                { label: purposeModalBrand.brand, value: 'Make/Brand', boldTxt: machineDetails?.machineBrandName?.value },
                { label: yearOfManufacturing, value: 'Year of Manufacture', boldTxt: machineDetails?.machineManufactureYear?.value },
                { label: quantityPurchasePriceCost.quantity, value: 'Quantity', boldTxt: machineDetails?.machineQuantity?.value },
                { label: pricePlusGst, value: 'Price + GST', boldTxt: machineDetails?.purchasePriceWithGst?.value },
                { label: costValue, value: 'Cost/Value of Machine', boldTxt: machineDetails?.machineTotalCost?.value },
                ...machineDetails.hasOwnProperty('machineSerialNo') ? [{ label: machineSerialNumber, value: 'Machine Serial Number', boldTxt: machineDetails?.machineSerialNo?.value }] : [],
                ]
            }).flat(1)
        ]

        // {label:'Machine name and Description',value:'Machine name and Description',boldTxt:refNum},

    });
    return Object.values(result).map(obj => obj).flat();
}

//notification 
function popupNotification() {
    let timer = '';
    return function (params) {
        if (timer) clearTimeout(timer)
        timer = setTimeout(() => {
            const {
                message = 'Notification Title',
                description = 'This is the content of the notification.',
                style = {},
                placement = 'topLeft',
                notificationType = 'open',
                onClose = () => { console.log('closed') },
                duration = 4.5
            } = params;
            notification[notificationType]({
                message,
                description,
                style,
                placement,
                onClose,
                duration
            });

        }, 350);
    }
};
export const openNotification = popupNotification();




export function NumberOfTenants({ label, name, callBackFun }) {
    return <>
        <CardComponent
            callbackFun={(e)=>callBackFun({dataParams:e})}
            data={numberOfTenants}
            labelOne={label}
            labelTwo={''}
            className={true}
            name={name}
            showLabel={true}
            dataName={'id'}
            sizeCard={'lg-card'}
            centerAlignCard=''
        /></>

}

export function CoAppCoOwnerOfProperty({ name, callBack, label,disabled }) {
    return <>
        <CardComponent
            callbackFun={(e)=> callBack(e)}
            data={yesNoData}
            labelOne={label}
            labelTwo={''}
            className={true}
            name={name}
            showLabel={true}
            dataName={'id'}
            sizeCard={'xs-card'}
            disabledField={disabled}
            centerAlignCard=''
        /></>

}