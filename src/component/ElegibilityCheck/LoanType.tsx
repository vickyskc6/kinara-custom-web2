import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useLocation } from 'react-router-dom';
import { /* useAdressCardString */useExistingCustomer, useLanguageString } from '../../customeHooks/getCurrentLanuage/useCurrentLanguage';
import useWebLastAccessScreen from '../../customeHooks/lastAccessScreen/useWebLastAccessScreen';
import { eligibilityProcessVarUpdate, propertyCount as propertyCountAction, /* resetEligibilityStateValue */ } from '../../store/actions/EligibilityCheck';
import { combinedLabel } from '../Helper/form/antdRf/antdRF';
import { customeGet } from '../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant';
import './indexEligibilityCheck.css'
import { sectionpopulatore } from './PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection';
import { adjustEventLogging } from '../../chatBot';

interface Props {
    foreClouserData: any,
    propertyCount?: any,
    formValue?: any
}

const LoanType = (props: Props) => {
    const { foreClouserData, propertyCount } = props;
    // const { loanType: { loanTypeLabel } } = useAdressCardString();
    const { lapFlow } = useExistingCustomer();
    const language = useLanguageString()
    const {
        loanAmt2to50l: { twoLacToFiftyLac1, twoLacToFiftyLac2 },
        loanAmtUpto2l: { twoLahk1, twoLahk2 },
        loanAmtUpto30l: { thirtyLahk1, thirtyLahk2, aplStr },
        whatTypeLoanYouNeed, stlString,
        propertyEligibleFailSecond, propertyHasbeenReject, assetPurchase, ltlString, lapLabel
        // loanType
    } = lapFlow;
    const dispatch = useDispatch();
    const history = useHistory();
    const { pathname } = useLocation()
    useWebLastAccessScreen(pathname)
    const { eligibilityContainer: eligible, /* form */ } = useSelector((state: any) => state);
    const newCustFlow = pathname === '/eligibilityCheck/chooseProductType-newFlow';


    let { existCustEligibleVal, processVariableUpdateList: { ExistingCust_full_data, Applicant_dedupeKycIndividual_Resp } } = eligible;
    const otherPropertyStatus = customeGet(eligible, 'processVariableUpdateList.property_otherPropertyStatus.value', null);

    existCustEligibleVal = existCustEligibleVal ? existCustEligibleVal : { data: customeGet(eligible, 'processVariableUpdateList.ExistingCust_eligibility_Resp.value', null) };
    const completeFlow = pathname === '/eligibilityCheck/chooseProductType' ? true : false;
    function selectLnTypeHandler(e: any) {
        e.preventDefault();
        const value = e.target.value;
        dispatch(eligibilityProcessVarUpdate('customer_productType', value, 'String'));
        dispatch(eligibilityProcessVarUpdate('customer_productValidated', true, 'Boolean'));
        dispatch(eligibilityProcessVarUpdate('showProductTypeCard', true, 'Boolean'));

        if (completeFlow && !newCustFlow) {
            history.push('/eligibilityCheck/requiredLoanForRejectCase')
            return;
        }
        props.formValue && props.formValue.eligibilityCheck && delete props.formValue.eligibilityCheck.loanPurpose;
        const category = value === 'bill discounting' ? "nonEmiBased" : 'emiBased'
        dispatch(eligibilityProcessVarUpdate('customer_productCategory', category, 'string'));
        sectionpopulatore('eligibilityCheck', { 'customer_productCategory': { value: category, type: "string", valueInfo: {} } }, props)
        if (value === 'bill discounting') {
            const billDiscountingVariable = {
                customer_productLimitType: { value: 'New Limit', type: 'string', valueInfo: { value: 'new_limit' }, disabled: true },
                loanPurpose: { value: "Working Capital", type: "string", valueInfo: {} },
                loanTerm: { value: "0", valueInfo: {}, type: "string" }
            }
            sectionpopulatore('eligibilityCheck', billDiscountingVariable, props)

            dispatch(eligibilityProcessVarUpdate("", {
                ...billDiscountingVariable,
                customer_productLimitType: { value: 'new_limit', type: "string", valueInfo: {} },
                vintage: { value: "12", type: "string", valueInfo: {} }
            }, ''));


        } else {
        //     const resetList = ['vintage', 'customer_productLimitType', "howOldYourBusiness", "loanPurpose", "customer_productLimitType"];
        //     let persistExistVal = JSON.parse(JSON.stringify(eligible.processVariableUpdateList))
        //     const isFormValid = form?.eligibilityCheck?.values?.eligibilityCheck
        //     resetList.forEach(v => {
        //         if(isFormValid){

        //             delete form.eligibilityCheck.values.eligibilityCheck[v];
        //             delete persistExistVal[v]
        //         }
        //     })
        //    if(isFormValid) dispatch(resetEligibilityStateValue(Object.keys(persistExistVal)))
        }
        if (value === 'stl' && !newCustFlow) { history.push('/eligibilityCheck/VerifyBusinessDetails') }
        else {
            if (value === 'apl') sectionpopulatore('eligibilityCheck', { loanPurpose: { value: "Machine Purchase", type: "String", valueInfo: { existingCustoVal: true } } }, props)
            if (newCustFlow) {
                adjustEventLogging({dispatch, eventName: 'businessreason_screen', eventType: 'Screen view' })
                return history.push('/eligibilityCheck/reasonForLoan')}
            const rel_details = JSON.parse(ExistingCust_full_data.value)
            const individual = JSON.parse(Applicant_dedupeKycIndividual_Resp.value);
            foreClouserData(existCustEligibleVal, rel_details, individual, true);
            if (value === 'lap') dispatch(propertyCountAction(1));

        }
    }

    function cardUi(value: any, strOne: string, strTwo: string, strThr: string) {
        const smText = language === 'Kannada' ? 'smallText' : '';
        const setMaxHeight = value.includes('bill discounting') ? 'maxHeight' : '';
        return (<div className={`loanTypeParent`}>
            <button className={`lonTypeCard ${smText} ${setMaxHeight}`} value={value} onClick={selectLnTypeHandler}>
                {strThr}
            </button>
            <span className='loanTypeAmtMonth'>{strOne}</span>
            <span className='loanTypeAmtMonth'>{strTwo}</span>
        </div>)
    }
    let label = completeFlow ? combinedLabel(propertyHasbeenReject.labelOne, propertyEligibleFailSecond.labelTwo) : propertyCount === 2 ? combinedLabel(propertyEligibleFailSecond.labelOne, propertyEligibleFailSecond.labelTwo, false, false, true) : combinedLabel('', whatTypeLoanYouNeed);
    if (newCustFlow) label = combinedLabel('', whatTypeLoanYouNeed);
    const aplTenure = thirtyLahk2.replace(6, 12);
    function updateCustLoanType() {
        return (<>

            {cardUi('apl', aplStr, aplTenure, assetPurchase)}
            {cardUi('ltl', thirtyLahk1, thirtyLahk2, ltlString)}
            {cardUi('stl', twoLahk1, twoLahk2, stlString)}
            {billDiscounting()}
        </>)
    }
    function billDiscounting() {
         if(1<12) return null;
        return (<>
            {cardUi('bill discounting', thirtyLahk1, thirtyLahk2.replace('>','').replace('6','12'), "Receivable Financing/Bill Discounting")}
        </>)
    }
    function existingFLow() {
        return (<>

            {existCustEligibleVal.data.product_type_available.includes('apl') && cardUi('apl', aplStr, aplTenure, assetPurchase)}
            {existCustEligibleVal.data.product_type_available.includes('ltl') && cardUi('ltl', thirtyLahk1, thirtyLahk2, ltlString)}
            {existCustEligibleVal.data.product_type_available.includes('stl') && cardUi('stl', twoLahk1, twoLahk2, stlString)}
            {(propertyCount !== 2 && !completeFlow && (otherPropertyStatus !== 'NO')) &&
                existCustEligibleVal.data.product_type_available.includes('lap') && cardUi('lap', twoLacToFiftyLac1, twoLacToFiftyLac2, lapLabel)}
            {billDiscounting()}
        </>)
    }

    return (
        <div className="md-height sm-mobileView">
            <div className={`cardLabel`}>
                {label}
            </div>
            {newCustFlow ? updateCustLoanType() : existingFLow()}

        </div>
    )
}

export default LoanType
