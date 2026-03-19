import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { Field, getFormValues } from 'redux-form'
import { useCustomeButtonControls } from '../../../customeHooks/buttonControls/buttonControls'
import useWebLastAccessScreen from '../../../customeHooks/lastAccessScreen/useWebLastAccessScreen'
import Button from '../Button/Button'
import { MobileNumber } from '../form/antdRf/antdRF'
import { required, validateMobile } from '../form/Validation/Validate'
import Uploader from '../Uploader/Uploader';
import './UserImage.css'
import { sendLinkHandler } from './liveness'
import { message } from 'antd'
import { getAllValuesForParticularInstance } from '../../../constant/Api'
import { api } from '../../../baseUrl/baseUrl'
import { useCoApplicantLabels, useEligibilityCheck, useLoginRegPage, useMainApplicantMapingValues } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import { languageStringSet } from '../../coApplicant/putRequestForCoApplicant/putRequestForCoApplicant'

interface Props {
    variableName: string,
    pageHeading?: any;coAppCnt?:any;
    currentCoAppCount?:any;
}

const UserImageCapture = ({ variableName, pageHeading = '' ,coAppCnt,currentCoAppCount}: Props) => {

    const mainApplicantValues: any = useSelector((state: any) => getFormValues("mainApplicant")(state));

    const coApplicantValues: any = useSelector((state: any) => getFormValues("coApplicant")(state));

    const loginReg = useSelector((state: any) => state.loginReg)

    const [sendLinkSection, setsendLinkSection] = useState(false);
    const [sendLinkBtn, SetsendLinkBtn] = useState(true);
    const [nextBtn, setnextBtn] = useState(false)

    let location = useLocation();
    let currenPath = location.pathname;
    useWebLastAccessScreen(currenPath,currentCoAppCount);

    //language strings
    let { whiteBgImage } = useMainApplicantMapingValues();
    let { coAppImage: { coApp, pvtltd, partnership } } = useCoApplicantLabels();
    let {   coAppMobile: { coApp: coAppMblStr, partner: partnerMblStr, pvtLdt: pvtMblStr } } = useLoginRegPage();
    const {mobileNumberLabel}=useLoginRegPage()
    const mobileNumLabel = pageHeading?languageStringSet(pageHeading, coAppMblStr, partnerMblStr, pvtMblStr,coAppCnt):mobileNumberLabel;



    //send link to liveliness

    useEffect(() => {
        if (coApplicantValues && coApplicantValues.coApplicant && coApplicantValues.coApplicant && coApplicantValues.coApplicant[`${pageHeading}_mobileNum`] && coApplicantValues.coApplicant[`${pageHeading}_mobileNum`]['value'].length === 10) SetsendLinkBtn(false);
        else SetsendLinkBtn(true)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [coApplicantValues && coApplicantValues.coApplicant && coApplicantValues.coApplicant[`${pageHeading}_mobileNum`] && coApplicantValues.coApplicant[`${pageHeading}_mobileNum`]['value']])
    const sendLinkHandlerCall = async () => {
        let response = await sendLinkHandler(variableName, loginReg.instanceID, coApplicantValues.coApplicant[`${pageHeading}_mobileNum`]['value']);
        message.info(response)
        if (response === 'Scanner information sent to your Android phone.') setnextBtn(true)
    }

    let isValidsPage = false;
    let languageStrins: any = {}
    let statusRange;
    if (variableName === 'applicantPhoto') {
        isValidsPage = mainApplicantValues && mainApplicantValues.mainApplicant && mainApplicantValues.mainApplicant[variableName] && mainApplicantValues.mainApplicant[variableName]['value'] ? true : false
        statusRange = 29;
        languageStrins = { ...whiteBgImage }
    } else {
        isValidsPage = coApplicantValues && coApplicantValues.coApplicant && coApplicantValues.coApplicant[variableName] && coApplicantValues.coApplicant[variableName]['value'] ? true : false;
        statusRange = 54;
        languageStrins= languageStringSet(pageHeading,coApp,partnership,pvtltd,coAppCnt)

    }
    if (sendLinkSection && nextBtn) isValidsPage = true;
    useEffect(() => {
        let getExistVal = async () => {

            let existingValues = await api.get(getAllValuesForParticularInstance(loginReg.instanceID));
            if (existingValues.status === 200 || existingValues.status === 204) {
                // eslint-disable-next-line react-hooks/exhaustive-deps
                if (existingValues.data.hasOwnProperty(variableName)) isValidsPage = true
            }
        }
        if (variableName !== 'applicantPhoto') getExistVal();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
    useCustomeButtonControls(true, statusRange, isValidsPage);
    const {sendLink} =useEligibilityCheck()
    let sendLinkButn;
    if (!sendLinkSection && variableName !== 'applicantPhoto') sendLinkButn = <Button name={sendLink} appStart={() => setsendLinkSection(true)} color={false} />
    return (
        <div className="md-height sm-mobileView">
            {!sendLinkSection && <Field
                name={variableName}
                type={"CaptureImage"}
                component={Uploader}
                labelOne={languageStrins ? languageStrins.labelOne : ''}
                labelTwo={languageStrins ? languageStrins.labelTwo : ''}
                validate={[required]}
                existingDocsValues={[]}
                captureType={"environment"}
            />}
            <div className='livelinessButton'>

                {sendLinkButn}
            </div>
            {sendLinkSection && <>
                <Field
                    name={`${pageHeading}_mobileNum`}
                    component={MobileNumber}
                    labelOne={mobileNumLabel ? mobileNumLabel.labelOne : ''}
                    labelTwo={mobileNumLabel ? mobileNumLabel.labelTwo : ''}
                    validate={[required, validateMobile]}
                />
                <div className='livelinessButton'>
                    <Button name={sendLink} color={sendLinkBtn} appStart={sendLinkHandlerCall} />
                </div>
            </>}
        </div>

    )
}

export default UserImageCapture
