import React, { useEffect, useState } from 'react'
import { useHistory } from 'react-router';
import { addMobileCssStyles } from '../../../chatBot';
import { useEligibilityCheck } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage';
import { isMobileDevice } from '../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection';
import BackButton from '../../Helper/BackButton/BackButton';
import Button from '../../Helper/Button/Button';
import Header from '../../Helper/header/Header';
import SliderStatus from '../../Helper/statusBar/Slider';
import { LoanText } from '../../../assets/languageStrings/LoanApproval/loanApproval'
import './formsixty.css'
// import { serviceApi } from '../../../baseUrl/baseUrl';
// import { addressDocTemplate } from '../../../constant/Api';
import { useDispatch, useSelector } from 'react-redux';
import { dateMonthYearFormate } from '../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant';

import { backTrackHandler, DeclarationNextBtn, generateDynamicPayload } from '../Nominee/DeclarationForm';
interface Props {

}


const AddressProofDeclation = (props: Props) => {


    const history = useHistory();
    const { nextBtn } = useEligibilityCheck();
    const loanApprovalState = useSelector((state: any) => state.loan);
    const dispatch = useDispatch();
    const processVarList = useSelector((state: any) => state.loan);

    // const [coAppCnt, setcoAppCnt] = useState(0)

    // useEffect(() => {
    //     if(loanApprovalState.existingValues&&loanApprovalState.existingValues.hasOwnProperty('coApp1')){

    //     }
    // }, []);


    const mobileDevice = isMobileDevice();
    addMobileCssStyles(mobileDevice);
    const [data, setdata] = useState<any>('')
    const allVarList = loanApprovalState.existingValues;
    const {  currentDecForm } = processVarList;
    const nextPathKey:any = Object.keys(currentDecForm);
    async function nextPageHandler() {

        // const addressDocResp = await serviceApi.post(addressDocTemplate, data);
        // if (addressDocResp.data.status) {
            
            DeclarationNextBtn(processVarList,dispatch,history)
        // }
    }
    useEffect(() => {
        const data = generateDynamicPayload(allVarList, nextPathKey[0])
        setdata(data);

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])


    // function generateDynamicPayload(variable: any, count = 1) {
        // const isFamily = variable.hasOwnProperty('CoApp_Family_businessOwnerName') ? true : false;
        // const {
        //     agentBranchInfo, Applicant_Resi_AddrHNo: HNo, Applicant_Resi_AddrLine_1: line1,
        //     Applicant_Resi_AddrLine_2: line2, Applicant_Resi_AddrLandMark: landMark,
        //     Applicant_Resi_AddrCity: city, Applicant_Resi_AddrStreet: street, Applicant_Resi_AddrPincode: pincode,
        //     Applicant_Resi_AddrState: state, Applicant_Resi_AddrLocality: locality, Applicant_Resi_AddrDistrict: district,
        //     businessOwnerName, panCardNumber, Applicant_aadhaarAvailable, application_Id
        // } = variable
        // const { hubInfo, spokeInfo } = JSON.parse(agentBranchInfo.value);

        // const coAppDynamicName = isFamily ? variable.CoApp_Family_businessOwnerName.value : variable[`CoApp${count}_businessOwnerName`].value;
        // const addressProofDocPayload: any = {
        //     hubInfo: hubInfo.hubName,
        //     spokeInfo: spokeInfo.spokeName,
        //     application_id: application_Id.value,
        //     "Applicant_address": ` ${HNo.value} ${line1.value} ${line2.value} ${street.value} ${landMark.value} ${locality.value} ${city.value} ${district.value} ${state.value} ${pincode.value}`,
        //     "Applicant_name": businessOwnerName.value,
        //     "Applicant_idProof": { "Id_name": "Pan Card", "Id_No": panCardNumber.value },
        //     "coApplicant_place": city.value,
        //     "Acknowledge_date": dateMonthYearFormate(new Date()),//dd/mm/yyyy
        //     "Applicant_addrProof": { "Addr_name": "", "Addr_No": "" },
        //     "custType": isFamily ? "CoApp_Family" : `CoApp${count}`,
        //     "CoApplicant_name": coAppDynamicName,
        //     "coApplicant_relation": 'mail' || variable[`CoApp${isFamily ? '_Family' : count}_applicantRelation`].value,
        //     "coApplicant_relationProof": 'voter id' || variable[`CoApp${isFamily ? '_Family' : count}_applicantRelationProof`].value,
        // }
        // if (Applicant_aadhaarAvailable.value === 'YES') {

        //     if (variable.Applicant_aadhaarAddrMatch.value === 'NO') {
        //         getIdProofValue();
        //     } else addressProofDocPayload['Applicant_addrProof'] = { "Addr_name": "Aadhaar Card", Addr_No: variable.aadharNumber.value }
        // } else getIdProofValue();

        // function getIdProofValue() {
        //     const obj: any = DocsProof_Mapping.find((value: any) => value.value === variable.Applicant_AddrDocsProof.value);


        //     addressProofDocPayload['Applicant_addrProof'] = { "Addr_name": obj.value, Addr_No: variable[obj.number.replace('_', '')].value }
        // }
        // return addressProofDocPayload;
    // }

    const languages = LoanText.English;
    const goBackHandler = ()=>  backTrackHandler(processVarList,history,dispatch)
    return (
        <>
            <Header title={languages.addressProofDecTitle} phoneICon={true} />
            <div className="document_container isSliderTopTrue">
                <div className="status_slider_top" >
                    <SliderStatus step={5} value={85} />
                </div>
                <div className={`formParent ${mobileDevice ? 'mobileViewFomrSixty' : ''}`}>
                    <div className='formSixtyContainer addrContainer'>
                        <h3 className='addrHeading'>{languages.addrDeclarationHeading}</h3>
                        <section className='addrSection'>
                            <div className='toContainer'>
                                <p>To,</p>
                                <p>The Manager,</p>
                                <p>KINARA CAPITAL PRIVATE LIMITED.</p>
                                <p> Hub {data && data.hubInfo}</p>
                                <p>State {data && allVarList.Applicant_Resi_AddrState.value}</p>
                            </div>
                            <div>
                                <p>Dear Sir/Madam,</p>
                                <p>I confirm that Mr/Ms{data && data.CoApplicant_name},who is co-applicant of loan application
                                    id no.{data && data.application_id} and has applied for a loan with Kinara Capital is my
                                    {data && data.coApplicant_relation}(in relation). He / She is residing with me at the given address
                                    <strong>{data && data.Applicant_address}.</strong>
                                    Mr/Ms {data && data.CoApplicant_name} does not hold a valid address proof in his /her
                                    independent name. Since Mr/Ms {data && data.CoApplicant_name} is residing with me under the
                                    same roof, I Mr/Ms {data && data.Applicant_name} declare & confirm to consider my address
                                    proof for purpose of documentation and verification. </p>
                            </div>
                            <div>I have provided the following supporting documents : </div>
                            <div>1. Identity proof in my name : {data && data.Applicant_idProof.Id_name}(type of document with no.)
                            </div>
                            <div>
                                2. Address proof in my name : {data && data.Applicant_addrProof.Addr_name}(type of document with no.)

                            </div>
                            <div>
                                3. Proof of relationship with co-applicant {data && data.coApplicant_relationProof}(type of document with no.)

                            </div>
                            <div className='inlinePara'>
                                <p>Applicant Name: {data && data.Applicant_name}</p>
                                <p>Co applicant Name: {data && data.CoApplicant_name}</p>
                                <p>Signature: _________________________</p>
                                <p>Signature: _________________________</p>
                            </div>
                            <div>Place: {data && allVarList.Applicant_Resi_AddrCity.value}</div>
                            <div>Date:{dateMonthYearFormate(new Date())}</div>
                        </section>
                    </div>
                </div>
            </div>
            <div className={`button_control_wraper `}>
                <div className={`back_button_wraper `}>
                    {" "}
                    <BackButton back={goBackHandler} />
                </div>
                <div className={`status_slider status_slider_bottom_responsive `} >

                    <SliderStatus step={5} value={85} />

                </div>
                <div className={`nextArrowBtn `} tabIndex={1}>
                    <Button
                        name={nextBtn}
                        color={false}
                        forawardArr={true}
                        appStart={nextPageHandler}
                        loadingNextBtn={false}
                    />
                </div>

                <div></div>
            </div>
        </>
    )
}

export default AddressProofDeclation;