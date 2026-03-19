import React, { useState, useEffect } from "react";
import ModalWindow from "../../../Modal/Moda";
import Button from "../../Helper/Button/Button";
import Header from "../../Helper/header/Header";
import "./Acknowledgement.css";
import ExitAlertCart from "../../Helper/ExitAlertCart/ExitAlertCart";
import { acknowledgementAccept, auditLogsData } from "../../../store/actions/loginRegister";
import { connect, useDispatch, useSelector } from "react-redux";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { useLocation } from "react-router-dom";
import { useAcknowledgementTitleAndContent } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { documentUploadCustomeEventLogger } from "../../../CustomEventLogger/CustomEventLogger";
import { processVariableUpdate } from "../../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
import { message } from "antd";
import { isMobileDevice } from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import { addMobileCssStyles, adjustEventLogging } from "../../../chatBot";
import { eligibilityProcessVarUpdate, mdmMapping } from "../../../store/actions/EligibilityCheck";


interface Props {
  ackAccept: () => void;
  history: any;
}

const Acknowledgement = ({ history, ackAccept }: Props) => {
  const [ModalToggle, setModalToggle] = useState<Boolean>(false);

  const dispatch = useDispatch()

  const openModal = (): void => {
    if (ModalToggle === false) {
      setModalToggle(!ModalToggle);
    }
  };

  //page title
  let { pageTitle, pageContent, pageButton } = useAcknowledgementTitleAndContent();
  let { contentOne, contentTwo } = pageContent;
  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);

  const { loginReg: loginRegisterStore } = useSelector((state: any) => state)
  const { data, instanceID, auditLogData,selectLanguage } = loginRegisterStore


  // close modal
  const closeModal = () => {
    setModalToggle(!ModalToggle);
  };



  const getMobileNumberPage = async () => {
    ackAccept();
    // const { processVariableUpdateList: formData } = eligibilityContainer;
    // const locationVal = getFieldValues(formData, 'StartprocessGeolocation', 'JSONString');
    // locationVal.user = '';
    // console.log(formData)
    // console.log(location, 'location')
    // const mobileNumber = getFieldValues(formData, 'mobileNumber')
    // const firstHit_resp:any = await leadFirstHit({
    //   mobileNumber,
    //   appId: getFieldValues(formData, 'application_Id'),
    //   pan: getFieldValues(formData, 'panCardNumber'),
    //   empCode: '',
    //   leadLocation: locationVal

    // })


    // if (!firstHit_resp || !firstHit_resp.status) { throw new Error(firstHit_resp.message ? firstHit_resp.message : "") }
    // this.setState({ otp_verify_BtnDisabled: true, otp_verify_IcnLoding: false }, () => fieldPopulator('otpVerified', { type: "Boolean", value: true }))
    // // fieldPopulator('mobileNumber', { type: "String", value: mobile.value });
    // fieldPopulator('Applicant_firstHitResp', { type: "Json", value: JSON.stringify(firstHit_resp.data) });
    // fieldPopulator('customerType', { type: "String", value: _.get(firstHit_resp, 'data.customerStatus', '') === 'Existing' ? 'Existing' : 'New' });
    // fieldPopulator('customerMobileNoType', { type: "String", value: _.get(firstHit_resp, 'data.customerStatus', '') === 'Existing' ? 'Existing' : 'New' });
    dispatch(mdmMapping({ eligibilityPrefferedLanguage: { value: selectLanguage.valueInfo.currentLanguage, code: selectLanguage.value } }));

    // *************
    let auditLogDataResp: any = await documentUploadCustomeEventLogger('acceptAcknowledgement', data, auditLogData)
    let updatedVar = JSON.stringify({ [auditLogDataResp.eventName]: auditLogDataResp, ...auditLogData })
    let updateVar = await processVariableUpdate(instanceID, 'auditlogs', updatedVar, 'd', 'Json');


    dispatch(auditLogsData(updatedVar))
    adjustEventLogging({ eventName: 'accept_policies', eventType: 'Click',dispatch })
    if (updateVar) {
      if (location.pathname === '/acknowledgement'){
        history.push('/eligibilityCheck/reasonForLoan')
        adjustEventLogging({dispatch, eventName: 'businessreason_screen', eventType: 'Screen view' });
        dispatch(eligibilityProcessVarUpdate("customerFlowType", 'New', "String"));

      }
      // history.push("/eligibilityCheck/chooseProductType-newFlow");
      if (location.pathname === '/ExistingAcknowledgement'){
        adjustEventLogging({dispatch, eventName: 'dedupe_existingcustomer', eventType: 'Screen view' })
        history.push("/eligibilityCheck/welcomeExistingCustomer")
      } 
    } else message.info('Something went wrong try again')
  };

  useEffect(() => {
    adjustEventLogging({dispatch, eventName: 'acknowledgement_screen', eventType: 'Screen view' })

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])



  const BackToThisPage = () => {
    // history.replace("/");
    setModalToggle(!ModalToggle);
  };
  const goToHomePage = () => {
    history.replace("/");
    setModalToggle(!ModalToggle);
  };
  const mobileDevice = isMobileDevice();
  addMobileCssStyles(mobileDevice)

  return (
    <>
      <Header title={pageTitle} openModalFunc={openModal} closeBtn={true} />
      <div className="mobile_number_inline document_container   sm-mobileView iPadView">
        <div className="ack_link">
          <div className="ack_wraper">
            <span>
              {contentOne} {" "}
              <a
                href={"https://www.kinaracapital.com/digital-terms-conditions/"}
                rel="noopener noreferrer"
                target={"_blank"}
              >
                {pageContent.linkOne ? pageContent.linkOne : "Terms of Use"}
              </a>
              ,
              <a
                href={"https://www.kinaracapital.com/digital-privacy-policy/"}
                rel="noopener noreferrer"
                target={"_blank"}
              >
                {pageContent.linkTwo ? pageContent.linkTwo : "Privacy Policy"}{" "}
              </a>
              {contentTwo}

            </span>
          </div>
        </div>

        {ModalToggle ? (
          <ModalWindow closeModal={closeModal} spinner={""}>
            {
              <ExitAlertCart
                backToAckPage={BackToThisPage}
                goToHome={goToHomePage}
                topLabelOne={
                  " Are you sure you DO NOT want to continue the process?"
                }
                topLabelTwo={
                  " This process is REQUIRED to apply for a collateral-free loan from Kinara Capital."
                }
                bodyLabel={
                  "     Click the arrow below to go back and continue or click Exit to end the application."
                }
              />
            }
          </ModalWindow>
        ) : (
          ""
        )}
      </div>
      <div className="button_control_wraper loginpage_btn">
        <div className="nextArrowBtn ">
          <Button name={pageButton ? pageButton : "Accept"} appStart={getMobileNumberPage} />
        </div>
        {/* <div style={{visibility:'hidden'}}>hel</div> */}
      </div>
    </>
  );
};
const mapDispatchToProps = (dispatch: any) => {
  return {
    ackAccept: () => dispatch(acknowledgementAccept()),
  };
};

export default connect(null, mapDispatchToProps)(Acknowledgement);
