/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, ReactNode, useEffect, useState } from 'react'
import CardComponent from '../../BillDiscounting/CardComponent'
import { combinedLabel } from '../../Helper/form/antdRf/antdRF'
import { getFieldValues, isPropertyProductAvail } from '../../BusinessDetails/businessDetailsServices/BusinessDetailsServices'
import { getFormSyncErrors, getFormValues, reduxForm } from 'redux-form'
import { useHistory } from 'react-router-dom'
import LayoutWraper from '../LayoutWraper'
import { useEligibilityCheck, useExistingCustomer } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import { useSelector } from 'react-redux'
import { customeGet } from '../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant'
import { message } from 'antd'
import { allProcessVarUpdateHandler } from '../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection'

type Props = {}

export function insuranceDetails() {
    return [
        { label: 'Fully Involved', value: 'fullyInvolved', id: 'fullyInvolved' },
        { label: 'Partially Involved', value: 'partiallyInvolved', id: 'partiallyInvolved' },
        { label: 'Not Involved', value: 'notInvolved', id: 'notInvolved' },

    ]
}

const InsurerDetails = (props: Props) => {
    const { formState, loginReg, incomeState }: any = useSelector((state: any) => {
        const { machine } = state;
        return {
            machineType: machine,
            formState: getFormValues('insurance')(state),
            syncError: getFormSyncErrors('insurance')(state),
            loginReg: state.loginReg,
            incomeState: state.incomeVerification
        }
    });
    const { latestVariable } = incomeState
    const formValues: any = customeGet(formState, 'insuranceDetails', '');
    const { whoIsInvolved, nomineeHeader } = useExistingCustomer()

    const [state, setState] = useState<{
        length: number,
        currentIndex: number,
        data: Array<ReactNode>,
        enableBtn: boolean,
        loading: boolean
    }>({
        length: 0,
        currentIndex: 0,
        data: [<></>],
        enableBtn: false,
        loading: false
    })

    function cardComponent({ label, name }: { label: string, name: string }) {
        return <CardComponent
            key={name}
            callbackFun={() => { }}
            data={insuranceDetails()}
            labelOne=''
            labelTwo={label}
            className={false}
            name={name}
            showLabel={true}
            dataName={'id'}
            sizeCard={'md-card'}
        />
    }

    function uniq(arr: any) {
        let removeDuplicate: any = {};
        return arr.filter(((item: string) => {
            if (removeDuplicate[item.toString()]) return false;
            else {
                removeDuplicate[item.toString()] = true;
                return true;
            }
        }))
    }
    const isLapFlow = isPropertyProductAvail(latestVariable);
    let coAppCount: any = Array.from({ length: Number(getFieldValues(latestVariable, 'Co_Applicant_Count')) }, (v, i) => i + 1);
    let property_ownerCustType = getFieldValues(latestVariable, 'property_ownerCustType', 'JSONString');
    property_ownerCustType = property_ownerCustType && Array.isArray(property_ownerCustType) ? property_ownerCustType : [];
    coAppCount = coAppCount.filter((item: any) => !property_ownerCustType.includes(`CoApp${item}`));
    let businessRegistered = getFieldValues(latestVariable, `businessRegistered`), isNewFlow = getFieldValues(latestVariable, 'customerFlowType') === 'New' ? true : false;
    let No_Of_Partner = getFieldValues(latestVariable, "No_Of_Partner") ? Number(getFieldValues(latestVariable, "No_Of_Partner")) : 0;
    let exactCoApp = ['LC002', 'LC003'].includes(businessRegistered) && No_Of_Partner > 0 ? No_Of_Partner - 1 : 0;
    console.log(property_ownerCustType,No_Of_Partner)
    // !coAppCount.length&&
    if (exactCoApp && exactCoApp > 0 && isLapFlow) {
        let pvtcoAppList = Array.from({ length: Number(exactCoApp) }, (v, i) => i + 1);
        coAppCount = uniq(coAppCount.concat(pvtcoAppList)).sort();
    }
    
    if (!isNewFlow && isLapFlow) {
        let coAppCountExist: any = Array.from({ length: Number(getFieldValues(latestVariable, 'Co_Applicant_Count')) }, (v, i) => i + 1);
        coAppCountExist = coAppCountExist.filter((item: any) => {
            return getFieldValues(latestVariable, `CoApp${item}_coownerOfHouse`)?.toLowerCase() === 'yes'
        })
        coAppCount = uniq(coAppCount.concat(coAppCountExist))?.sort()
    }
    coAppCount = coAppCount.length;


    const { nextBtn } = useEligibilityCheck();
    useEffect(() => { renderMultiForm() }, []);
    const history = useHistory();
    useEffect(() => {
        const getnames = data && data.slice(currentIndex, currentIndex + 2);
        const isValidPage = getnames.every((item: any) => customeGet(formValues, `${item.name}.value`, null) !== null)
        if (isValidPage !== state.enableBtn) setState((prev) => {
            return {
                ...prev,
                enableBtn: isValidPage
            }
        })
    }, [formValues])
    function renderMultiForm() {
        const arrayData = [
            { component: cardComponent({ label: 'Applicant', name: 'applicantInsuranceInvolved' }), name: 'applicantInsuranceInvolved' },
            ...Array.from({ length: coAppCount }, (v, i) => {
                let count = +i + 1;
                const name = `coApp${count}InsuranceInvolved`;
                return { component: cardComponent({ label: `Co-Applicant ${count}`, name }), name }
            })
        ]
        setState(((prev: any) => {
            return {
                ...prev,
                length: arrayData.length,
                data: arrayData
            }
        }))



    }

    const { currentIndex, data, length } = state;
    function goBackHandler() {
        if (currentIndex && length) {
            setState((prevState: any) => {
                return {
                    ...prevState,
                    currentIndex: prevState.currentIndex - 2
                };
            })
        }
    }

    function loadingBtn(status: boolean) {
        setState((prev) => {
            return {
                ...prev,
                loading: status
            }
        })
    }
    function nextHandler() {
        if (currentIndex + 2 < length) {

            setState((prevState: any) => {
                return {
                    ...prevState,
                    currentIndex: prevState.currentIndex + 2
                };
            })
        } else {
            loadingBtn(true)
            allProcessVarUpdateHandler(loginReg.instanceID, formValues).then(resp => {
                loadingBtn(false)
                history.push('/employeeCount')

            }).catch(e => {
                loadingBtn(false)
                message.error('Unable to update the insurer details')
            })
        }
    }


    return (<>
        <LayoutWraper
            formSectionName={'insuranceDetails'}
            nextButtonName={nextBtn}
            stepVal={10}
            title={nomineeHeader}
            backBtnHandler={goBackHandler}
            nextBtnHandler={nextHandler}
            enableNextButton={state.enableBtn}
            key='insurerDetails'
            loadingNextBtn={state.loading}
        >
            {!currentIndex && combinedLabel('', whoIsInvolved)}
            {data && data.slice(currentIndex, currentIndex + 2).map((v: any) => {

                return <Fragment key={v.name}>{v.component}</Fragment>
            }
            )}
        </LayoutWraper>

    </>)
}
const InsurerDetailsForm = reduxForm({
    // a unique name for the form
    form: 'insurance',
    destroyOnUnmount: false
})(InsurerDetails)

export default InsurerDetailsForm;
