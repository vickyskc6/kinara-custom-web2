import { message } from 'antd'
import React, { useEffect, useState } from 'react'
import { useSelector, connect, useDispatch } from 'react-redux'
import { Redirect, Route, Switch, useHistory, useLocation, useRouteMatch } from 'react-router-dom'
import { FormSection, getFormSyncErrors, getFormValues, reduxForm } from 'redux-form'
import { api, serviceApi } from '../../baseUrl/baseUrl'
import { getAllValuesForParticularInstance, pushDataDW } from '../../constant/Api'
import { useEligibilityCheck, useExistingCustomer } from '../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import ModalWindow from '../../Modal/Moda'
import { eligibilityProcessVarUpdate, propertyDetails } from '../../store/actions/EligibilityCheck'
import { imageUpdateFormateHandler } from '../BusinessDetails/businessDetailsServices/BusinessDetailsServices'
import { allProcessVarUpdateHandler, formSubmitTastCompletionReq } from '../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection'
import BackButton from '../Helper/BackButton/BackButton'
import Button from '../Helper/Button/Button'
import Header from '../Helper/header/Header'
import Spinner from '../Helper/spinner/Spinner'
import { countryCode } from '../Helper/stateCodeConverter/stateCodeConverter'
import SliderStatus from '../Helper/statusBar/Slider'
import PropertyAddress from './PropertyAddress'
import PropertyDocument from './PropertyDocument'
import { getLocalityHandler } from '../../customeHooks/getLocalityBasedOnPinCode/getLocalityBasedOnPinCard'

type Props = {}

const PropertyDocumentIndex = (props: Props) => {
    const formValues: any = useSelector((state) => getFormValues('propertyDocuments')(state));
    const formError: any = useSelector((state) => getFormSyncErrors('propertyDocuments')(state));
    const [modalOpen, setmodalOpen] = useState<any>(false)
    const { nextBtn: nextBtnStr } = useEligibilityCheck();
    const eligibilityState = useSelector((state: any) => state.eligibilityContainer);
    const loginRegVal = useSelector((state: any) => state.loginReg);
    const { instanceID, discondinueCustomerData } = loginRegVal;
    const { /* backBtn, */ statusRng, nextBtn, propertydocumentProcVar, processVariableUpdateList } = eligibilityState;
    const location = useLocation();
    const history = useHistory();
    let { path, /* url */ } = useRouteMatch();
    const dispatch = useDispatch();
    const [optionalField, setOptionalField] = useState(['']);
    const [currentTenantCnt, setCurrentTenantCnt] = useState(1)
    const getFormValue = formValues ? formValues.propertyDocuments : '';
    const wholeData = { ...processVariableUpdateList, ...propertydocumentProcVar }
    let getNocSection = wholeData?.property_collateralCategory?.value === 'CC001' && ['fully tenanted', 'partially self occupied'].includes(wholeData?.property_occupancyType?.value) ? true : false;
    const totaltenantNo = Number(wholeData?.property_noOfTenants?.value || '0');

    // property_DocsInfoValidated

    const navigateNextComponent = async () => {

        switch (location.pathname) {
            case '/propertyDocument':
                variableUpdateToRedux('saleDeed')
                history.push(`${path}/revenue_PropertyDocument`)
                break;
            case `${path}/revenue_PropertyDocument`:
                variableUpdateToRedux('khata')
                history.push(`${path}/encumbrance_PropertyDocument`);
                break;
            case `${path}/encumbrance_PropertyDocument`:
                variableUpdateToRedux('encumbrance')

                history.push(`${path}/taxPaid_PropertyDocument`)
                break
            case `${path}/taxPaid_PropertyDocument`:
                variableUpdateToRedux('taxPaidReceipt');
                history.push(`${path}/${totaltenantNo && getNocSection ? "nocForm" : 'propertyDocument_address'}`)
                break;
            case `${path}/nocForm`:


                const documentimage = getFormValue[`property_tenant${currentTenantCnt}Noc_Img`];
                const documentNo = getFormValue[`property_tenant${currentTenantCnt}NocDoc_No`]?.value;
                const documentName = getFormValue[`property_tenant${currentTenantCnt}Name`];

                const imageValue1 = documentimage && imageUpdateFormateHandler(documentimage);
                let payloadOfDoc = {
                    [`property_tenant${currentTenantCnt}Noc_Img`]: { type: 'string', value: imageValue1, valueInfo: {} },
                    [`property_tenant${currentTenantCnt}NocDoc_No`]: { type: 'string', value: documentNo, valueInfo: {} },
                    [`property_tenant${currentTenantCnt}Name`]: documentName
                }
                dispatch(propertyDetails(payloadOfDoc))
                // variableUpdateToRedux(`tenant${totaltenantNo}NocDoc`, `property_tenant${totaltenantNo}Name`);
                history.push(`${path}/rentalAgreement`)
                break;
            case `${path}/rentalAgreement`:
                variableUpdateToRedux(`tenant${currentTenantCnt}RentalAgreement`);
                if (currentTenantCnt !== totaltenantNo) {
                    setCurrentTenantCnt((prev) => {
                        return prev + 1
                    });
                    history.push(`${path}/nocForm`)
                } else history.push(`${path}/propertyDocument_address`)

                break;
            case `${path}/propertyDocument_address`:
                const addressVal: any = {}
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                for (let [key, values] of Object.entries(getFormValue)) {
                    if (key.includes('_Addr')) addressVal[key] = { ...getFormValue[key] };
                }
                dispatch(propertyDetails(addressVal));
                const { eligibile_BusinessName: businessName } = processVariableUpdateList || discondinueCustomerData;
                const submitFormVarUpdate = await allProcessVarUpdateHandler(instanceID, { ...propertydocumentProcVar, ...addressVal, property_DocsInfoValidated: { value: true, type: 'Boolean', valueInfo: {} } }, false);
                if (!submitFormVarUpdate || submitFormVarUpdate !== true) { message.info('Sorry... Due to some technical issues we could not update the data. Please try again later'); return; }
                if (submitFormVarUpdate) {

                    const submitFormResp = await formSubmitTastCompletionReq(loginRegVal.data.id, '', businessName.value, "eligibile_BusinessName");
                    const getExitData = await api.get(getAllValuesForParticularInstance(instanceID));
                    serviceApi.post(pushDataDW, { ...getExitData.data });
                    if (submitFormResp) history.replace('/endingPage')
                    else { message.error('Sorry... Due to some technical issues we could not complete the form. Please try again after sometime.'); return; }
                }
                break;
            default:
                history.push(`${path}`);
                break;
        }
    }

    function variableUpdateToRedux(docType: String, secondVar?: string) {
        const documentimage = getFormValue[`property_${docType}_Img`];
        const documentNo = getFormValue[`property_${docType}_No`]?.value;
        const imageValue1 = documentimage && imageUpdateFormateHandler(documentimage);
        return imageValue1 && documentNo && dispatch(propertyDetails({
            [`property_${docType}_Img`]: { type: 'string', value: imageValue1, valueInfo: {} },
            [`property_${docType}_No`]: { type: 'string', value: documentNo, valueInfo: {} }
        }))
    }

    const goBackHandler = () => {

        if (currentTenantCnt !== 1 && !location.pathname.endsWith('/propertyDocument_address') && location.pathname.endsWith('/nocForm')) setCurrentTenantCnt((prev) => prev - 1);
        history.goBack();
    }
    const pincode = wholeData?.property_pincode?.value;

    useEffect(() => {

        if (location.pathname === `${path}/revenue_PropertyDocument`) {
            setmodalOpen(true);
            if (pincode) getLocalityHandler(pincode).then((response: any) => {
                if (response !== false) {
                    let { state } = response && response.length ? response[0] : null;
                    // console.log(state,district)
                    const optionalState = ["telangana", "andhra pradesh"];
                    if (optionalState.includes(state.toLowerCase())) setOptionalField(['property_khata_Img', 'property_khata_No'])
                }
                setmodalOpen(false);
            }).catch(err => {
                setmodalOpen(false);

            })
        }

        const updatedVar = {
            "Rejected": {
                "value": "false",
                "type": "string"
            },
            "currentStage": {
                "type": "String",
                "value": "Property Documents Info.",
                "valueInfo": {},
                "metadata": null
            }
        }
        dispatch(eligibilityProcessVarUpdate('currentStage', "Property Documents Info."))
        allProcessVarUpdateHandler(instanceID, { ...propertydocumentProcVar, ...updatedVar }, false);
        window.addEventListener("popstate", () => { });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.pathname, instanceID])

    const propertyDocPath = [`${path}`, `${path}/revenue_PropertyDocument`, `${path}/encumbrance_PropertyDocument`, `${path}/taxPaid_PropertyDocument`, `${path}/nocForm`, `${path}/rentalAgreement`];


    const callBackHandler = (value: any) => {
        const { district, state } = value;
        dispatch(propertyDetails({
            [`property_document_AddrDistrict`]: { value: district, type: "String", valueInfo: {} },
            [`property_document_AddrState`]: { value: countryCode(state), type: "String", valueInfo: {} },
            [`property_document_AddrCity`]: { value: district, type: "String", valueInfo: {} }
        }));
    }
    const { lapFlow: { propertyDocumentTitle, propertyDocument: { typePropertyAddress } } } = useExistingCustomer();
    return (
        <>
            <Header title={propertyDocumentTitle} phoneICon={true} />
            <div>
                <div className={`document_container isSliderTopTrue`}>
                    <div className="status_slider_top">
                        <SliderStatus step={5} value={statusRng} />
                    </div>
                    <form>
                        <FormSection name="propertyDocuments">
                            <Switch>
                                {/* <Route  path={`${path}` || `${path}/`} exact render={() => <PropertyDocument formvalue={getFormValue} formError={formError} />} />
                                <Route  path={`${path}/revenue_PropertyDocument`} exact render={() => <PropertyDocument formvalue={getFormValue} formError={formError} />} />
                                <Route  path={`${path}/encumbrance_PropertyDocument`} exact render={() => <PropertyDocument formvalue={getFormValue} formError={formError} />} />
                                <Route  path={`${path}/taxPaid_PropertyDocument`} exact render={() => <PropertyDocument formvalue={getFormValue} formError={formError} />} /> */}
                                <Route path={propertyDocPath} exact render={() => <PropertyDocument tenantNo={currentTenantCnt} optionalField={optionalField} formvalue={getFormValue} formError={formError} />} />
                                <Route path={`${path}/propertyDocument_address`} exact render={() => <PropertyAddress custType='property' docType='document' labelOne={typePropertyAddress.labelOne} labelTwo={typePropertyAddress.labelTwo} formError={formError} formValues={getFormValue} formName={'propertyDocuments'} callBack={callBackHandler} defVal={optionalField?{pincode:{value:pincode,type:'string'}}:''}/>} />
                                <Redirect to={`${path}/`} />
                            </Switch>
                        </FormSection>
                    </form>
                </div>
                <div className={`button_control_wraper `}>
                    <div className={`back_button_wraper `}>
                        {" "}
                        <BackButton back={goBackHandler} />
                    </div>
                    <div className={`status_slider status_slider_bottom_responsive `}>
                        <SliderStatus step={5} value={statusRng} />
                    </div>
                    <div className={`nextArrowBtn `} tabIndex={1}>
                        <Button
                            name={nextBtnStr}
                            color={nextBtn ? false : true}
                            forawardArr={true}
                            appStart={navigateNextComponent}
                            loadingNextBtn={false}
                        />
                    </div>

                    <div></div>
                </div>

                {/* modal window open when eligibilitycheck api call */}

                {modalOpen ? (
                    <ModalWindow closeModal={() => setmodalOpen(true)} spinner={<Spinner />}>
                        {""}
                    </ModalWindow>) : ("")}
            </div>
        </>
    )
}
const connectedComponent = connect()(PropertyDocumentIndex);
const PropertyDocumentIndexWraper = reduxForm({
    form: "propertyDocuments",
    destroyOnUnmount: false,
    // enableReinitialize: true
})(connectedComponent)
export default PropertyDocumentIndexWraper