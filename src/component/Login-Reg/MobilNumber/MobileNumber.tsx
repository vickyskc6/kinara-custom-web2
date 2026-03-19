import React, { useState, useEffect } from "react";
import Mobile from "../../Helper/mobile/Mobile";
import Header from "../../Helper/header/Header";
import "./Mobile.css";
import Button from "../../Helper/Button/Button";
import { getOtp } from "../../../constant/Api";
import { isStaging, serviceApi } from "../../../baseUrl/baseUrl";
import { useDispatch, useSelector } from "react-redux";

import { validateMobile } from "../../Helper/form/Validation/Validate";
import { message } from "antd";
import { useLoginRegPage } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { useHistory } from "react-router-dom";
import { isMobileDevice } from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import { addMobileCssStyles, adjustEventLogging } from "../../../chatBot";
import { eligibilityProcessVarUpdate, resetEligibilityStateValue } from "../../../store/actions/EligibilityCheck";
import { adjustEventLogAction, kinaraQueryString, mobileNumberGet, resetLoginState, selectLanguage, starTaskData, startInstanceId } from "../../../store/actions/loginRegister";
import { reset } from "redux-form";

// import { connect } from 'react-redux'
interface Props {
  history: any;
  mblNumber: any;
  selectLang: any;
  kinaraQueryString: any;
  location: any;
}

const MobileNumber = ({ mblNumber, selectLang, location }: Props) => {
  //get otp button enable disable
  const [EnableGetOptButton, setEnableGetOptButton] = useState<boolean>(true);
  const dispatch = useDispatch()

  // mobile number update state
  const stateObj = useSelector((state: any) => {
    return {
      mobileNumber: state.loginReg.mobileNumber,
      selectLanguage: state.loginReg.selectLanguage,
      campaign: state.loginReg.campaign,
      adjustEventLogs: state.loginReg.adjustEventLogs,
      isExistingMobileNumber: state.loginReg.isExistingMobileNumber,
      processVariableUpdateList: state.eligibilityContainer.processVariableUpdateList,

    }
  }
  )

  const {
    mobileNumber,
    selectLanguage: languageVal,
    campaign,
    adjustEventLogs,
    processVariableUpdateList,
    isExistingMobileNumber

  } = JSON.parse(JSON.stringify(stateObj))

  //disable get opt 
  const [loadingBtn, setloadingBtn] = useState(false)

  const [processInstanceIdFromLoanDecisionLink, setId] = useState<string | any>("");

  const mobileDevice = isMobileDevice();
  addMobileCssStyles(mobileDevice)



  let history = useHistory();
  // captchaHanlder()

  useEffect(() => {

    const params = new URLSearchParams(location.search);

    if (params.get("proccessInstanceId") !== undefined) {

      const idFromLink = params.get("proccessInstanceId");
      setId(idFromLink);
    }
    adjustEventLogging({ eventName: 'mobile_no_screen', eventType: 'Screen view', dispatch })


    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  let { pageTitle, values, mobileNumberLabel: { labelOne, labelTwo, sendOtp: sendOtpButtonString }, } = useLoginRegPage();


  // get otp and tick mark buttons enable and disables
  useEffect(() => {

    if (validateMobile(mobileNumber)) {
      setEnableGetOptButton(true);
      window.scroll({ top: 0, left: 0, behavior: "smooth", });
    } else if (!validateMobile(mobileNumber)) setEnableGetOptButton(false);

  }, [mobileNumber])






  async function clearLocalStore(mobile: number | string) {
    dispatch(startInstanceId(''))
    dispatch(starTaskData(''))
    if (isExistingMobileNumber && String(mobile) !== String(isExistingMobileNumber)) {
      const _selectLanguage = languageVal
      const _campaign = campaign
      const _adjustEventLogs = adjustEventLogs
      const _processVariableUpdateList = processVariableUpdateList

      // eligibilityPrefferedLanguage
      // mobileNumber
      // campaign

      const resetForm = [
        'eligibilityCheck', 'mainApplicant', 'machineAndPropertyDetails', 'BusinessDetails',
        'machines', 'CommonForMainAndCoAppAndBusiness', 'mainCoEmail', 'bankDetails', 'employeeCounts',
        'property', 'coApplicant', 'GstDetails', 'GstUserDetails', 'GstOtpDetails', 'GstUploader',
        'changeLoanAmount', 'nomineeDetails'
      ].forEach(element => {
        dispatch(reset(element))
      });
      console.log(resetForm, 'resetForm')
      dispatch(resetLoginState());
      dispatch(resetEligibilityStateValue('allValues'));
      dispatch(selectLanguage(_selectLanguage));
      dispatch(eligibilityProcessVarUpdate('', {
        mobileNumber: _processVariableUpdateList.mobileNumber,
        campaign: _processVariableUpdateList.campaign,
        eligibilityPrefferedLanguage: _processVariableUpdateList.eligibilityPrefferedLanguage

      }, ''))
      dispatch(kinaraQueryString(_campaign.value))
      dispatch(adjustEventLogAction(_adjustEventLogs))
      dispatch(mobileNumberGet({ value: mobile, type: "number", valueInfo: {} }));
      localStorage.removeItem('token')
      localStorage.setItem('token', '')

      return 'cleared'

    }

  }


  //get otp functionality
  const getOptHandler = async () => {
    await clearLocalStore(mobileNumber.value)
    if (isStaging) return history.push({ pathname: "/enter-otp", });
    setloadingBtn(true)
    try {
      if (!validateMobile(mobileNumber.value)) {
        let number = parseInt(mobileNumber.value);
        console.log(mobileNumber.value);
        if (number + '' === '9999999999') return history.push({ pathname: "/enter-otp", });
        let response = await serviceApi({
          method: "post",
          url: `${getOtp}`,
          data: { mobile: `${number}` },
        });
        adjustEventLogging({ eventName: 'get_otp', eventType: 'Click', dispatch })
        if (response && response.data.status) {
          if (processInstanceIdFromLoanDecisionLink !== null) {
            history.push({
              pathname: `/enter-otp?proccessInstanceId=${processInstanceIdFromLoanDecisionLink} `,
              state: {
                instanceId: processInstanceIdFromLoanDecisionLink,
              },
            });
          } else history.push({ pathname: "/enter-otp", });

          setloadingBtn(false)
        } else message.info(response.data.message)
      }
    } catch (error) {
      setloadingBtn(false)
      if (error.message === "Network Error" && !navigator.onLine) message.warning("please check your internet connection");
      else message.warning("Something went wrong. Please try again later")

    }
  };
  return (
    <>
      <Header title={pageTitle ? pageTitle : "Register/Login"} closeBtn={true} />
      <div className="flex-container">
        {/* document_container */}
        <div className="mobile_number_inline document_container ">
          {/* */}
          <div className="mobile_center md-Mobile-height sm-mobileView">
            <div className="mbl_mobileNumber">
              <p style={{ marginBottom: "0", maxWidth: '320px' }}>{labelOne}</p>
              <h2 style={{ width: '265px' }}>{labelTwo}</h2>
              <span className='mobileIputSpn'>
                <Mobile />
              </span>

            </div>
          </div>
        </div>
        <div className="button_control_wraper loginpage_btn mblBtnControl">
          <div className="nextArrowBtn " >
            <Button
              name={sendOtpButtonString}
              color={EnableGetOptButton}
              loadingNextBtn={loadingBtn}
              appStart={getOptHandler}
              smallText={values === "Kannada" ? true : false}
            />
          </div>
        </div>
      </div>
    </>
  );
};
export default MobileNumber
