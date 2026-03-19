import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useHistory, useLocation } from 'react-router-dom'
import { addMobileCssStyles } from '../../../chatBot'
import { useEligibilityCheck } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import useWebLastAccessScreen from '../../../customeHooks/lastAccessScreen/useWebLastAccessScreen'
import { isMobileDevice } from '../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection'
import BackButton from '../../Helper/BackButton/BackButton'
import Button from '../../Helper/Button/Button'
import Header from '../../Helper/header/Header'
import SliderStatus from '../../Helper/statusBar/Slider'
import { /* dateMonthYearFormate */ nthFormate } from '../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant'
import { backTrackHandler, DeclarationNextBtn, formSixtyUpdate } from '../Nominee/DeclarationForm'
import './formsixty.css'

interface Props {
    name: string,
    address: any,
    loanAmount: any,

}
interface uiData{
    
        AddrProof_Locality: string,
        AddrProof_Number: any,
        AddrProof_Type: string,
        TotalLoanAmount: any,
        coApplicantAddress: string,
        coApplicantName: string,
        currentDate: any
    
}
const FormSixty = (props: Props) => {
    const mobileDevice = isMobileDevice();
    addMobileCssStyles(mobileDevice)
    const processVarList = useSelector((state: any) => state.loan);
    const { nextBtn } = useEligibilityCheck();
    // const [dynamicValues, setdynamicValues] = useState<any>({ name: '', address: '', loanAmount: '' })
    // const [addressProofNumber, setaddressProofNumber] = useState<any>({ label: '', number: '' });
    // const [localityVal, setlocality] = useState('');
    // const [currentDate, setcurrentDate] = useState('')
    const loginReg = useSelector((state: any) => state.loginReg);
    const allVarList = processVarList.existingValues;
    const dispatch = useDispatch();
    const {pathname}= useLocation()

    const { currentDecForm } = processVarList;
    const nextPathKey = Object.keys(currentDecForm);
    const value = nextPathKey[0]

    //5th day aug 2021

    const [uiData, setuiData] = useState<uiData>({
        AddrProof_Locality: '',
        AddrProof_Number: '',
        AddrProof_Type: '',
        TotalLoanAmount: '',
        coApplicantAddress: '',
        coApplicantName: '',
        currentDate: ''
    })

    useEffect(() => {
        // setcurrentDate(dateMonthYearFormate(new Date()).replaceAll('/', '-'))
        const getUiData = async () => { const uiFullData:any = await formSixtyUpdate(allVarList, loginReg,  value); setuiData(uiFullData) }
        getUiData()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);


    const history = useHistory()
    async function nextPageHanlder() {  DeclarationNextBtn(processVarList, dispatch, history) }
    const backBtnTrackHandler = () => backTrackHandler(processVarList, history, dispatch)
    useWebLastAccessScreen(pathname)
    // KINARA CAPITAL PRIVATE LIMITED
    return (<>
        <Header title={'Form 60'} phoneICon={true} />
        <div className="document_container isSliderTopTrue">
            <div className="status_slider_top" >
                <SliderStatus step={5} value={85} />
            </div>
            <div className={`formParent ${mobileDevice ? 'mobileViewFomrSixty' : ''}`}>
                <div className='formSixtyContainer'>
                    <h2 className='formTitle'>By signing Form 60,you acknowledge that Co-Applicant does not have a Pan card </h2>
                    <h4 className='formheader'>FORM No. 60</h4>
                    <p className='declaration'>
                        Form of declaration to be filled by a person who does not have a Permanent Account
                        Number (PAN) and enters into any transaction specified in rule 114B
                    </p>
                    <div className='countersContainer'>


                        <div className="counters">
                            Full name and address of the declarant:
                            <div className="nameAddr">
                                <p className='formnameAddr'>{uiData&&uiData.coApplicantName}</p>
                                <p className='formnameAddr'>{uiData&&uiData.coApplicantAddress}</p>
                            </div>
                        </div>
                        <div className="counters">Particulars of the transaction :<span className='redTxt'> Loan from KINARA CAPITAL PRIVATE LIMITED</span></div>
                        <div className="counters ">Amount of the transaction: <span className='redTxt'>{uiData&&uiData.TotalLoanAmount}</span> </div>
                        <div className="counters">Are you assessed to tax? :<span className='redTxt'> No</span></div>
                        <div className="counters">If yes,
                            <p className='intendText'>a .  Details of Ward/Circle/Range where the last return of income was filed: <span className='redTxt'> Na</span></p>
                            <p className='intendText'>b .Permanent Account Number/General Index Register Number : <span className='redTxt'> Na</span></p>
                            <p className='intendText'>c .  Reason for not having permanent account number/General Index Register Number:
                                <p className='redTxt '>I do not have taxable income (specify any other reason if not this reason)</p>
                                <div className="line"></div>
                            </p>
                        </div>
                        <div className="counters">Details of the document being produced in support of address in column **.</div>
                    </div>
                    <p className='declaration'>Verification: </p>
                    <p style={{ fontSize: '15px', lineHeight: '2em' }}>I <span style={{ fontWeight: 'bold' }}>{uiData&&uiData.coApplicantName}</span>, do hereby declare that what is stated above is true to the best of my knowledge and belief.</p>
                    <p>Verified today, the <span style={{ fontWeight: 'bold' }}>{nthFormate()}</span></p>
                    <div className="dateplace">
                        <div className="leftAlign"><span className='lightText'>Date:</span>{uiData&&uiData.currentDate}</div>
                        <div className="rightAlign formname">{uiData&&uiData.coApplicantName}</div>
                        <div className="leftAlign"><span className='lightText'>Place :</span> {uiData&&uiData.AddrProof_Locality}</div>
                        <div className="rightAlign"><span className='lightText'>{'DECLARANT'}</span></div>
                    </div>
                    <div className="footer"><span className='lightText'>** Mention type of document provided for address proof :</span>
                        <div className="addType">{uiData&&uiData.AddrProof_Type}:<span className='redTxt'>{uiData&&uiData.AddrProof_Number}</span></div>
                    </div>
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
                    color={false}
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

export default FormSixty
