import React, { useEffect, useMemo, useState } from 'react';
import { Field, FormSection, getFormSyncErrors, getFormValues, reduxForm } from 'redux-form';
import Header from '../../../Helper/header/Header';
import { IncomeText } from '../../../../assets/languageStrings/IncomeVerification/incomeText';
import { useEligibilityCheck, useLanguageString } from '../../../../customeHooks/getCurrentLanuage/useCurrentLanguage';
import SliderStatus from '../../../Helper/statusBar/Slider';
import BankAccountCounts from '../../../Helper/form/incrementDegrement/BankAccountCounts';
// src\component\IncomeVerification\index.css
import '../../index.css';
import '../bank.css';
import '../Common/bank.css'
import { Route, Switch, useHistory, useLocation } from 'react-router-dom';
import BackButton from '../../../Helper/BackButton/BackButton';
import Button from '../../../Helper/Button/Button';
import { a8GetFunction, checkFormValue, checkSyncError } from '../../Helper/helper';
import { useDispatch, useSelector } from 'react-redux';
import { required } from '../../../Helper/form/Validation/Validate';
import { BusinessTypeHandler, TextBox } from '../../../Helper/form/antdRf/antdRF';
import { bankNames, cartApi } from '../../../../constant/Api';
import { serviceApi } from '../../../../baseUrl/baseUrl';
import { message } from 'antd';
import { BankNameAction, businessDetails } from '../../../../store/actions/BankDetailsActionCreator';
import { sleep } from '../../../BillDiscounting/commonMethod';
import AccountTypeList from '../Common/AccountTypeList';
import Uploader from '../../../Helper/Uploader/Uploader';
import { inputField } from '../../Helper/commonField';
import { uploaderComponent } from '../../Helper/commonField';
import SuccessTIckMark from '../../../Helper/successTickMark/SuccessTIckMark';
import { customeGet } from '../../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant';
import ModalWindow from '../../../../Modal/Moda';
import Spinner from '../../../Helper/spinner/Spinner';
import { allProcessVarUpdateHandler, sectionpopulatore } from '../../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection';
import { imageUpdateFormateHandler } from '../../../BusinessDetails/businessDetailsServices/BusinessDetailsServices';
import { eligibilityProcessVarUpdate } from '../../../../store/actions/EligibilityCheck';

type Props = {}
type StateProps = {
    isModalOpen: boolean,
    modalChildren: boolean,
    fieldVariable: string[];
    bankNameList: Array<string>
}
const log = console.log;

const getBankName = async () => {
    try {
        let response = await serviceApi({
            url: bankNames,
            method: "get",
        });
        if (response.data) {
            let nameOfBank: Array<string> = [];
            response.data.data.forEach((bank: any) => {
                if (nameOfBank.indexOf(bank.bankName) === -1) nameOfBank.push(`${bank.bankName}`);
            });
            return nameOfBank
        }
    } catch (error) {
        if (error.message === "Network Error") {
            message.error("Please check your internet connection");
        }
        return null;
    }
};


const BankDetails = (props: Props) => {

    const [state, setState] = useState<StateProps>(function () {
        return {
            fieldVariable: [''],
            isModalOpen: false,
            modalChildren: false,
            bankNameList: []
        }
    });

    const { formValue: bankDocumentDetails, bank, syncError, loginReg, containerState }: any = useSelector((state: any) => {
        return {
            formValue: getFormValues('bankDocumentDetails')(state),
            syncError: getFormSyncErrors('bankDocumentDetails')(state),
            bank: state.bank,
            loginReg: state.loginReg,
            containerState: state.eligibilityContainer
        }
    });
    console.log(syncError, 'syncError')
    console.log({ bankDocumentDetails })
    const { index, currentCnt, totalCnt, bankTypeList } = bank.bankDetails;
    const dispatch = useDispatch();
    const history = useHistory();
    const { pathname: pathName }: any = useLocation();
    log('BusinessDetails', pathName);

    const language = useLanguageString();
    const {
        nextBtn,

    } = useEligibilityCheck()
    const incomeTextString: any = IncomeText;
    // const languageString = incomeTextString[language]['IndexBankDetails'];
    // const bankDetailsString = incomeTextString[language]['BankNameDetails'];
    // const bankIndepthDetails = incomeTextString[language]['BankIndepthDetails'];
    const { IndexBankDetails: languageString, bankDetailOwnerGet, BankNameDetails: bankDetailsString, BankIndepthDetails: bankIndepthDetails, BankDetailsConclude: bankDetailsConclude, BankDetailsUpload: bankDetailsUpload, IncomeVerificationWelcome
    } = incomeTextString[language];
    const headerType: string = bankTypeList[index];
    const getHeader: any = {
        'Applicant': 'headerMain',
        'CoApplicant': 'headerCoApp',
        'CoApplicant1': 'headerCoApp',
        'CoApplicant2': 'headerCoApp',
        'CoApplicant3': 'headerCoApp',
        'CoApplicant4': 'headerCoApp',
        'CoApplicant5': 'headerCoApp',
        'Business': 'headerBusiness'
    }
    const isTamilLanguage = language === "Tamil" ? "tamilTextAvail" : "";

    const bankCnt = customeGet(bankDocumentDetails, `bankDetails.${headerType}_bankCount.value.Year`, null);


    function bankCount(params: string) {
        const bankCntName = headerType + '_bankCount';
        updateCurrentVariable([bankCntName])
        return <>
            <div className="incomeVerifyContainer">
                <div
                    className={`bankDetails ${isTamilLanguage}`}
                >
                    <span className="_two_header">{languageString["noOfBankApplicant"]}</span>
                    <br />

                    <Field
                        name={bankCntName}
                        component={BankAccountCounts}
                        label={"Accounts"}
                        validate={[required]}
                    />
                    <br />
                    <span className={`second_text_${isTamilLanguage}`} style={{ display: 'inline-block' }}>
                        {headerType && headerType.includes('business') ? languageString['countAllAccount'].replace('Personal', 'Business') : languageString["countAllAccount"]}
                    </span>

                </div>
            </div ></>
    }


    useEffect(() => {

        (async function () {
            if (state.bankNameList && state.bankNameList.length) return null;
            const bankNameList = bank?.bankName && bank?.bankName.length ? bank?.bankName : await getBankName();
            let nameOfBank: Array<string> = [];
            if (Array.isArray(bankNameList) && typeof bankNameList[0] === 'object') {
                bankNameList.forEach((bank: any) => {
                    if (nameOfBank.indexOf(bank.bankName) === -1) nameOfBank.push(`${bank.bankName}`);
                });
            } else nameOfBank = bankNameList;

            if (nameOfBank) {
                setState((prev) => {
                    return {
                        ...prev,
                        bankNameList: nameOfBank
                    }
                })
                dispatch(BankNameAction(nameOfBank))
            }
        })()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pathName]);


    const getAccType: string = a8GetFunction({ object: bankDocumentDetails, path: `bankDetails.${headerType}-account_type-${currentCnt}.value`, defValue: null });
    const isCcOrOdType = ["Cash Credit", "Over Draft"].includes(getAccType)
    const getLimit = getAccType === "Over Draft" ? "ODLimit" : 'CCLimit'
    const sanctionLetterType = getAccType === "Over Draft" ? "ODSanctionLetter" : 'CCSanctionLetter'
    const limitName = `${headerType}_${getLimit}_${currentCnt}`;
    const sanctionLetter = `${headerType}_${sanctionLetterType}_${currentCnt}`;


    let uploadStmnt = bankDetailsUpload["uploadLatestStatmnt"];
    let textForUploadStmt = uploadStmnt.replace("X", `${currentCnt}`);
    const { uploadSanctionLetterOd,
        odLimit,
        ccLimit,
        uploadSanctionCC } = bankDetailsConclude;
    const uploadStr = getAccType === "Over Draft" ? { upload: uploadSanctionLetterOd, limit: odLimit } : { upload: uploadSanctionCC, limit: ccLimit }
    function uploadBankStatement() {
        const mandatoryField = !pathName.endsWith("Od-oc-sanctionLetter/" + headerType) ? [`${headerType}-bankStatement-${currentCnt}`] : [sanctionLetter, limitName];
        updateCurrentVariable(mandatoryField)
        return <div className='md-height sm-mobileView fitMblView'>
            {pathName && !pathName.endsWith("Od-oc-sanctionLetter/" + headerType) && <div className='bankDocUploadContainer'> <span className="_one_header">{textForUploadStmt}</span>
                <br />
                <Field
                    name={`${headerType}-bankStatement-${currentCnt}`}
                    docName={"BankAccountUploader"}
                    type={"withoutParser"}
                    hideIcon={false}
                    component={Uploader}
                    size={"lg-box"}
                    validate={[required]}
                />
                <br />
                <span className="text_setters">{bankDetailsUpload["impNote"]}</span>
                <br />
                <span className="text_setter">
                    {bankDetailsUpload['verifyFast']}
                    {/* For fast verification, original PDFs of Bank Statements are preferred. */}
                </span>
            </div>}

            {pathName.endsWith("Od-oc-sanctionLetter/" + headerType) && <div className="md-height sm-mobileView">
                {uploaderComponent({ removeClassName: true, labelOne: '', labelTwo: uploadStr.upload, name: sanctionLetter, type: 'withoutParser' })}
                {inputField({
                    rmClassName: true,
                    rupeesFormate: true,
                    labelOne: uploadStr.limit, labelTwo: '', name: limitName, minLength: 4, reqMinlength: true, maxLength: 20, maxVal: 999999999, type: 'number'
                })}
            </div>}
        </div>
    };
    function bankAccountType(type = headerType, count = currentCnt) {
        updateCurrentVariable([`${type}-account_type-${count}`, `${type}-password-${count}`, `${type}-statement_type-${count}`])
        return <>
            <div className='bankIndepthContainer'>
                <span className="second_Account_type">{bankIndepthDetails["headerBankAccountType"]}</span>


                <Field
                    name={`${type}-account_type-${count}`}
                    validate={[required]}
                    props={{
                        type: [
                            {
                                id: 1,
                                name: "Saving",
                            },
                            {
                                id: 2,
                                name: "Cash Credit",
                            },
                            {
                                id: 3,
                                name: "Current",
                            },
                            {
                                id: 4,
                                name: "Over Draft",
                            },
                        ],
                    }}
                    component={AccountTypeList}
                />
                <div style={{ marginTop: "10px" }}>
                    <span className="second_Account_type">
                        {bankIndepthDetails["bnkStatementPassword"]}
                    </span>
                    <Field
                        type="text"
                        component={TextBox}
                        name={`${type}-password-${count}`}
                    />
                </div>
                <span className="second_Account_type">{bankIndepthDetails["selectBankStmtType"]}</span>
                <Field
                    validate={[required]}
                    name={`${type}-statement_type-${count}`}
                    props={{
                        type: [
                            {
                                id: 1,
                                name: "E-Statement",
                            },
                            {
                                id: 2,
                                name: "Scanned",
                            },
                        ],
                    }}
                    component={AccountTypeList}
                />
            </div>
        </>
    }

    function bankNameList(type = headerType, count = currentCnt) {
        updateCurrentVariable([`${type}-bank-${count}`])
        return <><div className='md-height sm-mobileView'>
            <Field
                name={`${type}-bank-${count}`}
                component={BusinessTypeHandler}
                labelTwo={bankDetailsString["selectBankName"]}
                validate={[required]}
                // businessData={[]}
                businessData={state.bankNameList && state.bankNameList.length ? state.bankNameList : []}
                typeOfData={"bankNameType"}
            />
        </div></>
    }

    function updateCurrentVariable(variables: string[] | object) {
        const data: string[] = Array.isArray(variables) ? variables : Object.values(variables).filter(Boolean)
        if (JSON.stringify(data.sort()) === JSON.stringify(state.fieldVariable.sort())) return null;
        setState(prev => {
            return {
                ...prev,
                fieldVariable: data
            }
        })
    }
    function isItemExist(totalCnt: number) {
        const generateVarList = new Array(totalCnt).fill('1').map((_, i: any) => `${headerType}-bank-${parseInt(i) + 1}`);
        return (bankDocumentDetails: any) => generateVarList.some(v => bankDocumentDetails.bankDetails.hasOwnProperty(v));
    }
    const itemAvailabel = useMemo(() => {
        return isItemExist(totalCnt)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [totalCnt]);


    function bankDetailsLastPage() {
        const flowType = customeGet(containerState, `processVariableUpdateList.customer_productType.value`, null)
        if (flowType && flowType === 'stl') {
            history.push('/insurerDetails')
            return;
        } else history.push("/machineDetails")
    }


    // cart api
    async function cartApiResp({ type }: { type: string }): Promise<any> {
        try {
            setState((pre => ({ ...pre, isModalOpen: true })))
            let varList: any = {};
            let uploadDocumentsLogs = [];
            let invalidDoc = false;
            for (let start = 1; start <= totalCnt; start++) {
                const getAccType: string = a8GetFunction({ object: bankDocumentDetails, path: `bankDetails.${headerType}-account_type-${start}.value`, defValue: null });
                if (!getAccType) continue;
                const password = customeGet(bankDocumentDetails, `bankDetails.${type}-password-${start}.value`, '')
                const statement = customeGet(bankDocumentDetails, `bankDetails.${type}-bankStatement-${start}.valueInfo.imageUrl`, '');
                const bankName = customeGet(bankDocumentDetails, `bankDetails.${type}-bank-${start}.value`, '');
                const statementType = customeGet(bankDocumentDetails, `bankDetails.${type}-statement_type-${start}.value`, '');
                const variablesTypes = getAccType === "Over Draft" ? { limit: "ODLimit", letter: 'OODSanctionLetter', inputVal: 'Overdraft' } : { limit: 'CCLimit', letter: 'CCSanctionLetter', inputVal: 'Cash Credit' }
                const isCcOrOdType = ["Cash Credit", "Over Draft"].includes(getAccType);
                const limitVariable = `${type}_${variablesTypes.limit}_${start}`;
                const odCcDocVar = `${type}_${variablesTypes.letter}_${start}`;
                const ccOdLimit = customeGet(bankDocumentDetails, `bankDetails.${limitVariable}.value`, 0);
                // const odCcStatement = customeGet(bankDocumentDetails, `bankDetails.${odCcDocVar}`, '');
                let payload = {
                    "index": start,
                    "statement_type": statementType,
                    "bank": bankName,
                    "account_type": getAccType.toUpperCase(),
                    "statement": statement,
                    "user_type": type,
                    "doc_index": start,
                    password,
                    ...(isCcOrOdType && {
                        ODCCLimit: ccOdLimit,
                        cartAccountType: variablesTypes.inputVal,
                    })
                }
                const cartApiResp = await serviceApi.post(cartApi, payload);
                const bankDocId = customeGet(cartApiResp, 'data.data.docId', null);

                if (cartApiResp?.data?.message) message.info(`${headerType} bank statement ${start} is  ${cartApiResp?.data?.message}`);

                const cartApiStatus = customeGet(cartApiResp, 'data.data.status', 'Rejected') === "Submitted" ? true : false;
                const imageurl = imageUpdateFormateHandler(bankDocumentDetails.bankDetails[odCcDocVar])
                varList = {
                    ...varList,
                    [`${type}_finBitError_${start}`]: { value: cartApiStatus, type: 'boolean', valueInfo: {} },
                    [`${type}_finBitCallBackStatus_${start}`]: { value: cartApiStatus, type: 'boolean', valueInfo: {} },
                    loanApproval_ErrReason: { value: cartApiStatus ? '' : cartApiStatus, valueInfo: {}, type: "string" },
                    [`${type}_finBitErrorMsg_${start}`]: { value: cartApiStatus ? "cart response is pending" : '', type: 'string', valueInfo: {} },
                    manualCheck_Required: { value: cartApiStatus, type: 'boolean', valueInfo: {} },
                    [`${type}_cartUploadStatus_${start}`]: { value: bankDocId ? true : false, type: "boolean", valueInfo: {} },
                    [`${type}_BankStmtPdf_${start}`]: { value: imageUpdateFormateHandler(bankDocumentDetails.bankDetails[`${type}-bankStatement-${start}`]), type: "string", valueInfo: {} },
                    currentStage: { value: "Document Upload", type: "string", valueInfo: {} },
                    ...(isCcOrOdType && {
                        [limitVariable]: { value: ccOdLimit, type: 'string', valueInfo: {} },
                        ...(imageurl && { [odCcDocVar]: { value: imageurl, type: 'string', valueInfo: {} } })
                    }),

                }

                uploadDocumentsLogs.push(
                    {
                        account_type: { value: getAccType.toUpperCase().split(' ').join('_'), valueInfo: {}, type: "string" },
                        bank: { value: bankName, valueInfo: {}, type: "string" },
                        isDocumentProtected: { value: password ? "YES" : "NO", valueInfo: {}, type: "string" },
                        password: { value: password, valueInfo: {}, type: "string" },
                        statement_type: { value: statementType, valueInfo: {}, type: "string" }
                    }
                )
                if (!cartApiStatus) {
                    invalidDoc = true;
                    break;

                }
            }
            const allProcVarList = {
                ...varList,
                [`${headerType}_uploadDocumentsLogs`]: {
                    value: JSON.stringify(uploadDocumentsLogs),
                    type: "string", valueInfo: {}
                }
            }
            const updateStatus = await allProcessVarUpdateHandler(loginReg.instanceID, allProcVarList);
            dispatch(eligibilityProcessVarUpdate('currentStage', "Document Upload"))
            setState((pre => ({ ...pre, isModalOpen: false })));
            return !invalidDoc && updateStatus;
        } catch (error) {
            setState((pre => ({ ...pre, isModalOpen: false })))
            return false;
        }

    }

    async function statementDeleteHandler(index: number) {
        setState(prev => ({ ...prev, isModalOpen: true }))
        await sleep(1000)
        let type = headerType, count = index;

        let reIndexVar: any = {};
        for (let start = count; start <= totalCnt; start++) {
            const variableList = [
                `${type}-bank-${start}`, `${type}-account_type-${start}`,
                `${type}-password-${start}`, `${type}-statement_type-${start}`,
                `${type}-bankStatement-${start}`, limitName.replace(currentCnt, `${start}`), sanctionLetter.replace(currentCnt, `${start}`)
            ]
            variableList.forEach(item => {
                if (start > count) {
                    const changeKey = item.replace(`${start}`, `${start - 1}`);
                    console.log(changeKey, 'changeKey')
                    reIndexVar[changeKey] = bankDocumentDetails.bankDetails[item]
                }
                delete bankDocumentDetails.bankDetails[item];
            })

        }
        let deletionList = [];
        for (let count = 1; count <= totalCnt; count++) {
            deletionList.push(`Applicant_finBitError_${count}`,
                `Applicant_finBitCallBackStatus_${count}`,
                `loanApproval_ErrReason`,
                `Applicant_finBitErrorMsg_${count}`,
                `Applicant_cartUploadStatus_${count}`,
                `Applicant_BankStmtPdf_${count}`,
                `Applicant_uploadDocumentsLogs`)
        }
        sectionpopulatore('bankDetails', reIndexVar, props);
        console.log(reIndexVar, 'reindex');
        await allProcessVarUpdateHandler(loginReg.instanceID, deletionList, true)
        if (!itemAvailabel(bankDocumentDetails)) if (!Object.values(reIndexVar).filter(Boolean).length) history.push('/bankDocumentDetails/' + headerType);

        setState(prev => ({ ...prev, isModalOpen: false }))


    }

    function renderListAccount({ bankAccount, lang }: { bankAccount: string, lang: string }) {
        let listAccountCount = new Array(totalCnt).fill(1);
        return listAccountCount.map((item: number, ind: any) => {
            const val = parseInt(ind) + 1
            const getBankStatement = customeGet(bankDocumentDetails, `bankDetails.${headerType}-bankStatement-${String(val)}.valueInfo.imageUrl`, null)
            return (
                <div className="wrapper" key={ind}>
                    <div className="NumberValue">{val}</div>
                    <div className={lang === 'Tamil' ? "letterSymbolTamil" : "letterSymbol"}>
                        <p className="text">{`${bankAccount} ${val}`} </p>
                        {getBankStatement && <span>{<SuccessTIckMark />}</span>}


                        {getBankStatement ? (
                            <div
                                className="remove"
                                onClick={() => statementDeleteHandler(val)}
                            >
                                {" "}
                                {"remove"}
                            </div>
                        ) : (
                            <div style={{ display: "none" }}>remove</div>
                        )}
                    </div>
                </div>
            )
        });
    };
    async function concludePageNextHandler() {
        if (totalCnt > currentCnt) {
            dispatch(businessDetails({ currentCnt: currentCnt + 1 }));
            // await cartApiResp({ type: headerType })
            history.push('/bankDocumentDetails/bankName/' + headerType);

        } else {
            const cartResp = await cartApiResp({ type: headerType });
            if (!cartResp) return null
            if (index === bankTypeList.length - 1) {
                bankDetailsLastPage()
                return null;
            }
            dispatch(businessDetails({
                index: index + 1,
                currentCnt: 1,
                totalCnt: 1
            }));
            history.push(`/bankDocumentDetails/${bankTypeList[index + 1]}`)
        }


    }

    function nextButtonHandler() {
        switch (pathName) {
            case `/bankDocumentDetails/${bankTypeList[index]}`:
                const bankCnt = customeGet(bankDocumentDetails, `bankDetails.${headerType}_bankCount.value.Year`, 0);
                const findIndex = !bankCnt && index !== bankTypeList.length - 1 ? index + 1 : index;
                dispatch(businessDetails({ [headerType]: bankCnt, currentCnt: 1, totalCnt: bankCnt, ...(!bankCnt && index !== bankTypeList.length - 1 && { index: index + 1 }) }))
                if (bankCnt) history.push(`/bankDocumentDetails/bankName/${bankTypeList[findIndex]}`)
                else if (index !== bankTypeList.length - 1) history.push(`/bankDocumentDetails/${bankTypeList[findIndex]}`);
                else bankDetailsLastPage()
                break;
            case `/bankDocumentDetails/bankName/${headerType}`:
                history.push(`/bankDocumentDetails/accType/${headerType}`)
                break;
            case `/bankDocumentDetails/accType/${headerType}`:
                history.push(`/bankDocumentDetails/uploadStatement/${headerType}`)
                break
            case `/bankDocumentDetails/uploadStatement/${headerType}`:
                if (isCcOrOdType && totalCnt >= currentCnt) history.push(`/bankDocumentDetails/Od-oc-sanctionLetter/${headerType}`);
                else history.push(`/bankDocumentDetails/conclude/${headerType}`)
                break;
            case `/bankDocumentDetails/Od-oc-sanctionLetter/${headerType}`:
                history.push(`/bankDocumentDetails/conclude/${headerType}`)

                break;
            case `/bankDocumentDetails/conclude/${headerType}`:
                concludePageNextHandler();
                break;
            default:
                history.push(`/bankDocumentDetails/${headerType}`)
                break;
        }
    };
    function bankDetailsRemovePage() {
        const { clickNextMachine: clickNext, clickNextCoAppBnk: coAppNext, clickbusinessBank: businessNxt, clickNxtUploadBus: multipleBankAcc } = IncomeVerificationWelcome;

        let declaredAccounts = bankDetailsConclude["declaredAccounts"].replace("X", `${totalCnt}`)
        let declaredAccount = bankDetailsConclude['declaredAccount'].replace("X", `${totalCnt}`);
        let currentFlow = headerType.includes('coApplicant') ? clickNext : headerType.includes('Applicant') ? businessNxt : coAppNext;

        return <div className="incomeVerifyContainer">
            <div
                style={{
                    marginTop: "1%",

                    width: "338px",

                    minHeight: "45vh",
                }}
            >

                {totalCnt > 1 ? <span className="bank_total_declared">{declaredAccounts}</span> : <span className="bank_total_declared">{declaredAccount}</span>}
                <br />

                <div style={{ marginTop: "50px" }}>{renderListAccount({ lang: language, ...bankDetailsConclude })}</div>


            </div>
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    'minWidth': "320px",
                    'maxWidth': '360px',
                    alignItems: "center",
                }}
            >
                {!currentFlow || totalCnt > currentCnt ? <>
                    <span className="headerOne">
                        {multipleBankAcc.replace('2', `${currentCnt + 1}`)}
                    </span>

                </> : <span className="headerOne">{currentFlow}</span>}


            </div>
        </div>

    }

    function backButtonHandler() {
        switch (pathName) {
            case `/bankDocumentDetails/${headerType}`:
                if (index > 0) {
                    let getTotalCnt = bank.bankDetails[bankTypeList[index - 1]];
                    dispatch(businessDetails({
                        index: index - 1,
                        totalCnt: getTotalCnt,
                        currentCnt: getTotalCnt
                    }))
                }
                history.goBack();
                break;
            case `/bankDocumentDetails/bankName/${headerType}`:
                if (currentCnt > 1) dispatch(businessDetails({ currentCnt: currentCnt - 1 }))
                history.goBack();
                break;
            default:
                history.goBack()
                break;
        }
    }
    const requiredFields = state.fieldVariable.filter(v => ![`${headerType}-password-${currentCnt}`, sanctionLetter].includes(v))
    const allFieldsValid = checkFormValue(customeGet(bankDocumentDetails, `bankDetails`, null), requiredFields);
    let isValidPage = checkSyncError({ fieldName: state.fieldVariable, syncError: a8GetFunction({ object: syncError, path: 'bankDetails', defValue: {} }) }) && allFieldsValid;
    if (pathName === `/bankDocumentDetails/${headerType}`) {
        console.log(bankCnt, 'bankCnt')
        if (headerType === 'Business' && bankCnt <= 0 && !customeGet(bank, 'bankDetails.Applicant', null)) isValidPage = false;
        else isValidPage = true

    }
    const uploadText = bankDetailsUpload['bankAccount'].replace("Z", `${currentCnt}`);
    let applicantBasedHeader = uploadText.replace("YYYY", `${headerType === 'Applicant' ? bankDetailOwnerGet.mainApp : headerType === 'Business' ? bankDetailOwnerGet.business : bankDetailOwnerGet.coApp + ` ${headerType && headerType.slice(-1)}`}`);
    let title;
    let titleText = languageString[getHeader[headerType]]
    const bankDetailsTxt = bankDetailsString['header'];
    if ([`/bankDocumentDetails/conclude/${headerType}`, `/bankDocumentDetails/${headerType}`].includes(pathName)) {
        title = headerType.startsWith('CoApplicant') ? titleText + ` ${headerType && headerType.slice(-1)}` : titleText;
    }
    else if ([`/bankDocumentDetails/bankName/${headerType}`, `/bankDocumentDetails/accType/${headerType}`].includes(pathName)) title = bankDetailsTxt;
    else title = applicantBasedHeader;
    if (pathName === `/bankDocumentDetails/conclude/${headerType}`) isValidPage = true;



    return (<div>
        <Header title={title} phoneICon={true} mdText={true} />

        <div className="document_container isSliderTopTrue">
            <div className="status_slider_top">
                <SliderStatus step={5} value={25} />
            </div>
            <form>
                <FormSection name="bankDetails">

                    <Switch>

                        <Route exact path='/bankDocumentDetails/:appType' render={() => bankCount('')} />
                        <Route exact path='/bankDocumentDetails/bankName/:appType' render={() => bankNameList()} />
                        <Route exact path='/bankDocumentDetails/accType/:appType' render={() => bankAccountType()} />
                        <Route exact path='/bankDocumentDetails/uploadStatement/:appType' render={() => uploadBankStatement()} />
                        <Route exact path='/bankDocumentDetails/Od-oc-sanctionLetter/:appType' render={() => uploadBankStatement()} />
                        <Route exact path='/bankDocumentDetails/conclude/:appType' render={() => bankDetailsRemovePage()} />
                    </Switch>


                </FormSection>
            </form >
        </div>
        <div className={`button_control_wraper`}>
            <div className={`back_button_wraper`}>
                {" "}
                <BackButton text={false} back={backButtonHandler} />
            </div>
            <div className={`status_slider status_slider_bottom_responsive`}>
                <SliderStatus step={5} value={25} />
            </div>
            <div className={`nextArrowBtn`} tabIndex={1}>
                <Button
                    name={nextBtn}
                    color={isValidPage ? false : true}
                    forawardArr={true}
                    appStart={nextButtonHandler}
                    loadingNextBtn={false}
                />
            </div>

            <div></div>
        </div>
        {state.isModalOpen && <ModalWindow closeModal={() => { }} spinner={<Spinner />}>
        </ModalWindow>}

    </div >
    )
}


export default reduxForm({ form: 'bankDocumentDetails', destroyOnUnmount: false })(BankDetails);