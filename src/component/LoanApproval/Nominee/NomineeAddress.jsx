import React, { useEffect, useState } from "react";
import { withRouter } from "react-router";
import Header from "../../Helper/header/Header";
import { reduxForm, Field, FormSection, getFormValues } from "redux-form";
import { TextBox, DashedInputField } from "../../Helper/form/antdRf/antdRF";
import { connect } from "react-redux";
import { required, minLength2, minLength4, minLength6 } from "../../Helper/form/Validation/Validate";
import { webLastAccessedScreen } from "../../../store/actions/loginRegister";
import {
  allProcessVarUpdateHandler, currentStageUpdate,
  formSubmitTastCompletionReq,
} from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import "../../IncomeVerification/index.css";
import IncomeVerificationFooter from "../../IncomeVerification/IncomeVerificationFooter";
import { getLocalityHandler } from "../../../customeHooks/getLocalityBasedOnPinCode/getLocalityBasedOnPinCard";
import { countryCode } from '../../Helper/stateCodeConverter/stateCodeConverter'
import "./indexNominee.css";
import {
  eligibilityCheckTaskComplete,pushDataDW
  // eligibilityCheckTaskCompleteUrl,
} from "../../../constant/Api";
import { serviceApi} from '../../../baseUrl/baseUrl';
import Modal from "react-modal";
import { LoanLanguageStrings } from "../../IncomeVerification/LanguageCheck";
import spinner from "../../../assets/images/loading.gif";

const NomineeAddress = (props) => {
  const [disableButton, setDisableButton] = useState(true);
  const [hideButton] = useState(false);
  const [CurretnLocality, setCurretnLocality] = useState([]);
  const [openLoadModal, setIsopenLoadModal] = useState(false);

  useEffect(() => {
    if (props.loginReg) {
      let path = props.loginReg.webLast_accessed_screen;
      if (path !== props.location.pathname) {
        props.webLastAccessedScreen(props.location.pathname);
      }
    }

    if (props.nomineeFillDetails !== undefined) {
      if (props.nomineeFillDetails.nomineeDetails !== undefined) {
        if (
          props.nomineeFillDetails.nomineeDetails.Nominee_DoorNo !== undefined &&
          props.nomineeFillDetails.nomineeDetails.Nominee_Add1 !== undefined &&
          props.nomineeFillDetails.nomineeDetails.Nominee_Add2 !== undefined &&
          props.nomineeFillDetails.nomineeDetails.Nominee_Landmark !== undefined &&
          props.nomineeFillDetails.nomineeDetails.Nominee_pincode !== undefined
        ) {
          if (
            props.nomineeFillDetails.nomineeDetails.Nominee_DoorNo.value !== "" &&
            props.nomineeFillDetails.nomineeDetails.Nominee_Add1.value !== "" &&
            props.nomineeFillDetails.nomineeDetails.Nominee_Add2.value !== "" &&
            props.nomineeFillDetails.nomineeDetails.Nominee_Landmark.value !== "" &&
            props.nomineeFillDetails.nomineeDetails.Nominee_pincode.value !== "" &&
            props.nomineeFillDetails.nomineeDetails.Nominee_pincode.value.toString().length === 6 && disableButton 
          ) {
            setDisableButton(false);
          } else if(!disableButton) {
            setDisableButton(true);
          }
        }
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props]);

  useEffect(() => {
    if (props.nomineeFillDetails !== undefined) {
      if (props.nomineeFillDetails.nomineeDetails !== undefined) {
        if (props.nomineeFillDetails.nomineeDetails.Nominee_pincode !== undefined) {
          if (props.nomineeFillDetails.nomineeDetails.Nominee_pincode.value.length === 6) {
            const getLocality = async () => {
              let pincode = props.nomineeFillDetails.nomineeDetails.Nominee_pincode.value;
              let response = await getLocalityHandler(pincode);
              if (response !== false) {
                setCurretnLocality(response);
                console.log(response);
              } else {
                setCurretnLocality([]);
              }
            };
            if(!disableButton && !CurretnLocality.length)getLocality();
          }else if(CurretnLocality.length) setCurretnLocality([])
        }
      }
    }
  }, [props.nomineeFillDetails,disableButton,CurretnLocality]);


  const fomrSubmitHandler = async (data, type, business, process) => {

    if (props.loginReg !== undefined) {

      let submitFormResp = await formSubmitTastCompletionReq(data, type, business, process);
      if (submitFormResp) {
        currentStageUpdate(props.loginReg.setInstanceIdFromLink, "");

      } else if (!submitFormResp) {
        //eligibility success and spoke value failed cased
        // setModalOpenHandler(false);
        // history.push(`${path}/kycOnProgress`);
      }
    }

  }



  const gotoNextPage = async () => {
    let data = {};
    switch (props.location.pathname) {
      case "/nomineeAddress":
        if (props.nomineeFillDetails !== undefined) {
          if (props.nomineeFillDetails.nomineeDetails !== undefined) {
            setIsopenLoadModal(true);
            data = {
              Nominee: props.nomineeFillDetails.nomineeDetails.nominee_type,
              NomineeName: props.nomineeFillDetails.nomineeDetails.Nominee_name,
              DOBNominee: {
                type: "String",
                value: new Date(
                  props.nomineeFillDetails.nomineeDetails.Nominee_Dob.value.replace(
                    /(\d\d)(\d\d)(\d\d\d\d)/g,
                    "$2/$1/$3"
                  )
                ).toISOString(),
                valueInfo: {},
              },
              nomineeDoorNoorBuilding: props.nomineeFillDetails.nomineeDetails.Nominee_DoorNo,
              nomineeAddressLine1: props.nomineeFillDetails.nomineeDetails.Nominee_Add1,
              nomineeAddressLine2: props.nomineeFillDetails.nomineeDetails.Nominee_Add2,
              nomineeLandmark: props.nomineeFillDetails.nomineeDetails.Nominee_Landmark,
              nomineePincode: props.nomineeFillDetails.nomineeDetails.Nominee_pincode,
              nomineeState: {
                type: "String",
                value: countryCode(CurretnLocality[0].state),
              },
              nomineeDistrict: {
                type: "String",
                value: CurretnLocality[0].district,
              },
              nomineeCity: {
                type: "String",
                value: CurretnLocality[0].division,
              },
            };
          }
          const allUpdated = await allProcessVarUpdateHandler(props.loginReg.setInstanceIdFromLink, data);
          serviceApi.post(pushDataDW, { ...data,...props.loan.processVariableUpdateList,...props.loan.existingValues });
          if (allUpdated === true) {
            setIsopenLoadModal(false);

            if (props.loan.existingValues.hasOwnProperty('CoApp_Family_otherIdProof') && props.loan.existingValues.CoApp_Family_otherIdProof.value) { props.history.push('/formsixty'); return ''; }
            // const coAppUdyogAdhar = props.loan.existingValues.Applicant_UdyogAaadhaar &&props.loan.existingValues.Applicant_UdyogAaadhaarNo?true:false;
            if (props.loan.existingValues.Applicant_udhyogRegAvailable.value === 'NO' && 12 > 22) { // udyog is mandatory that's why i return this statement as false
              props.history.push({
                pathname: "/nomineeAdhaar",
                from: "/nomineeAddress",
              });
            } else if (props.loan.existingValues.Applicant_udhyogRegAvailable.value) {
              if (props.loan.getTaskForIndexLoanApproval.id !== "" && props.loan.getTaskForIndexLoanApproval.taskDefinitionKey === "PreDisbursementQuestionnaire") {
                fomrSubmitHandler(
                  props.loan.getTaskForIndexLoanApproval.id,
                  eligibilityCheckTaskComplete.taskcomplete,
                  props.loan.existingValues.eligibile_BusinessName.value,
                  "eligibile_BusinessName"
                );

              }
              props.history.push({
                pathname: "/nomineeDetails/digitalForm",
                // pathname: "/goodBusiness",
                from: "/nomineeAddress",
              });
            }
          } else {
            setIsopenLoadModal(false);
          }
        }

        break;
      default:
        return null;
    }
  };

  const gotoPreviousPage = () => {
    switch (props.location.pathname) {
      case "/nomineeAddress":
        props.history.push("/nomineeFillDetails");
        break;
      default:
        props.history.goBack();
        return null;
    }
  };
  let language = LoanLanguageStrings(props.loan.existingValues["eligibilityPrefferedLanguage"].value);
  // let language = LoanLanguageStrings("Tamil")

  let cssdescider = props.loan.existingValues['eligibilityPrefferedLanguage'].value === "Tamil" ? "Tamil" : "Tamil"
  // let cssdescider = "Tamil"

  return (
    <div>
      <Header title={language["nomineeDetailsHeader"]} phoneICon={true} />
      <div className="document_container isSliderTopTrue">
        <div
          className={`based-language-${cssdescider}`}
        >
          <span className={`Nomi-one-${cssdescider}`}>{language["nomineeAddHeader"]}</span>
          <form>
            <FormSection name="nomineeDetails">
              <Field
                type="text"
                component={TextBox}
                placeholder={language['enter']}
                labelOne={language["nomineeDoor"]}
                name="Nominee_DoorNo"
                minLength={2}
                maxLength={40}
                validate={[required, minLength2]}
              />
              <Field
                type="text"
                component={TextBox}
                placeholder={language['enter']}
                name="Nominee_Add1"
                minLength={4}
                maxLength={40}
                labelOne={language['nomineeAddr1']}
                validate={[required, minLength4]}
              />
              <Field
                type="text"
                component={TextBox}
                placeholder={language['enter']}
                labelOne={language['nomineeAddr2']}
                minLength={4}
                maxLength={40}
                name="Nominee_Add2"
                validate={[required, minLength4]}
              />
              <Field
                type="text"
                component={TextBox}
                placeholder={language['enter']}
                name="Nominee_Landmark"
                minLength={4}
                maxLength={40}
                labelOne={language["nomineeLandMark"]}
                validate={[required, minLength4]}
              />
              <Field
                type="number"
                component={DashedInputField}
                name={"Nominee_pincode"}
                maxLength={6}
                validate={[required, minLength6]}
                labelOne={language["nomineePin"]}
                isNumber={true}
                valType="String"
              />
            </FormSection>
          </form>
        </div>
      </div>
      <div className="hell">
        <IncomeVerificationFooter
          hideButton={hideButton}
          disableButton={disableButton}
          gotoNextPage={gotoNextPage}
          gotoPreviousPage={gotoPreviousPage}
          footerValue={49}
        />
      </div>
      <Modal isOpen={openLoadModal} contentLabel="" className="Modal">
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            marginTop: "30vh",
          }}
        >
          <img loading='lazy' src={spinner} alt={"Loading ..."} />
        </div>
      </Modal>
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    propertyList: getFormValues("property")(state),
    changedAmount: getFormValues("changeLoanAmount")(state),
    nomineeFillDetails: getFormValues("nomineeDetails")(state),
    loan: state.loan,
    loginReg: state.loginReg,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
  };
};
let NomineeAddressWraper = connect(mapStateToProps, mapDispatchToProps)(NomineeAddress);

//redux form
const NomineeAdd = reduxForm({
  form: "nomineeDetails",
  destroyOnUnmount: false,
})(NomineeAddressWraper);

export default withRouter(NomineeAdd);
