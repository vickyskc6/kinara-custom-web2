/* eslint-disable array-callback-return */
import { message } from 'antd'
import React, { useEffect, useMemo, useState } from 'react'
import { useSelector, connect, useDispatch } from 'react-redux'
import { Route, Switch, useHistory, useLocation, } from 'react-router-dom'
import { FormSection, getFormSyncErrors, getFormValues, reduxForm } from 'redux-form'
import { useEligibilityCheck } from '../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import { yesNoData } from '../../mapingValue/mapingValue'
// import { api, serviceApi } from '../../baseUrl/baseUrl'

import ModalWindow from '../../Modal/Moda'
import { stockCount } from '../../store/actions/MachineActionCreator'
import { imageUpdateFormateHandler } from '../BusinessDetails/businessDetailsServices/BusinessDetailsServices'
import { allProcessVarUpdateHandler } from '../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection'
import BackButton from '../Helper/BackButton/BackButton'
import Button from '../Helper/Button/Button'
import Header from '../Helper/header/Header'
import Spinner from '../Helper/spinner/Spinner'
import SliderStatus from '../Helper/statusBar/Slider'
import { a8GetFunction } from '../IncomeVerification/Helper/helper'
import { cardComponent, uploaderComponent } from '../IncomeVerification/Helper/commonField';
import { MachineText } from '../../assets/languageStrings/MachineDetails/Machine';
import { customeGet } from '../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant'
import { getAllValuesForParticularInstance } from '../../constant/Api'
import { api } from '../../baseUrl/baseUrl';
import {latestProcVariables} from '../../store/actions/IncomeVerificationActionCreator';
import { webLastAccessedScreen } from '../../store/actions/loginRegister'

type updateFooter = {
    required: Array<string>,
    statusRange: number,
    type?: string | any,
}
type Props = {}

const StockDetails = (props: Props) => {
    const formValues: any = useSelector((state) => getFormValues('stockDetails')(state));
    const formError: any = useSelector((state) => getFormSyncErrors('stockDetails')(state));
    const [loanDetails, setloanDetails] = useState({})
    const businessDetails = useSelector((state: any) => state.loginReg);
 
    const dispatch = useDispatch();

    const machineDetails: any = useSelector((state: any) => state.machine);
    const loginReg = useSelector((state: any) => state.loginReg);
    const [modalOpen, setmodalOpen] = useState(() => { return { isModalOpen: false, nextBtn: true, statusRng: 25 } });
    const { nextBtn: nextBtnStr } = useEligibilityCheck();
    const { pathname } = useLocation();
    const history = useHistory();
    const languageStrings = useMemo(() => {
        const getLanguage = a8GetFunction({ object: loginReg, path: 'selectLanguage.valueInfo.currentLanguage', defValue: 'English' });
        const stringObj: any = MachineText;
        api.get(getAllValuesForParticularInstance(businessDetails.instanceID)).then((res: any) => {
            setloanDetails(res.data);
            dispatch(latestProcVariables(res.data))
        })
        return stringObj[getLanguage].secureSemiSecure
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
    const businessType = customeGet(loanDetails, 'businessType.value', null);
    
    async function updateAllProcessVariable() {
        const formData = Object.entries(formValues.stockDetails);
        let updateList: any = { stockDetailsCount: { value: machineDetails.stockDetails, type: "String", valueInfo: {} } }
        for (let [key, obj] of formData) {
            const values: any = obj;
            if (values && !key.includes('stockImage_')) updateList[key] = { value: values?.valueInfo?.value || values.value, type: 'String', valueInfo: {} };
            if (key.includes('stockImage_')) updateList[key] = { value: imageUpdateFormateHandler(values), type: 'String', valueInfo: {} }

        }
        const resp = await allProcessVarUpdateHandler(loginReg.instanceID, updateList);
        return resp;
    }

    const machinePurchase =  customeGet(loanDetails, 'machinePurchaseProofPresent.value', null);
    const navigateNextComponent = async () => {
        switch (pathname) {
            case '/stockDetails':
                const doYouHaveStock = formValues.stockDetails.notHypothecatedStocks.value;
                if (doYouHaveStock.toUpperCase() === 'YES') history.push(`/stockDetails/willingToStock`);
                else {
                    const resp: boolean = await updateAllProcessVariable();
                    if (machinePurchase && resp) return history.push('/assetPurchase/1')
                    else if (resp) return history.push('/insurerDetails');
                    message.info('Something went wrong please try again')
                }
                break;
            case '/stockDetails/willingToStock':
                const willingToStock = formValues.stockDetails.willingToHypothecateStocks.value;
                if (!businessType) return;
                if (willingToStock.toUpperCase() === 'YES') history.push(`/stockDetails/stockType`);
                else {
                    const resp: boolean = await updateAllProcessVariable();
                    if (machinePurchase && resp) return history.push('/assetPurchase/1')
                    else if (resp) return history.push('/insurerDetails');
                    message.info('Something went wrong please try again')
                }
                break;
            case '/stockDetails/stockType':
                history.push(`/stockDetails/stockPhoto`);
                break;
            case '/stockDetails/stockPhoto':
                const resp: boolean = await updateAllProcessVariable();
                if (machinePurchase && resp) return history.push('/assetPurchase/1')
                else if (resp) return history.push('/insurerDetails');
                message.info('Something went wrong please try again')
                break;
            default:
                history.push(`/stockDetails`)
                break;
        }
    }
    function updateFooterStatus({ required = [], type = '', statusRange }: updateFooter) {
        const errorArray: Array<string> = Object.keys((formError && formError.stockDetails) || {});
        // const isValueValid = 
        const data = a8GetFunction({ object: formValues, path: 'stockDetails', defValue: null });
        const isValueAvailable = type === 'img' ? required.every((variable) => data && data[variable] && data[variable].type) : required.every((variable) => data && data[variable] && data[variable].value);
        const isError = errorArray.length && errorArray.some((val) => required.includes(val)) ? true : false;
        // this.setState({ showSuccessIcon: isError, disableButton: !isError && isValueAvailable ? false : true })
        dispatch(webLastAccessedScreen(pathname))
        setmodalOpen((prevState) => {
            return {
                ...prevState,
                statusRng: statusRange,
                nextBtn: !isError && isValueAvailable ? false : true,
            }
        })
    }

    const StockDetailsHome = { centerAlign: true, spaceBetween: false, callBackHandler: () => { updateFooterStatus({ statusRange: 25, required: ['notHypothecatedStocks'] }) }, name: `notHypothecatedStocks`, labelOne: '', labelTwo: languageStrings.stockNotHypothicate, sizeCard: 'xs-card', data: yesNoData };
    const willingStockDetailsHome = { centerAlign: true, spaceBetween: false, callBackHandler: () => { updateFooterStatus({ statusRange: 40, required: [`willingToHypothecateStocks`] }) }, name: `willingToHypothecateStocks`, labelOne: '', labelTwo: languageStrings.willingToStockHypothicate, sizeCard: 'xs-card', data: yesNoData };
    const {rawMaterialFinished:{raw,finish}} =languageStrings;
    let stockTypeData: Array<{ label: string, value: string, rest: string }> | any = [
        { label: raw, value: 'Raw Materials', rest: 'Raw Materials' },
        { label: finish, value: 'Finished Goods', rest: 'Finished Goods' },
    ];
    stockTypeData = businessType === "BT003" ? stockTypeData.slice(1) : stockTypeData;
    //
    stockTypeData = machineDetails.stockDetails !== 1 ? stockTypeData.filter((v: any) => {
        const getExistData = a8GetFunction({ object: formValues, path: 'stockDetails.stockType_1', defValue: null });
        if (v.value !== a8GetFunction({ object: getExistData, path: 'valueInfo.value', defValue: null })) return v;
    }) : stockTypeData;
    const typeOfStock = { centerAlign: true, spaceBetween: false, callBackHandler: () => { updateFooterStatus({ statusRange: 40, required: [`stockType_${machineDetails.stockDetails}`] }) }, name: `stockType_${machineDetails.stockDetails}`, labelOne: '', labelTwo: languageStrings.typeOfStock, sizeCard: 'md-card', data: stockTypeData };
    const additional = { centerAlign: false, spaceBetween: false, callBackHandler: async () => { dispatch(stockCount(++machineDetails.stockDetails)); await updateAllProcessVariable();; history.push('/stockDetails/stockType'); updateFooterStatus({ statusRange: 60, required: [`addAdditionalStockDetails`] }) }, name: `addAdditionalStockDetails`, labelOne: '', labelTwo: '', sizeCard: 'md-card', data: [{ label: 'Add Additional Stock Details', value: 'Add Additional Stock Details' }] };
    const stockImage = { name: `stockImage_${machineDetails.stockDetails}`, type: 'withoutParser', labelOne: '', labelTwo: languageStrings.stockPhoto, sizeCard: 'md-box' }
    const secondImageUpdated = a8GetFunction({ object: formValues, path: 'stockDetails.stockImage_2.type', defValue: null });
    useEffect(() => {
        switch (pathname) {
            case '/stockDetails':
                updateFooterStatus({ required: ['notHypothecatedStocks'], statusRange: 25 });
                break;
            case '/stockDetails/willingToStock':
                updateFooterStatus({ statusRange: 40, required: [`willingToHypothecateStocks`] });
                break;
            case '/stockDetails/stockType':
                updateFooterStatus({ statusRange: 40, required: [`stockType_${machineDetails.stockDetails}`] });
                break;
            case '/stockDetails/stockPhoto':

                updateFooterStatus({ statusRange: 60, required: [`stockImage_${machineDetails.stockDetails}`], type: 'img' });
                break;

            default:
                updateFooterStatus({ required: ['notHypothecatedStocks'], statusRange: 25 });
                break;
        }


        return () => {

        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pathname, formValues]);
    function stockPhoto(stockImage: any) {

        return (<div className='md-height sm-mobileView mobileHeight'>
            {uploaderComponent(stockImage)}
            {machineDetails.stockDetails === 1 && businessType !== "BT003" && cardComponent(additional)}
        </div>)
    }
    function historyGoBackHandler() {
        if (pathname === '/stockDetails/stockType' && machineDetails.stockDetails === 2) dispatch(stockCount(--machineDetails.stockDetails));
        history.goBack();
    }


    return (
        <>
            <Header title={languageStrings.stockDetails} phoneICon={true} />
            <div>
                <div className={`document_container isSliderTopTrue`}>
                    <div className="status_slider_top">
                        <SliderStatus step={5} value={modalOpen.statusRng} />
                    </div>
                    <form>
                        <FormSection name="stockDetails">
                            <Switch>
                                <Route exact path={`/stockDetails`} render={() => cardComponent(StockDetailsHome)} />
                                <Route exact path={`/stockDetails/willingToStock`} render={() => cardComponent(willingStockDetailsHome)} />
                                <Route exact path={`/stockDetails/stockType`} render={() => cardComponent(typeOfStock)} />
                                <Route exact path={`/stockDetails/stockPhoto`} render={() => stockPhoto(stockImage)} />
                            </Switch>
                        </FormSection>
                    </form>
                </div>
                <div className={`button_control_wraper `}>
                    <div className={`back_button_wraper `}>
                        {" "}
                        <BackButton back={historyGoBackHandler} />
                    </div>
                    <div className={`status_slider status_slider_bottom_responsive `}>
                        <SliderStatus step={5} value={modalOpen.statusRng} />
                    </div>
                    <div className={`nextArrowBtn `} tabIndex={1} style={{ visibility: pathname === '/stockDetails/stockPhoto' && machineDetails.stockDetails === 1 && secondImageUpdated ? 'hidden' : 'visible' }}>
                        <Button
                            name={nextBtnStr}
                            color={modalOpen.nextBtn}
                            forawardArr={true}
                            appStart={navigateNextComponent}
                            loadingNextBtn={false}
                        />
                    </div>

                    <div></div>
                </div>

                {/* modal window open when eligibilitycheck api call */}

                {modalOpen.isModalOpen ? (
                    <ModalWindow closeModal={() => setmodalOpen((prevState) => {
                        return { ...prevState, isModalOpen: false }
                    })} spinner={<Spinner />}>
                        {""}
                    </ModalWindow>) : ("")}
            </div>
        </>
    )
}
const connectedComponent = connect()(StockDetails);
const PropertyDocumentIndexWraper = reduxForm({
    form: "stockDetails",
    destroyOnUnmount: false,
    // enableReinitialize: true
})(connectedComponent)
export default PropertyDocumentIndexWraper