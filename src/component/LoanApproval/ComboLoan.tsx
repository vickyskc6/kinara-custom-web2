/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { comboLoanData } from '../../store/actions/loanApprovalActionCreator';
// import { customeGet } from '../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant';
import './LoanApproval.css';

type Props = { callBackHandler: any, loanApprovalTxt: any, language: any }

const ComboLoan = ({ callBackHandler, language }: Props) => {
    const loanApprovalStatus = useSelector((state: any) => state.loan);
    const dispatch = useDispatch();

    const getDsResponse = loanApprovalStatus.existingValues && JSON.parse(loanApprovalStatus.existingValues.calculateLoanAmountDSResponse.value);
    const { combo_details, lap_details } = getDsResponse.body
    useEffect(() => {
        dispatch(comboLoanData(getDsResponse))
    }, [])


    const loanAmount = (amount = 20000) => {
        const getApproachVal: any = language['monthlyEmi'].split(' ');
        const approach = getApproachVal.pop();

        return (
            <div className="loanAmount_container">
                <p className='loanAmount'>&#8377; {amount}</p>
                <p className='monthlyEmi mdTxt'>{getApproachVal.join(' ')}</p>

                <p className='approx smTxt'>{approach}</p>
            </div>
        )
    }
    const loanAmtDetails = ({ amount = 20000, interest = 12, tenure = 12, loanType = 'lap', tenureReductionPossible = 'no' }) => {
        return (<div className="loanAmtDetails_container">
            <div>
                <p className='loanTypeTxt'>{loanType.toUpperCase()}</p>
                <p className='footerAmt'>&#8377; {amount}</p>
                <p className='mdTxt'>{language.loanAmount}</p>
            </div>
            <div>
                <p className='combo_tenure'>{tenure}</p>
                <p className='tenureInterestTxt'>{language.tenure}</p>
                <p className='tenureInterestTxt'>{language.months}</p>

            </div>
            <div>
                <p className='combo_tenure'>{interest} %</p>
                <p className='tenureInterestTxt'>{language.intrest}</p>
                <p className='tenureInterestTxt'>{language.rate}</p>

            </div>
            <div>
                <button className='comboBtn' type='button' onClick={() => callBackHandler(loanType, tenureReductionPossible)}>{'Select'}</button>
            </div>
        </div>)

    }
    const lapLoanAmt = lap_details.loan_amount;
    const lapTenure = lap_details.tenure;
    const lapInterest_rate = lap_details.interest_rate;
    const lapEmi = lap_details.kinara_emi;
    const comboLoanAmt = combo_details.loan_amount;
    const comboTenure = combo_details.tenure;
    const comboInterest_rate = combo_details.interest_rate;
    const laptenureReductionPossible = combo_details.tenure_reduction_possible;
    const comboTenureReductionPossible = combo_details.tenure_reduction_possible;
    const comboEmi = combo_details.kinara_emi;
    return (<>
        <div className='combo_loanContainer'>
            <div className='combo_header'>{loanAmount(lapEmi)}{loanAmount(comboEmi)}</div>
            <div className='hervikas mdTxt'>{language.discountApplied}</div>
            <div className='combo_footer'>
                {loanAmtDetails({ amount: lapLoanAmt, tenure: lapTenure, interest: lapInterest_rate, loanType: "lap", tenureReductionPossible: laptenureReductionPossible })}
                {loanAmtDetails({ amount: comboLoanAmt, tenure: comboTenure, interest: comboInterest_rate, loanType: 'combo', tenureReductionPossible: comboTenureReductionPossible })}
            </div>

        </div>
    </>)
}

export default ComboLoan;