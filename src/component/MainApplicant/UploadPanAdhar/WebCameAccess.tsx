import { message } from 'antd'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { Field, getFormValues } from 'redux-form'
import { api } from '../../../baseUrl/baseUrl'
import { getAllValuesForParticularInstance } from '../../../constant/Api'
import { useCoApplicantLabels, useEligibilityCheck, useLoginRegPage, useMainApplicantMapingValues } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import useWebLastAccessScreen from '../../../customeHooks/lastAccessScreen/useWebLastAccessScreen'
import { containerStatus } from '../../../store/actions/EligibilityCheck'
import { languageStringSet } from '../../coApplicant/putRequestForCoApplicant/putRequestForCoApplicant'
import Button from '../../Helper/Button/Button'
import { MobileNumber } from '../../Helper/form/antdRf/antdRF'
import { required, validateMobile } from '../../Helper/form/Validation/Validate'
import { sendLinkHandler } from '../../Helper/UserImageCapture/liveness'
import UserWebCam from '../../Helper/UserWebCam/userWebCam'

interface Props {
    fineName: string;
    labelOne?: string, labelTwo?: string;
    name: string; pageHeading?: any; currentCoAppCount?: any;coAppCnt?:any;
}

const WebCameAccess = ({ fineName, labelOne, labelTwo, name, pageHeading, currentCoAppCount = '' ,coAppCnt}: Props) => {

    const coApplicantValues: any = useSelector((state: any) => getFormValues("coApplicant")(state));

    const loginReg = useSelector((state: any) => state.loginReg);


    //language string
    let { whiteBgImage } = useMainApplicantMapingValues();
    let { coAppImage: { coApp, pvtltd, partnership } } = useCoApplicantLabels()

    const dispatch = useDispatch();
    //web last access screen
    let location = useLocation();
    let currenPath = location.pathname;
    useWebLastAccessScreen(currenPath, currentCoAppCount);
    let {   coAppMobile: { coApp: coAppMblStr, partner: partnerMblStr, pvtLdt: pvtMblStr } } = useLoginRegPage();

    const [sendLinkSection, setsendLinkSection] = useState(false);
    const [nextBtn, setnextBtn] = useState(false);
    const [sendLinkBtn, SetsendLinkBtn] = useState(true)

    let sendLinkMsgButn;
    const {sendLink:sendLinkStr} =useEligibilityCheck();

    if (!sendLinkSection && name !== 'applicantPhoto') sendLinkMsgButn = <Button name={sendLinkStr} appStart={() => setsendLinkSection(true)} color={false} />
    const sendLinkHandlerCall = async () => {
        
        let response = await sendLinkHandler(name, loginReg.instanceID, coApplicantValues.coApplicant[`${pageHeading}_mobileNum`]['value']);
        message.success(response)
        if (response === 'Scanner information sent to your Android phone.') setnextBtn(true)
    }
    let isMobileNumberAvail = coApplicantValues && coApplicantValues.coApplicant && coApplicantValues.coApplicant[`${pageHeading}_mobileNum`] && coApplicantValues.coApplicant[`${pageHeading}_mobileNum`]['value'] ? coApplicantValues.coApplicant[`${pageHeading}_mobileNum`]['value'] : '';
    useEffect(() => {
        if (isMobileNumberAvail.length === 10) SetsendLinkBtn(false);
        else SetsendLinkBtn(true)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isMobileNumberAvail])
    useEffect(() => {
        if (nextBtn && sendLinkSection) dispatch(containerStatus(true, 54, true))

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [nextBtn && sendLinkSection])

    useEffect(() => {
        let getExistVal = async () => {

            let existingValues = await api.get(getAllValuesForParticularInstance(loginReg.instanceID));
            if (existingValues.status === 200 || existingValues.status === 204) {
                // eslint-disable-next-line react-hooks/exhaustive-deps
                if (existingValues.data.hasOwnProperty(name)) dispatch(containerStatus(true, 54, true))
            }
        }
        if (name !== 'applicantPhoto') getExistVal();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
    let labels: any = {};
    let mobileNumLabel: any;

    if (name === 'applicantPhoto') {
        labels = { ...whiteBgImage };
    } else {

        let imageLabels = languageStringSet(pageHeading, coApp, partnership, pvtltd,coAppCnt);
        mobileNumLabel = languageStringSet(pageHeading, coAppMblStr, partnerMblStr, pvtMblStr,coAppCnt);
        labels = { ...imageLabels }

    }

    return (
        <div className="md-height sm-mobileView">

            {!sendLinkSection && <Field
                name={name}
                component={UserWebCam}
                labelOne={labels ? labels.labelOne : ''}
                labelTwo={labels ? labels.labelTwo : ""}
                // size={docListType === 'newFlow' ? "md-box" : ''}
                fineName={fineName}
                existingDocsValues={[]}
            />}
            <div className='livelinessButton'>{sendLinkMsgButn}</div>
            {sendLinkSection && <>
                <Field
                    name={`${pageHeading}_mobileNum`}
                    component={MobileNumber}
                    labelOne={mobileNumLabel ? mobileNumLabel.labelOne : ''}
                    labelTwo={mobileNumLabel ? mobileNumLabel.labelTwo : ''}
                    validate={[required, validateMobile]}
                />
                <div className='livelinessButton'>
 
                    <Button name={sendLinkStr} color={sendLinkBtn} appStart={sendLinkHandlerCall} />
                </div>
            </>}
        </div>
    )
}

export default WebCameAccess
