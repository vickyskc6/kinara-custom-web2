import React from 'react'
import { /* useDispatch */ useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { Field, getFormValues } from 'redux-form';
import '../../../App.less'
import { useCustomeButtonControls } from '../../../customeHooks/buttonControls/buttonControls';
import { useCoApplicantLabels } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage';
import useWebLastAccessScreen from '../../../customeHooks/lastAccessScreen/useWebLastAccessScreen';
// import { coApplicantExistingCustomer } from '../../../store/actions/coApplicantActionCreator';
// import DoNotHave from '../../Helper/Button/DoNotHave';
import SelectCardItem from '../../Helper/selectCardItem/SelectCardItem';
import { customeGet, rejectAppWhenDocNotHave } from '../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant';
interface Props { currentCoAppCount?: any, setapiLoading?: any, history?: any }

const CoAppPanNotAvail = ({ currentCoAppCount, setapiLoading, history }: Props) => {
    let location = useLocation();
    let currenPath = location.pathname;
    useWebLastAccessScreen(currenPath, currentCoAppCount);
    const { idProof: { panNotAvailText } } = useCoApplicantLabels();

    // const dispatch = useDispatch()
    const loginReg = useSelector((state: any) => state.loginReg)
    const eligibleBusinessName = useSelector((state: any) => state.eligibilityContainer);
    const coApplicantForm: any = useSelector((state: any) => getFormValues("coApplicant")(state));
    const isValidPage = customeGet(coApplicantForm,'coApplicant.Applicant_isPanAvailable.valueInfo.value',null)
    async function documentDontHave(data:any) {

        if(data.status === 'I will submit FORM 60') return;
        setapiLoading(true);
        // dispatch(coApplicantExistingCustomer("Applicant_isPanAvailable", 'NO', "String"));
        // const rejectObj = rejectApplicationProcVar("Co-Applicant Screening Inputs", { reject_reson: ,"report_error_message":"Valid KYC document not provided" })
        // const updateResp = await allProcessVarUpdateHandler(loginReg.instanceID, rejectObj);
        // const submitForm = await formSubmitTastCompletionReq(loginReg.data.id,'type',businessName,'eligibile_BusinessName')
        // if (updateResp&&submitForm) {
        //     history.push('/coApplicant/rejected');
        //     return
        // } else { setapiLoading(false); message.info('Something went wrong please try again') }
        const reason = 'PanCard not available and also unwilling to provide form60'
        const businessName = eligibleBusinessName && eligibleBusinessName.processVariableUpdateList && eligibleBusinessName.processVariableUpdateList.eligibile_BusinessName.value;
        const response = await rejectAppWhenDocNotHave('doNotHave', reason, "Co-Applicant Screening Inputs", loginReg, businessName, history,)
        if (response) setapiLoading(false);
    }
    useCustomeButtonControls(true, 55, isValidPage)
    return (
        <div className="md-height welcom_wraper sm-mobileView">
            {/* <div>
                <p className='panNotAvailTxt'>{panNotAvailText.labelOne}</p>
                <p className='panNotAvailTxt'>{panNotAvailText.labelTwo}</p>

            </div>
            <div style={{ marginRight: '18%' }}> */}

            <Field
                name={'Applicant_isPanAvailable'}
                type="text"
                component={SelectCardItem}
                data={[{ status: ' Do not wish to submit Form 60',id:'NO' }, { status: 'I will submit FORM 60' ,id:'YES'}]}
                dataName={"status"}
                sizeCard={'md-card'}
                labelOne={panNotAvailText.labelOne}
                labelTwo={panNotAvailText.labelTwo}
                centerAlignCard={"centerAlign"}
                callbackFun={documentDontHave}
                isEducationComponent={false}
            />
            {/* </div> */}
        </div>
    )
}

export default CoAppPanNotAvail;
