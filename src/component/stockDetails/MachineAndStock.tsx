
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useSelector, connect, useDispatch } from 'react-redux'
import { Route, Switch, useHistory, useLocation } from 'react-router-dom'
import { Field, FormSection, reduxForm } from 'redux-form'
import { api } from '../../baseUrl/baseUrl'
import { eligibilityCheckTaskComplete, getAllValuesForParticularInstance } from '../../constant/Api'
import { useEligibilityCheck } from '../../customeHooks/getCurrentLanuage/useCurrentLanguage'
// import { yesNoData } from '../../mapingValue/mapingValue'
import { DocList } from '../Helper/DocList/DocList';
// import { api, serviceApi } from '../../baseUrl/baseUrl'

import ModalWindow from '../../Modal/Moda'

import BackButton from '../Helper/BackButton/BackButton'
import Button from '../Helper/Button/Button'
import Header from '../Helper/header/Header'
import Spinner from '../Helper/spinner/Spinner'
import SliderStatus from '../Helper/statusBar/Slider'
import { a8GetFunction } from '../IncomeVerification/Helper/helper'
import { /* cardComponent, uploaderComponent, */ assetPurchaseDetails, circleValueShow, machineryDetails, whiteBackGround } from '../IncomeVerification/Helper/commonField'
import { combinedLabel } from '../Helper/form/antdRf/antdRF'
import { MachineText } from '../../assets/languageStrings/MachineDetails/Machine';
import { machineStockCnt, stockMachineCnt } from '../../store/actions/MachineActionCreator';
import { customeGet } from '../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant'
import { IsJsonString } from '../../store/actions/loanApprovalActionCreator'
import { currentStageUpdate, formSubmitTastCompletionReq } from '../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection'
import { webLastAccessedScreen } from '../../store/actions/loginRegister'

type updateFooter = {
    required: Array<string>,
    statusRange: number,
    type?: string | any,
}
type Props = {}

const MachineStockDetails = (props: Props) => {
    // const formValues: any = useSelector((state) => getFormValues('stockDetails')(state));
    // const formError: any = useSelector((state) => getFormSyncErrors('stockDetails')(state));
    const [existingData, setexistingData] = useState(() => {
        return {
            data: '',
            stockValues: {}
        }
    })
    const dispatch = useDispatch();

    const { machineDetails, loanForm }: any = useSelector((state: any) => {
        return {
            machineDetails: state.machine,
            loanForm: state.loan
        }
    });

    const getCurrentMachineCnt = machineDetails?.machineStockDetails?.currentMcCnt || 0;
    const getTotalMachineCnt = machineDetails?.machineStockDetails?.totalMachineCnt || 0;
    const { totalCnt: stockTotalCnt, } = machineDetails?.stockMachineDetails;
    const loginReg = useSelector((state: any) => state.loginReg);
    const [modalOpen, setmodalOpen] = useState(() => { return { isModalOpen: false, nextBtn: true, statusRng: 25 } });
    const { nextBtn: nextBtnStr, submit: submitBtnStr } = useEligibilityCheck();
    const { pathname } = useLocation();
    const history = useHistory();
    const getLanguage = a8GetFunction({ object: loginReg, path: 'selectLanguage.valueInfo.currentLanguage', defValue: 'English' });
    const machine: any = MachineText;
    const { secureSemiSecure, machineStokeLabels, IndexMachineDetails } = machine[getLanguage];

    useEffect(() => {
        (async function () {
            const data = await api.get(getAllValuesForParticularInstance(loginReg.instanceID));
            if (data.status === 200 && data.data) {
                let decodeValue = customeGet(loanForm, 'decodedValue.hypothecations', null);
                let firstStock = customeGet(data, 'data.stockType_1.value', null);
                let secondStock = customeGet(data, 'data.stockType_2.value', null);
                // const firstFormateData = firstStock ? 'stock_value_' + firstStock.split(' ').join('_').toLowerCase() : firstStock;
                // const secondFormateData = secondStock ? 'stock_value_' + secondStock.split(' ').join('_').toLowerCase() : secondStock;
                const stocksArr = [firstStock, secondStock];
                console.log(decodeValue, stocksArr)
                console.log(JSON.parse(data.data.calculateLoanAmountDSResponse.value).body)
                decodeValue = IsJsonString(decodeValue) ? JSON.parse(decodeValue) : JSON.parse(decodeValue.replace(/'/g, "\""));
                const stockValueUpdate: any = {};
                if (!decodeValue) decodeValue = JSON.parse(data.data.calculateLoanAmountDSResponse.value)?.body?.hypothecations


                if (decodeValue && decodeValue.hasOwnProperty('stock_value_raw_material') && stocksArr.includes('Raw Materials')) {
                    stockValueUpdate['stock_value_raw_material'] = {
                        label: 'Raw Materials',
                        value: decodeValue['stock_value_raw_material']
                    }
                }
                if (decodeValue && decodeValue.hasOwnProperty('stock_value_finished_goods') && stocksArr.includes('Finished Goods')) {
                    stockValueUpdate['stock_value_finished_goods'] = {
                        label: 'Finished Goods',
                        value: decodeValue['stock_value_finished_goods']
                    }
                }

                console.log(stockValueUpdate)
                if (decodeValue)
                    setexistingData((prevData) => {
                        return {
                            ...prevData, data: data.data,
                            stockValues: stockValueUpdate

                        }
                    })
            }
        })();

        return () => { }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);


    useEffect(() => {
        dispatch(webLastAccessedScreen(pathname))
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pathname])

    const formData: any = existingData;

    const assetDatas = formData?.data?.assetMachineQuotRecords?.value || [];
    console.log(formData, 'formData')
    const assetDetails = assetDatas && IsJsonString(assetDatas) ? JSON.parse(assetDatas) : assetDatas;
    const businessTypeManufacturing = customeGet(existingData.data, 'businessType.value', null);

    const existingDatas: any = useMemo(() => {

        // if (existingData.data) {
        const getBusinessType = a8GetFunction({ object: existingData.data, path: 'businessType.value', defValue: '' });
        const existwholeValue: any = Object.entries(existingData.data);

        let machineTypeData: Array<{}> | any = [];
        const machineDetails: any = {};
        const stockDetails: any = {},
            hypothicateStocks: any = [];
        // stockDetailsCount

        for (let [key, value] of existwholeValue) {
            if (key === 'stockDetailsCount' && !stockTotalCnt) { dispatch(stockMachineCnt({ total: +value.value, current: 1 })) }
            if (key.startsWith('machineType_')) {
                const otherMcType = a8GetFunction({ object: existingData.data, path: `otherMachineType_${key.split('_')[1]}.value`, defValue: '' });
                const displayValue = value.value === 'OtherMachine' ? otherMcType : value.value;

                machineTypeData.push({ label: displayValue, value: key });
            }
            let lastChar = key.substr(key.length - 1);
            if (key.startsWith('stockType_')) {
                if (businessTypeManufacturing === "BT003") {
                    if (value.value === 'Finished Goods') {
                        stockDetails[lastChar] = value.value;
                        hypothicateStocks.push(<span>{value.value}</span>)
                    }

                } else {

                    stockDetails[lastChar] = value.value;
                    hypothicateStocks.push(<span>{value.value}</span>)
                }
            }
            if (key.startsWith('model_') || key.startsWith('currentMarketValue_')) {
                //get last char from string
                const getKeyname = key.startsWith('model_') ? 'model' : 'marketValue';
                machineDetails[`machineCnt_${lastChar}`] = {
                    ...machineDetails[`machineCnt_${lastChar}`],
                    [getKeyname]: value.value,
                }
            }


        }
        if (hypothicateStocks.length) {
            hypothicateStocks.unshift(<span>{''}</span>)
            hypothicateStocks.unshift(<span>{''}</span>)
            hypothicateStocks.unshift(<span>{secureSemiSecure.iherebyHypothicateStock}</span>)
        }
        const numOfMachineHypothicate = a8GetFunction({ object: existingData.data, path: 'No_Machine_willing_to_Hypothecate.value', defValue: '' });
        if (numOfMachineHypothicate && !machineDetails?.machineStockDetails?.currentMcCnt) {
            dispatch(machineStockCnt({ totalCnt: +numOfMachineHypothicate, currentMcCnt: 1 }))
        }
        const getHypothicateMc = numOfMachineHypothicate && numOfMachineHypothicate ? new Array(Number(numOfMachineHypothicate)).fill(0).map((item, index) => {
            return (<span>{`Machinery ${index + 1}`}</span>)
        }) : [];
        console.log(secureSemiSecure, 'secureSemiSecure')
        if (getHypothicateMc.length) {

            getHypothicateMc.unshift(<span>{machineStokeLabels.hypothicateMachineDetails}</span>)
            getHypothicateMc.unshift(<span>{ }</span>)
            getHypothicateMc.unshift(<span>{ }</span>)
        }

        machineTypeData = machineTypeData.length && machineTypeData.sort((a: any, b: any) => a.value - b.value);
        const machine_type = { data: machineTypeData, label: secureSemiSecure.typeOfMachiery }


        const mapping = [
            {
                "code": "BT001",
                "value": "MANUFACTURING"
            },
            {
                "code": "BT002",
                "value": "SERVICES"
            },
            {
                "code": "BT003",
                "value": "TRADING"
            }
        ]
        const getLabel = mapping.find(v => v.code === getBusinessType)

        const business_type = { data: [{ label: getLabel?.value, value: '' }], label: secureSemiSecure.businessType }


        return {
            machine_type,
            business_type,
            machineDetails,
            getHypothicateMc,
            stockDetails,
            hypothicateStocks

        };
        // }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [existingData.data]);

    const fomrSubmitHandler = async (data: any, type: any, business: any, process: any) => {
        if (loginReg !== undefined) {
            let submitFormResp = await formSubmitTastCompletionReq(
                data,
                type,
                business,
                process
            );
            if (submitFormResp) {
                currentStageUpdate(loginReg.setInstanceIdFromLink, "");
                return true
                // history.push("/eligibilityCheck/eligibilityCheckStatus");
                // setModalOpenHandler(false);
                // }

                // } else if (!submitFormResp) {
                // history.push("/eligibilityCheck/eligibilityCheckStatus");
                // setModalOpenHandler(false);
                // }
            } else if (!submitFormResp) {
                //eligibility success and spoke value failed cased
                // setModalOpenHandler(false);
                // history.push(`${path}/kycOnProgress`);
                return false
            }
        }
    };

    async function updateTaskComplete() {
        const resp = await fomrSubmitHandler(
            loanForm.getTaskForIndexLoanApproval.id,
            eligibilityCheckTaskComplete.taskcomplete,
            loanForm.existingValues.eligibile_BusinessName.value,
            "eligibile_BusinessName"
        );
        if (resp) history.push("/applicationStatusStep")
    }

    const nextPageHandler = useCallback(
        () => {
            switch (pathname) {
                case `/machineryDetails`:
                    history.push(`/machineryDetails/machineryType`)
                    break;
                case `/machineryDetails/machineryType`:
                    history.push('/machineryDetails/uniqueMachine');
                    break;
                case `/machineryDetails/uniqueMachine`:
                    history.push(`/machineryDetails/machineryValueDetails`);
                    break;
                case `/machineryDetails/machineryValueDetails`:

                    if (getCurrentMachineCnt < getTotalMachineCnt) {
                        history.push('/machineryDetails/uniqueMachine');
                        dispatch(machineStockCnt({ currentMcCnt: getCurrentMachineCnt + 1 }))
                    } else history.push(`/machineryDetails/hypothicateMcDetails`)
                    break;
                case `/machineryDetails/hypothicateMcDetails`:
                    if (a8GetFunction({ object: existingData.data, path: 'willingToHypothecateStocks.value', defValue: '' }).toLowerCase() === 'yes') history.push('/machineryDetails/stock');
                    else if (assetDetails && assetDetails.length) history.push('/machineryDetails/assetPurchaseDetails')
                    else updateTaskComplete();
                    break;
                case '/machineryDetails/stock':
                    if (secureSemiSecure.typeOfStock) history.push('/machineryDetails/stockDetails');
                    else updateTaskComplete()
                    break;
                case '/machineryDetails/stockDetails':
                    history.push(`/machineryDetails/hypothicateStocks`);
                    break;
                case '/machineryDetails/hypothicateStocks':
                    history.push(`/machineryDetails/stockDetailsValue`)
                    break;
                case `/machineryDetails/stockDetailsValue`:
                    history.push('/machineryDetails/stockAndMachineryDetails');
                    break;

                case '/machineryDetails/stockAndMachineryDetails':
                    if (assetDetails && assetDetails.length) history.push('/machineryDetails/assetPurchaseDetails')
                    else updateTaskComplete()
                    break;
                case '/machineryDetails/assetPurchaseDetails':
                    updateTaskComplete();
                    break;
                default:
                    history.push(`/machineryDetails`);

                    break;
            }
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [pathname],
    )
    if (!existingData.data || !Object.keys(existingData.data).length) return <div>Loading...</div>


    if (!existingData.data) return <div style={{ textAlign: 'center', fontSize: '20px', width: '100%', margin: 'auto' }}>loading ...</div>
    const hypothicateMcData = businessTypeManufacturing === "BT001" && existingDatas?.getHypothicateMc && existingDatas?.getHypothicateMc.length ? existingDatas?.getHypothicateMc : []
    const documentList = (data: any) => {
        return (
            <div className="md-height sm-mobileView">
                <Field
                    name={"documentList"}
                    component={DocList}
                    type={"text"}
                    businessData={data}
                    typeOfData={"documentList"}
                />
            </div>

        )
    }
    const stockType = (param: { label: string, stockName: string }) => {
        const { label = '', stockName = '' } = param;
        const style = { fontSize: '18px', padding: '10px' }
        return (
            <div className="md-height sm-mobileView">
                <div style={{ padding: '10px', marginRight: '10px' }}>
                    {combinedLabel('', label)}
                </div>
                {Object.values(stockName).map(v =>
                    <div style={style} key={v}>
                        {v}
                    </div>
                )}
            </div>
        )
    }

    let headerTitle = 'Machinery Details';
    const goBackHandler = () => {
        if (pathname.includes(`/machineryDetails/uniqueMachine`)) {
            if (getCurrentMachineCnt > 1) dispatch(machineStockCnt({ currentMcCnt: getCurrentMachineCnt - 1 }))
        }
        history.goBack()
    }
    const machineryDetail = [`/machineryDetails`, `/machineryDetails/machineryType`, `/machineryDetails/hypothicateMcDetails`];
    const stockDetail = [`/machineryDetails/stockDetails`, `/machineryDetails/hypothicateStocks`, `/machineryDetails/stock`, '/machineryDetails/stockDetailsValue']
    const noOfmachineryDetail = [`/machineryDetails/uniqueMachine`, `/machineryDetails/machineryValueDetails`];
    if (pathname === '/machineryDetails/stockAndMachineryDetails') headerTitle = secureSemiSecure.machineAndStock;
    if (machineryDetail.includes(pathname)) headerTitle = IndexMachineDetails.header;
    if (stockDetail.includes(pathname)) headerTitle = secureSemiSecure.stockDetails;
    let machineTitleWithCnt = IndexMachineDetails.header;
    machineTitleWithCnt.split(' ').splice(1, 0, getCurrentMachineCnt).join(' ')
    if (noOfmachineryDetail.includes(pathname)) headerTitle = machineTitleWithCnt;
    if (pathname === '/machineryDetails/assetPurchaseDetails') headerTitle = secureSemiSecure.assetPurchaseDetails;
    const {
        belowAretheDetails,
        submitAssetDetails,
    } = secureSemiSecure;
    const submitStrPath = pathname.includes('/machineryDetails/assetPurchaseDetails') ? submitBtnStr : nextBtnStr;
    return (
        <>
            <Header title={headerTitle} phoneICon={true} />
            <div>
                <div className={`document_container isSliderTopTrue`}>
                    <div className="status_slider_top">
                        <SliderStatus step={5} value={modalOpen.statusRng} />
                    </div>
                    <form>
                        <FormSection name="machineStockDetails">
                            <Switch>
                                <Route exact path={[`/machineryDetails`, `/machineryDetails/stock`]} render={() => whiteBackGround(existingDatas.business_type)} />
                                <Route exact path={`/machineryDetails/machineryType`} render={() => whiteBackGround(existingDatas.machine_type)} />
                                <Route exact path={`/machineryDetails/uniqueMachine`} render={() => circleValueShow({ label: machineStokeLabels.countUniqueMachine, number: 1, name: 'uniqueMachine' })} />
                                <Route exact path={`/machineryDetails/machineryValueDetails`} render={() => machineryDetails({ labelOne: machineStokeLabels.machineMarketValue, labelTwo: machineStokeLabels.machineModel, ...existingDatas.machineDetails[`machineCnt_${getCurrentMachineCnt}`] })} />
                                <Route exact path={`/machineryDetails/stockDetailsValue`} render={() => machineryDetails({
                                    labelOne: secureSemiSecure.stockDetails,
                                    labelTwo: machineStokeLabels.machineModel,
                                    ...existingDatas.machineDetails[`machineCnt_${getCurrentMachineCnt}`],
                                    twoSectionData: { ...existingData.stockValues },
                                    secondSection: false
                                })} />
                                <Route exact path={`/machineryDetails/hypothicateMcDetails`} render={() => documentList(hypothicateMcData)} />
                                <Route exact path={`/machineryDetails/stockDetails`} render={() => stockType({ label: secureSemiSecure.typeOfStock, stockName: existingDatas.stockDetails })} />
                                <Route exact path={`/machineryDetails/hypothicateStocks`} render={() => documentList(existingDatas.hypothicateStocks)} />
                                <Route exact path={`/machineryDetails/stockAndMachineryDetails`} render={() => documentList([<span>{secureSemiSecure.iherbyMcStock}</span>, ...hypothicateMcData.slice(3), ...existingDatas.hypothicateStocks.slice(3)])} />
                                <Route exact path={`/machineryDetails/assetPurchaseDetails`} render={() => whiteBackGround({
                                    data: assetPurchaseDetails(assetDetails, getLanguage),
                                    label: belowAretheDetails,
                                    border: false,
                                    bottomLabel: submitAssetDetails,
                                    maxHeight: '300px',
                                    bgColor: 'none'
                                })} />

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
                        <SliderStatus step={5} value={modalOpen.statusRng} />
                    </div>
                    <div className={`nextArrowBtn `}>
                        <Button
                            name={submitStrPath}
                            color={false}
                            forawardArr={true}
                            appStart={nextPageHandler}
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
const connectedComponent = connect()(MachineStockDetails);
const PropertyDocumentIndexWraper = reduxForm({
    form: "machineStockDetails",
    destroyOnUnmount: false,
    // enableReinitialize: true
})(connectedComponent)
export default PropertyDocumentIndexWraper