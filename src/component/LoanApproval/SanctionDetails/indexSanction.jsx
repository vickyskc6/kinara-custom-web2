import React, { useEffect, useState, useCallback } from "react";
import { withRouter } from "react-router";
import Header from "../../Helper/header/Header";
import { connect, useDispatch } from "react-redux";
import Footer from "../footer.jsx";
import "../../IncomeVerification/index.css";
import {
  getCurrentTask,
  eligibilityCheckTaskComplete, pushDataDW
} from "../../../constant/Api";
import { webLastAccessedScreen } from "../../../store/actions/loginRegister";
import "./indexLoan.css";
import { api, serviceApi } from "../../../baseUrl/baseUrl";
import { getTaskForIndexLoanApproval, insuranceStatus } from "../../../store/actions/loanApprovalActionCreator.js";
import {
  allProcessVarUpdateHandler,
  // assignTaskToFieldAgent,
  currentStageUpdate,
  formSubmitTastCompletionReq,
  // getSpokeValues,
} from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import TaskCompletionSteps from '../../Helper/TaskCompletionSteps/TaskCompletionSteps';
import { taskStatusStep } from '../../../store/actions/EligibilityCheck'
import { LoanLanguageStrings } from "../../IncomeVerification/LanguageCheck";
import { customeGet } from '../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant';
import ModalWindow from '../../../Modal/Moda';
import ExitAlertCart from '../../Helper/ExitAlertCart/ExitAlertCart';
import { rejectAppWhenDocNotHave } from '../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant';
import { Button } from "antd";
import { isBdProductAvail } from "../../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
import { MachineText } from "../../../assets/languageStrings/MachineDetails/Machine";
// import LoanAmountCardWraper from "../LoanAmountCard";
const IndexSanction = (props) => {
  const [hideButton] = useState(false);
  const [disableButton] = useState(false);
  const [loanAmount, setLoanAmount] = useState("");
  const [Tenure, setTenure] = useState("");
  const [Emi, setEmi] = useState("");
  const [InterestRate, setInterestRate] = useState("");
  const [SecurityEMI, setSecurityEMI] = useState("");
  const [SecurityEmiAmount, setSecurityEmiAmount] = useState("");
  const [ProcessingFees, setProcessingFees] = useState("");
  const [GSTonProcessing, setGSTonProcessing] = useState("");
  const [InsurancePremium, setInsurancePremium] = useState("");
  const [DocumentationCharges, setDocumentationCharges] = useState("");
  const [GSTonDocCharges, setGSTonDocCharges] = useState("");
  const [TotalDeductionAmount, setTotalDeductionAmount] = useState("");
  const [NetDisbursementAmount, setNetDisbursementAmount] = useState("");
  const [FirstEMIDate, setFirstEMIDate] = useState("");
  //first emi not there
  const [BankName, setBankName] = useState("");
  const [BranchName, setBranchName] = useState("");
  const [BankIFSCcode, setBankIFSCcode] = useState("");
  const [AccountHolderName, setAccountHolderName] = useState("");
  const [AccountNumber, setAccountNumber] = useState("");
  const [AccountType, setAccountType] = useState("");
  const [hideBack, setHideBack] = useState("")
  const [finalAccStatus, setFinalAccStatus] = useState(() => {
    return {
      data: customeGet(props, "loan.existingValues.FinalAcceptanceResponse.value", null),
      showTwoFields: false,
      selectedItem: customeGet(props, "loan.insurance", "Yes"),
      lapSelectedItem: customeGet(props, "loan.lapInsurance", "Yes")

    }
  })

  const dispatch = useDispatch();

  const flowType = customeGet(props.loan.existingValues, `customer_productType.value`, null);
  let stlFlow = flowType === 'stl' ? true : false;
  //application status complete steps

  const webLastAccess = useCallback(() => {
    if (props.loginReg) {
      let path = props.loginReg.webLast_accessed_screen;
      if (path !== props.location.pathname) {
        props.webLastAccessedScreen(props.location.pathname);
      }
    }
  }, [props]);

  const accessLastScreen = useCallback(() => {
    switch (props.location.pathname) {
      case "/indexLoanSanction":
        webLastAccess();
        setHideBack(true)
        break;
      case "/indexLoanSanctionDetails":
        webLastAccess();
        setHideBack(false)
        break;
      case "/indexLoanSanctionDetailsSummary":
        webLastAccess();
        setHideBack(false)
        break;
      case "/indexLoanAccept":
        webLastAccess();
        setHideBack(false)
        break;
      case "/indexLoanDispurse":
        webLastAccess();
        setHideBack(false)
        break;
      default:
        return null;
    }
  }, [props.location.pathname, webLastAccess])
  useEffect(() => {

    accessLastScreen();
    if (props.loan.existingValues !== undefined) {
      if (props.loan.existingValues.FinalAcceptanceResponse) {
      }
      if (props.loan.existingValues.BankName !== undefined) {
        setBankName(props.loan.existingValues.BankName.value);
      }

      if (props.loan.existingValues.BranchName !== undefined) {
        setBranchName(props.loan.existingValues.BranchName.value);
      }

      if (props.loan.existingValues.BankIFSCcode !== undefined) {
        setBankIFSCcode(props.loan.existingValues.BankIFSCcode.value);
      }

      if (props.loan.existingValues.AccountHolderName !== undefined) {
        setAccountHolderName(props.loan.existingValues.AccountHolderName.value);
      }

      if (props.loan.existingValues.AccountNumber !== undefined) {
        setAccountNumber(props.loan.existingValues.AccountNumber.value);
      }

      if (props.loan.existingValues.AccountType !== undefined) {
        setAccountType(props.loan.existingValues.AccountType.value);
      }

      if (props.loan.existingValues.TotalLoanAmount !== undefined) {
        setLoanAmount(props.loan.existingValues.TotalLoanAmount.value);
      }
      if (props.loan.existingValues.Tenure !== undefined) {
        setTenure(props.loan.existingValues.Tenure.value);
      }
      if (props.loan.existingValues.KinaraEMI !== undefined) {
        setEmi(props.loan.existingValues.KinaraEMI.value);
      }
      if (props.loan.existingValues.InterestRate !== undefined) {
        setInterestRate(props.loan.existingValues.InterestRate.value);
      }
      if (props.loan.existingValues.SecurityEMI !== undefined) {
        setSecurityEMI(props.loan.existingValues.SecurityEMI.value);
        setSecurityEmiAmount(props.loan.existingValues.SecurityEMIAmount.value)
      }

      if (props.loan.existingValues.ProcessingFees !== undefined) {
        setProcessingFees(props.loan.existingValues.ProcessingFees.value);
      }

      if (props.loan.existingValues.GSTonProcessing !== undefined) {
        setGSTonProcessing(props.loan.existingValues.GSTonProcessing.value);
      }
      if (props.loan.existingValues.InsurancePremium !== undefined) {
        setInsurancePremium(props.loan.existingValues.InsurancePremium.value);
      }
      if (props.loan.existingValues.DocumentationCharges !== undefined) {
        setDocumentationCharges(
          props.loan.existingValues.DocumentationCharges.value
        );
      }
      if (props.loan.existingValues.GSTonDocCharges !== undefined) {
        setGSTonDocCharges(props.loan.existingValues.GSTonDocCharges.value);
      }
      if (props.loan.existingValues.TotalDeductionAmount !== undefined) {
        setTotalDeductionAmount(
          props.loan.existingValues.TotalDeductionAmount.value
        );
      }
      if (props.loan.existingValues.NetDisbursementAmount !== undefined) {
        setNetDisbursementAmount(
          props.loan.existingValues.NetDisbursementAmount.value
        );
      }
      if (props.loan.existingValues.FirstEMIDate !== undefined) {
        setFirstEMIDate(props.loan.existingValues.FirstEMIDate.value);
      }
    }
  }, [props.loan, accessLastScreen]);





  const fomrSubmitHandler = async (data, type, business, process) => {
    if (props.loginReg !== undefined) {
      let submitFormResp = await formSubmitTastCompletionReq(
        data,
        type,
        business,
        process
      );
      if (submitFormResp) {
        currentStageUpdate(props.loginReg.setInstanceIdFromLink, "");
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
  const gotoNextPage = async () => {

    switch (props.location.pathname) {
      case "/indexLoanSanction":
        props.history.push("/indexLoanSanctionDetails");
        break;
      case "/indexLoanSanctionDetails":
        if (props.loginReg !== undefined) {
          let getTask = await api.get(
            getCurrentTask(props.loginReg.setInstanceIdFromLink)
          );

          if (getTask.status === 200) {
            props.getTaskForIndexLoanApproval(getTask.data);
          }
        }
        const response = await updateVariable()
        if (response) props.history.push("/indexLoanSanctionDetailsSummary");
        break;
      case "/indexLoanSanctionDetailsSummary":
        props.history.push("/indexLoanAccept");
        break;
      case "/indexLoanAccept":
        props.history.push("/indexLoanDispurse");

        break;
      case "/indexLoanDispurse":

        if (props.loginReg !== undefined) {
          if (props.loginReg.getTaskForIndexLoanApproval !== "") {
            //form complete not integrated
            if (props.loan.getTaskForIndexLoanApproval && props.loan.getTaskForIndexLoanApproval.id !== "" && props.loan.getTaskForIndexLoanApproval.taskDefinitionKey === "CustomerFinalApproval") {
              const hypothicateStock = customeGet(props.loan.existingValues, `willingToHypothecateStocks.value`, null)
              const purpose = customeGet(props.loan.existingValues, `loanPurpose.value`, null)
              if (customeGet(props.loan.existingValues, `No_Machine_Available_for_Hypothecation.value`, null) > 0 && customeGet(props.loan.existingValues, 'businessType.value', null) === 'BT001') return props.history.push(`/machineryDetails`);
              if (hypothicateStock && hypothicateStock.toLowerCase() === 'yes') return props.history.push(`/machineryDetails/stock`);
              if (purpose === "Machine Purchase" && flowType === 'apl') {
                dispatch(webLastAccessedScreen('/machineryDetails/assetPurchaseDetails'))
                return props.history.push('/machineryDetails/assetPurchaseDetails')
              }



              const resp = await await fomrSubmitHandler(
                props.loan.getTaskForIndexLoanApproval.id,
                eligibilityCheckTaskComplete.taskcomplete,
                props.loan.existingValues.eligibile_BusinessName.value,
                "eligibile_BusinessName"
              );
              if (resp) props.history.push("/applicationStatusStep")


              // props.history.push("/applicationStatusStep");

            } else {
              // props.history.push("/applicationStatusStep");

            }


          }
        }
        break;
      case '/applicationStatusStep':

        dispatch(taskStatusStep("stepFour", { value: 1, data: new Date().toLocaleString(), }));
        props.history.push('/applicationStatusComplete')

        break;
      case '/applicationStatusComplete':
        props.history.push("/applicationComplete");

        break;
      default:
        return null;
    }
  };


  const gotoPreviousPage = () => {
    props.history.goBack();
    // switch (props.location.pathname) {
    //   case "/indexLoanSanction":
    //     break;
    //   case "/indexLoanSanctionDetails":
    //     props.history.goBack();
    //     break;
    //   case "/indexLoanSanctionDetailsSummary":
    //     props.history.goBack();
    //     break;
    //   case "/indexLoanAccept":
    //     props.history.goBack();
    //     break;
    //   case "/indexLoanDispurse":
    //     props.history.goBack();
    //     break;
    //   default:
    //     return null;
    // }
  };
  const numberRupee = (num) => {
    let value = num;
    let rupee = value.toLocaleString("en-IN");

    return rupee;
  };
  const selectedlanguage = customeGet(props, 'loginReg.selectLanguage.valueInfo.currentLanguage', 'English')
  let language = LoanLanguageStrings(selectedlanguage);
  let machineStr = MachineText[selectedlanguage]
  LoanLanguageStrings(selectedlanguage);

  let header;
  if (props.location.pathname === "/indexLoanDispurse") header = language["loanDisbursementHeader"];
  else if (['/applicationStatusStep','/applicationStatusComplete'].includes(props.location.pathname)) header = language["progressUpdate"];
  else header = language["loanSanctionHeader"]


  const finalAcceptance = customeGet(props.loan, 'existingValues.FinalAcceptanceResponse.value.data', null);
  async function updateVariable() {
    if (finalAcceptance) {
      const strInfo = { valueInfo: {}, type: "string" }
      const payload = {
        TotalForeclosureCharges: { value: finalAcceptance.total_foreclosure_charges, ...strInfo },
        TotalForeclosureDeductions: { value: finalAcceptance.total_foreclosure_deductions, ...strInfo },
        TotalForeclosurePos: { value: finalAcceptance.total_foreclosure_pos, ...strInfo },
        TotalBpiAmount: { value: finalAcceptance?.bpi, ...strInfo },
      }

      const resp = await allProcessVarUpdateHandler(customeGet(props, 'loan.getTaskForIndexLoanApproval.processInstanceId', ''), payload);
      serviceApi.post(pushDataDW, { ...props.loan.processVariableUpdateList, ...props.loan.existingValues });
      return resp;
    }
    return true;
  }

  function yesOrNoData(params) {
    const typeOfFLow = params === 'fireInsurance' ? 'fireInsurance' : 'insurance';
    const styleObj = {
      gap: '1em',
      display: 'flex',
      flexDirection: 'column',

    }
    // yesNoData 
    const { data } = finalAccStatus
    function updateState(status) {
      setFinalAccStatus((pre) => ({
        ...pre,
        ...(typeOfFLow !== 'fireInsurance' ? { selectedItem: status } : { lapSelectedItem: status })
      }))
      const { selectedItem, lapSelectedItem } = finalAccStatus;
      dispatch(insuranceStatus({
        insurance: selectedItem,
        lapInsurance: lapSelectedItem,
      }))
    };
    const btnStyle = {
      minWidth: '175px',
      maxWidth: '250px'
    }
    const popupStyle = {
      color: "tomato",
      marginTop: '-10px'
    }
    const { selectedItem, lapSelectedItem } = finalAccStatus;
    const getCurrentType = typeOfFLow !== 'fireInsurance' ? selectedItem : lapSelectedItem;
    const kotakPremium = customeGet(data, 'data.insurance_premium', 0)
    // const fireInsuranceChare = customeGet(data, 'data.fire_insurance_charges', 0)
    // const fireInsuranceChareWithGst = customeGet(data, 'data.fire_insurance_charges_with_gst', 0)
    const insuranceWithGst = customeGet(data, 'data.insurance_premium_with_gst', 0);
    const [textOne, textTwo] =  typeOfFLow !== 'fireInsurance' ?  [kotakPremium, insuranceWithGst]:['s','h'] /* : [fireInsuranceChare, fireInsuranceChareWithGst]; */
    const [lngOne, lngTwo, lngThree, popup] = typeOfFLow !== 'fireInsurance' ? ["optInsurance", 'kotakLifeIns', 'gstPremium', 'insuranceErrMsg']: ['doYouWantFireIns', 'sbiFireInsurance', 'fireInsuranceWithGst', "fireInsuranceErrMsg"];
    const popupTxt = language[popup] + " " + customeGet(data, `data.${typeOfFLow === 'fireInsurance' ? "fire_insurance_premium_others_1" : 'insurance_premium_others'}`, 0)
   
    return (<div style={styleObj}>
      <span className="sanction_second_text">{language[lngOne]}</span>
      <Button style={btnStyle} type={getCurrentType === 'Yes' ? 'primary' : "ghost"} shape="round" size="large" onClick={() => updateState('Yes')}>Yes</Button>
      <Button style={btnStyle} type={getCurrentType === 'No' ? 'primary' : "ghost"} shape="round" size="large" onClick={() => updateState('No')}>No</Button>
      {getCurrentType === 'Yes' && <>
        <span className="sanction_second_text">{language[lngTwo]}</span>
        <span className="sanction_text"> {`₹ ${textOne}`}</span>
        <span className="sanction_second_text">{language[lngThree]}</span>
        {/* popup */}

        <span className="sanction_text"> {`₹ ${textTwo}`}</span>
        <small style={popupStyle}>{popupTxt}</small>

      </>
      }

      {getCurrentType === 'No' && modal(typeOfFLow)}
    </div >)

  }

  async function rejectTheApplication(params, flowName) {

    if (params.toLowerCase() === 'no') {
      const localStateName = flowName === 'fireInsurance' ? 'lapSelectedItem' : 'selectedItem';
      const reduxStateName = flowName === 'fireInsurance' ? 'lapInsurance' : 'insurance';

      const { selectedItem, lapSelectedItem } = finalAccStatus;
      setFinalAccStatus((pre) => ({
        ...pre,
        [localStateName]: 'Yes'
      }))
      await dispatch(insuranceStatus({
        insurance: selectedItem,
        lapInsurance: lapSelectedItem,
        [reduxStateName]: 'Yes'
      }))

    } else {
      // setapiLoading(true);

      const businessName = customeGet(props, "loan.existingValues.eligibile_BusinessName.value", null);
      const reason = 'Insurance opted out'
      const response = await rejectAppWhenDocNotHave('otherReason', reason, "Customer Final Acceptance", props.loginReg, businessName, props.history,)
      if (response) {
        props.history.replace('/applicationRejected')
      };
      return;
    }
  }

  function modal(flowName) {
    const lngStr = flowName === 'fireInsurance' ? 'fireInsuranceModal' : 'optInsuranceModal'
    // 
    return (
      <ModalWindow closeModal={() => { }} spinner={""}>
        <ExitAlertCart
          backToAckPage={() => rejectTheApplication('No', flowName)}
          goToHome={() => rejectTheApplication('Yes', flowName)}
          topLabelTwo={language[lngStr]}
          topLabelOne={'Insurance Reject'}
          bodyLabel={''}
          exitBtnTxt={'Ok'}
        />

      </ModalWindow>
    )
  }


  // Total Deduction Amount
  const isBdFlow = isBdProductAvail(props.loan.existingValues);
  const sanctionAmountString = isBdFlow ? machineStr['billDiscountingFlow']['customerApproval'].limitAmount : language["totalLoanAmount"];
  const hidefooter = props.location.pathname === "/indexLoanSanctionDetails" && isBdFlow ? true : false;
  // let invoiceData = a8GetFunction({ object: props.loan.existingValues, path: 'bdInvLoanApprovalCharges.value', defValue: {} });
  // let limitAmt = a8GetFunction({ object: props.loan.existingValues, path: 'TotalLoanAmount.value', defValue: {} });
  // let disbursementAmt = a8GetFunction({ object: props.loan.existingValues, path: 'NetDisbursementAmount.value', defValue: {} });
  // let deductionAmt = a8GetFunction({ object: props.loan.existingValues, path: 'TotalDeductionAmount.value', defValue: {} });
  // let tenure = a8GetFunction({ object: props.loan.existingValues, path: 'Tenure.value', defValue: {} });
  // let interestRate = a8GetFunction({ object: props.loan.existingValues, path: 'InterestRate.value', defValue: {} });
  if (hidefooter) header = machineStr['billDiscountingFlow'].approveLoanDetails;
  // const hervikasFlag = a8GetFunction({ object: props.loan, path: 'herVikasValues.hervikas_flag', defValue: 'false' }).toLowerCase() === 'false';
  return (
    <div>
      <Header title={header} phoneICon={true} />

      {/* {isBdFlow && hidefooter && <LoanAmountCardWraper
        limitAmt={limitAmt}
        disbursementAmt={disbursementAmt}
        deductionAmt={deductionAmt}
        tenure={tenure}
        interestRate={interestRate}
        data={invoiceData}
        acceptLoan={gotoNextPage}
        rejectLoan={() => { }}
        hervikasFlag={hervikasFlag}
      />} */}

      {hidefooter ? null : <div className="document_container isSliderTopTrue">
        {(props.location.pathname === '/applicationStatusStep' || props.location.pathname === '/applicationStatusComplete') &&
          <div className='document_container' style={{ marginLeft: '15%' }}>
            <TaskCompletionSteps />
          </div>

        }
        <div className="sanctionContainer">

          {props.location.pathname === "/indexLoanSanction" && (
            <div className="loan">
              <div className="loan_inside">
                <span className="sanction_text">{language['loanSanctionHeader']}</span>

                <span className="sanction_second_text">{sanctionAmountString}</span>
                <span className="sanction_text">
                  {loanAmount !== ""
                    ? `₹ ${numberRupee(Math.round(loanAmount))}`
                    : ""}
                </span>

                <span className="sanction_second_text">{language["intrestRate"]}</span>

                <span className="sanction_text">
                  {" "}
                  {InterestRate !== "" ? `${InterestRate} %` : ""}
                </span>
                <span className="sanction_second_text">{language['tenure']}:</span>
                <span className="sanction_text">{Tenure}</span>
                <span className="sanction_second_text">{language['approxEmi']}</span>
                <span className="sanction_text">
                  {Emi !== "" ? `₹ ${numberRupee(Math.round(Emi))}` : ""}
                </span>
              </div>
              {/* <div className="loan_second_inside"> */}

              {/* </div> */}
            </div>
          )}

          {props.location.pathname === "/indexLoanSanctionDetails" && (
            <div className="loan">
              <div className="loan_Details_inside">
                <span className="sanction_text">{language["deduction"]}</span>

                {!stlFlow && <>
                  <span className="sanction_second_text">{'Instalment Service' || language["SecurityEMI"]}</span>
                  <span className="sanction_text"> {SecurityEMI}</span>
                </>
                }

                <span className="sanction_second_text">{'Instalment Service Amount' || language.secutryDep}</span>
                <span className="sanction_text"> {`₹ ${SecurityEmiAmount}`}</span>

                <span className="sanction_second_text">{language["ProcessingFees"]}</span>
                <span className="sanction_text">{`₹ ${ProcessingFees}`}</span>

                <span className="sanction_second_text">{language["GSTonProcessing"]}</span>
                <span className="sanction_text"> {`₹ ${GSTonProcessing}`}</span>
              </div>
              {!stlFlow ? <>
                <div className="loan_second_inside">
                  {yesOrNoData()}
                  {/* {flowType === 'lap' ? yesOrNoData('fireInsurance') : ''} */}
                </div>
              </> : <div className="loan_second_inside">

                <span className="sanction_second_text">{language["kotakLifeIns"]}</span>
                <span className="sanction_text"> {`₹ ${0}`}</span>
                <span className="sanction_second_text">{language["gstPremium"]}</span>
                <span className="sanction_text"> {`₹ ${0}`}</span>
              </div>
              }
              <div className="loan_second_inside">
                {!stlFlow && <><span className="sanction_second_text">{language["InsurancePremium"]}:</span>
                  <span className="sanction_text"> {`₹ ${InsurancePremium}`}</span></>}
                <span className="sanction_second_text"> {language["DocumentationCharges"]} </span>
                <span className="sanction_text">{" "}   {`₹ ${DocumentationCharges}`} </span>
                <span className="sanction_second_text">{language["GSTonDocumentationCharges"]}</span>
                <span className="sanction_text"> {`₹ ${GSTonDocCharges}`}</span>
                <span className="sanction_second_text">{'Total Foreclosure Charges'}</span>
                <span className="sanction_text"> {finalAcceptance ? `₹ ${finalAcceptance.total_foreclosure_charges}` : ''}</span>
                <span className="sanction_second_text">{'Total Deductions'}</span>
                <span className="sanction_text"> {finalAcceptance ? `₹ ${finalAcceptance?.total_deductions}` : ''}</span>
                <span className="sanction_second_text">{'BPI Amount'}</span>
                <span className="sanction_text"> {finalAcceptance ? `₹ ${finalAcceptance?.bpi}` : ''}</span>
              </div>
            </div>
          )}
          {props.location.pathname === "/indexLoanSanctionDetailsSummary" && (
            <div className="loan">
              <div className="loan_inside">
                <span className="sanction_text">{language["LoanSanctionSummary"]}</span>
                <span className="sanction_second_text">
                  {language["TotalDeductionAmount"]}
                </span>
                <span className="sanction_text">   {" "}   {`₹ ${TotalDeductionAmount}`} </span>
                <span className="sanction_second_text"> {language["NetDisbursementAmount"]}</span>
                <span className="sanction_text">   {" "}   {`₹ ${NetDisbursementAmount}`} </span>
                {!isBdFlow && <><span className="sanction_second_text"> {language["noteEmi"]}:</span>
                  <span className="sanction_text">{FirstEMIDate}</span>
                  <span className="sanction_second_text">{language["firstEmiAmount"]}:</span>
                  <span className="sanction_text">  {" "}  {Emi !== "" ? `₹ ${numberRupee(Emi)}` : ""}</span></>}
              </div>
            </div>
          )}
          {props.location.pathname === "/indexLoanAccept" && (
            <div className="loan">
              <div className="loan_inside">
                <span className="sanction_Accept_text">{language['acceptance']}</span>
                <br />
                {!stlFlow && <span className="sanction_Accept_text_2">
                  {language["acceptPointOne"]}
                </span>}
                <br />
                <span className="sanction_Accept_text_2">
                  {language["acceptPointTwo"].replaceAll(stlFlow ? '(ii)' : '(i)', stlFlow ? '(i)' : '(ii)')}
                </span>
              </div>
            </div>
          )}
          {props.location.pathname === "/indexLoanDispurse" && (
            <div className="loan">
              <div className="loan_inside">
                <span className="sanction_Accept_text">
                  {language["approvedDisburse"]}
                </span>
                <br />

                <span className="sanction_second_text">{language["bankName"]}</span>
                <span className="sanction_text">{BankName}</span>

                <span className="sanction_second_text">{language["branchName"]}</span>
                <span className="sanction_text">{BranchName}</span>

                <span className="sanction_second_text">{language["accountNo"]}</span>
                <span className="sanction_text">{AccountNumber}</span>

                <span className="sanction_second_text">{language["accountHolder"]}</span>
                <span className="sanction_text">{AccountHolderName}</span>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "300px",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <span className="sanction_second_text">{language["accountType"]}</span>
                    <br />
                    <span className="sanction_text">{AccountType}</span>
                  </div>

                  <div>
                    <span className="sanction_second_text">{language["ifscCode"]}</span>
                    <br />
                    <span className="sanction_text">{BankIFSCcode}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>}

      {hidefooter ? null : <div className="hell nomineeFfooter">
        <Footer
          hideBack={hideBack}
          hideButton={hideButton}
          disableButton={disableButton}
          gotoNextPage={gotoNextPage}
          gotoPreviousPage={gotoPreviousPage}
          footerValue={10}
        />
      </div>}
    </div >
  );
};

const mapStateToProps = (state) => {
  return {
    loan: state.loan,
    loginReg: state.loginReg,
    containerState: state.eligibilityContainer,

  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    getTaskForIndexLoanApproval: (data) =>
      dispatch(getTaskForIndexLoanApproval(data)),
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
  };
};

export default withRouter(
  connect(mapStateToProps, mapDispatchToProps)(IndexSanction)
);
