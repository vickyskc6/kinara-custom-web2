import React, { useEffect, useState } from 'react';
import { useHistory } from 'react-router';
// import { addMobileCssStyles } from '../../../chatBot';
// import { useEligibilityCheck } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage';
// import { /* isMobileDevice, */ formSubmitTastCompletionReq, sectionpopulatore } from '../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection';
// import BackButton from '../../Helper/BackButton/BackButton';
// import Button from '../../Helper/Button/Button';
// import Header from '../../Helper/header/Header';
// import SliderStatus from '../../Helper/statusBar/Slider';
// import { LoanText } from '../../../assets/languageStrings/LoanApproval/loanApproval'
import './formsixty.css'
// import { serviceApi } from '../../../baseUrl/baseUrl';
// import { addressDocTemplate } from '../../../constant/Api';
import { useDispatch, useSelector } from 'react-redux';
import { Checkbox, } from 'antd';
import {  dateMonthYearFormate,  } from '../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant';
// import { DocsProof_Mapping } from '../../../mapingValue/mapingValue';
// import { coAppCountForAddrDec } from '../../../store/actions/loanApprovalActionCreator';
// import { mainApplicantProcessVarList } from '../../../store/actions/mainApplicantActionCreator';
import { useCustomeButtonControls } from '../../../customeHooks/buttonControls/buttonControls';
// import { getFormValues } from 'redux-form';
import useWebLastAccessScreen from '../../../customeHooks/lastAccessScreen/useWebLastAccessScreen';
import BackButton from '../../Helper/BackButton/BackButton';
import SliderStatus from '../../Helper/statusBar/Slider';
import Button from '../../Helper/Button/Button';
import Header from '../../Helper/header/Header';
import { useEligibilityCheck } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage';
import { backTrackHandler, DeclarationNextBtn, ovdDeclarionPayload } from '../Nominee/DeclarationForm';
interface Props {
    parentprops: any;
    currentCoAppCount?: any;
}


const OvdAddressProofDeclation = ({ parentprops, currentCoAppCount = '' }: Props) => {


    const history = useHistory();
    const dispatch = useDispatch();
    const path = history.location.pathname;
    useWebLastAccessScreen(path, currentCoAppCount ? currentCoAppCount : '');

  

    // const loginReg = useSelector((state: any) => state.loginReg);
    const processVarList = useSelector((state: any) => state.loan);
    const allVarList = processVarList.existingValues;

    const [checkBox, setcheckBox] = useState(false);

    const [hubSpoke, sethubSpoke] = useState({ appCoApp: 'Applicant' })

    const [formData, setformData] = useState({
        aadharNum: '',
        appId: "",
        cityVal: "",
        dlNum: '',
        name: "",
        passNum: '',
        spokeHubInfo: { hub: '', spoke: '' },
        voterNum: '',
    })

    useEffect(() => {

        const appCoApp = path.includes('mainAppOvdDeclaration') ? 'Applicant' : 'co-applicant'
        sethubSpoke({ appCoApp });


        const { currentDecForm } = processVarList;
        const nextPathKey = Object.keys(currentDecForm);
        const value = nextPathKey[0]
        const getPayload: any = async () => {
            const uiData: any = await ovdDeclarionPayload(allVarList, value, true);
            setformData({ ...uiData })
        }

        getPayload()

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])


    const checkBoxHandler = () => {
        setcheckBox(true);
        if (path.includes('/mainAppOvdDeclaration')) {
        }
    }
    useCustomeButtonControls(true, 50, checkBox);

    const [header, setheader] = useState('Applicant OVD Declaration')

    useEffect(() => {

        if (path.includes("/coApplicantOvdDeclaration")) {
            // setcheckBox(allVarList[`${currentCoAppCount}_otherIdAcknowledged`].value)
            setheader('CoApplicant OVD Declaration')
        }


        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [path])

    const nextPageHanlder = async () => { DeclarationNextBtn(processVarList, dispatch, history) }
    const { nextBtn } = useEligibilityCheck();
    function backBtnTrackHandler() { backTrackHandler(processVarList, history, dispatch) }
    return (
        <>
            <Header title={header} phoneICon={true} />
            <div className="document_container isSliderTopTrue">
                <div className="status_slider_top" >
                    <SliderStatus step={5} value={85} />
                </div>
                <div className={`formParent ${"mobileDevice" ? 'mobileViewFomrSixty' : ''}`}>
                    <div className='formSixtyContainer addrContainer'>

                        <Checkbox checked={checkBox} disabled={checkBox} onChange={checkBoxHandler} className={'typeAddrcheckBox ovdCheck'}>
                            I hereby confirm updated Officially Valid Document (OVD) with current address will be submitted within 90 days </Checkbox>
                        <h3 className='addrHeading'>{"Declaration for Updated OVD Submission"}</h3>
                        <section className='addrSection'>
                            <div className='toContainer'>
                                <p>To,</p>
                                <p>The Manager,</p>
                                <p>KINARA CAPITAL PRIVATE LIMITED.</p>
                                <p> Hub <b>{formData.spokeHubInfo.hub}</b></p>
                                <p>Spoke <b>{formData.spokeHubInfo.spoke}</b></p>
                            </div>
                            <div>
                                <p>Dear Sir/Madam,</p>
                                <p>I Mr/Ms <b>{formData.name}</b>,have applied for loan as  <b>{hubSpoke.appCoApp}</b> {' '}
                                    Guarantor with application id no. <b>{formData.appId}</b> would like to confirm that I do not
                                    have current residence address in the valid OVD (Officially Valid Document) submitted OVD type &#38;
                                    OVD number (Select appropriate document from the list below) - </p>
                            </div>
                            {/* <div>I have provided the following supporting documents : </div> */}
                            <div>
                                <div className='idProofNum'>
                                    <p>Aadhaar Card</p>     <p> <b>Number :{formData.aadharNum ? formData.aadharNum : ' ______________________'}</b></p> </div>
                                <div className='idProofNum'>
                                    <p>Voter ID</p>         <p> <b>Number :{formData.voterNum ? formData.voterNum : ' ______________________'}</b></p>  </div>
                                <div className='idProofNum'>
                                    <p>Driving License</p>  <p> <b>Number : {formData.dlNum ? formData.dlNum : '______________________'}</b></p>  </div>
                                <div className='idProofNum'>
                                    <p>Passport       </p>  <p> <b>Number : {formData.passNum ? formData.passNum : '______________________'}</b></p> </div>
                            </div>

                            <div style={{ marginBottom: '10px' }}>I hereby confirm that I will provide a valid proof of address within 90 days from the date of application. </div>
                            <div style={{ marginBottom: '15px' }}><b>I/We agree and undertake to keep </b>KINARA CAPITAL PRIVATE LIMITED.<b> fully
                                indemnified against claims and damages, which may arise due </b>to KINARA CAPITAL PRIVATE LIMITED. <b>relying and acting on this declaration</b>
                            </div>
                            <div className='ovdDecFooter'>
                                <div>
                                    <p>Name: <b>{formData.name}</b></p>
                                    <p>Signature: _________________________</p>
                                </div>
                                <div>
                                    <p>Place: <b>{formData.cityVal}</b></p>
                                    <p>Date: <b>{dateMonthYearFormate(new Date())}</b></p>

                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
            <div className={`button_control_wraper `}>
                <div className={`back_button_wraper `}>
                    {" "}
                    <BackButton back={backBtnTrackHandler} />
                </div>
                <div className={`status_slider status_slider_bottom_responsive `} >

                    <SliderStatus step={5} value={85} />

                </div>
                <div className={`nextArrowBtn `} tabIndex={1}>
                    <Button
                        name={nextBtn}
                        color={!checkBox}
                        forawardArr={true}
                        appStart={nextPageHanlder}
                        loadingNextBtn={false}
                    />
                </div>

                <div></div>
            </div>

        </>
    )
}

export default OvdAddressProofDeclation;