import React, { useEffect } from 'react'
import { cardComponent } from '../IncomeVerification/Helper/commonField';
import Button from '../Helper/Button/Button'
import { yesNoData } from '../../mapingValue/mapingValue.tsx';
import { eligibilityCheckLabels } from '../../assets/languageStrings/eligigbilityCheckSectionLabels/eligibilityCheckSectionLabels';
import { useCustomeButtonControls } from '../../customeHooks/buttonControls/buttonControls';
import { customeGet } from '../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant'
import { useSelector, useDispatch } from 'react-redux';
import { getFormValues } from 'redux-form';
import { eligibilityProcessVarUpdate } from '../../store/actions/EligibilityCheck';
import  useWebLastAccessScreen  from '../../customeHooks/lastAccessScreen/useWebLastAccessScreen';
import { CloseOutlined } from '@ant-design/icons';
import { useLocation } from "react-router-dom";


function WhatisYourTypeOfMachine({ Language = 'English', callBack }) {
    const { eligibilityCheck } = useSelector((state) => getFormValues("eligibilityCheck")(state));
    const { assetPurchase: { typeOfMachine: typeOfMcStr, doYouhaveQuote } } = eligibilityCheckLabels[Language];
    const dispatch = useDispatch();
    const { pathname } = useLocation();
    console.log(pathname,'pathName');

    const typeOfMachine = {
        name: 'machinePurposeCategory_new',
        data: [{ label: 'New', value: 'NEW' }],
        sizeCard: 'sm-card',
        labelTwo: typeOfMcStr,
        labelOne: '',
        callBackHandler: () => { },
        centerAlign: true,
        spaceBetween: false,
        smallText: false,
        uncheck: true
    }
    const typeOfMachinetwo = {
        name: 'machinePurposeCategory_used',
        data: [{ label: 'Used', value: 'USED' }],
        sizeCard: 'sm-card',
        labelTwo: '',
        labelOne: '',
        callBackHandler: () => { },
        centerAlign: true,
        spaceBetween: false,
        smallText: false,
        uncheck: true
    }
    const doYouHaveQuo = {
        name: 'machinePurchaseProofPresent',
        data: yesNoData,
        sizeCard: 'sm-card',
        labelTwo: '',
        labelOne: doYouhaveQuote,
        callBackHandler: (v) => { callBack(v) },
        centerAlign: true,
        spaceBetween: false,
        smallText: true
    }

    const machineVariable = ['machinePurposeCategory_new', 'machinePurposeCategory_used'];
    const allVariable = machineVariable.some((value) => { return customeGet(eligibilityCheck, `${value}.value`, null) });
    const quotationAgreement = customeGet(eligibilityCheck, 'machinePurchaseProofPresent.value', null);
    useCustomeButtonControls(true, 60, allVariable && quotationAgreement);
    useWebLastAccessScreen(pathname);

    useEffect(() => {
        if (allVariable && quotationAgreement) {
            const firstType = customeGet(eligibilityCheck, `machinePurposeCategory_new.value`, null)
            const secondType = customeGet(eligibilityCheck, `machinePurposeCategory_used.value`, null);
            let purposeCatogory = [];
            if (firstType) purposeCatogory.push(firstType.toUpperCase())
            if (secondType) purposeCatogory.push(secondType.toUpperCase())
            const allVariable = {
                machinePurposeCategory: { value: JSON.stringify(purposeCatogory), type: 'String', valueInfo: {} },
                machinePurchaseProofPresent: { value: quotationAgreement.toUpperCase(), type: 'String', valueInfo: {} }
            }
            dispatch(eligibilityProcessVarUpdate('', allVariable, ''))
        }

        return () => {

        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [allVariable, quotationAgreement])


    return (
        <div className="md-height sm-mobileView">


            <div style={{ marginBottom: '-10%' }}>
                {cardComponent(typeOfMachine)}
            </div>
            <div style={{ marginTop: '-15px' }}>
                {cardComponent(typeOfMachinetwo)}
            </div>
            <div style={{ marginTop: '-15px' }}>

                {cardComponent(doYouHaveQuo)}
            </div>

        </div>
    )
}
export default WhatisYourTypeOfMachine;

//quotation select no 
export function quotationSelectNoCard({ text, callBack, height = { first: '', second: '' }, buttonText = 'Ok', secondChildren = true, closeIcon = false, closeCallBack = () => { } }) {

    return (<div className='assetPurchase-popCard' onClick={(e) => e.stopPropagation()}>
        <div className='first-children' style={{ ...(height.first && { height: height.first }) }}>
            {closeIcon && <div className='closeIcon'>

                <CloseOutlined onClick={closeCallBack} />
            </div>}
            <div className='first-children-child'>
                {text}
            </div>
        </div>
        {secondChildren && <div className='second-children' style={{ ...(height.second && { height: height.second }) }}>
            <Button
                name={buttonText}
                appStart={() => callBack()} />
        </div>}
    </div>)
}