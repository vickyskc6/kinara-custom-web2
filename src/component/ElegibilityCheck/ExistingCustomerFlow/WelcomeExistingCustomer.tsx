import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { Field, getFormValues } from 'redux-form'
import { useCustomeButtonControls } from '../../../customeHooks/buttonControls/buttonControls'
import { useEligibilityCheckSectionString, useExistingCustomer } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import useWebLastAccessScreen from '../../../customeHooks/lastAccessScreen/useWebLastAccessScreen'
import { mainApplicantProcessVarList } from '../../../store/actions/mainApplicantActionCreator'
import { combinedLabel, TextBox } from '../../Helper/form/antdRf/antdRF'
import { maxLength10, minLength10, required } from '../../Helper/form/Validation/Validate'
import { sectionpopulatore } from '../PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection'
import { getFieldValues } from '../../BusinessDetails/businessDetailsServices/BusinessDetailsServices'
import { customeGet } from '../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant'

interface Props {
  parentProps?: any
}

const WelcomeExistingCustomer = ({ parentProps }: Props) => {

  let location = useLocation();
  const dispatch = useDispatch()
  let currenPath = location.pathname;

  useWebLastAccessScreen(currenPath);
  let { pancardVerifyPage: { ThankYouKinaraCust, pleaseEnterDetailsBelow,/* personalPanNum */loanIdNum } } = useExistingCustomer();
  const { panCardNumber } = useEligibilityCheckSectionString();

  const loginReg = useSelector((state: any) => state.eligibilityContainer);
  const form: any = useSelector((state: any) => getFormValues("eligibilityCheck")(state));

  useEffect(() => {
    setTimeout(() => {

      if (loginReg.processVariableUpdateList && loginReg.processVariableUpdateList.panCardNumber) {
        if (form) sectionpopulatore("eligibilityCheck", { panCardNumber: { value: loginReg.processVariableUpdateList.panCardNumber.value, type: 'string', valueInfo: {} } }, parentProps);
      }
    }, 100)

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  let isValidPage = form && form['eligibilityCheck'] && form['eligibilityCheck']['panCardNumber'] && form['eligibilityCheck']['panCardNumber']['value'].toString().trim().replaceAll(/\s/g, '').length === 10 ? true : false;
  useCustomeButtonControls(true, 7, isValidPage);


  const checkExistCustAvaialbe = (formValues: any) => {
    let exist_firstHitResp = getFieldValues(formValues, 'Applicant_firstHitResp', 'JSONString');
    let existPresentInfo = customeGet(exist_firstHitResp, 'data.EligibilityStageData.existinCustomerInfo', '');
    console.log(existPresentInfo,'existPresentInfo')
    if (existPresentInfo.businessName) sectionpopulatore('eligibilityCheck', { eligibile_BusinessName: { type: 'String', value: existPresentInfo.businessName } }, parentProps);
    if (existPresentInfo.businessPincode) sectionpopulatore('eligibilityCheck', { pincode: { type: 'string', value: String(existPresentInfo.businessPincode),valueInfo:{} } }, parentProps);
    if (existPresentInfo.customerName) sectionpopulatore('eligibilityCheck', { businessOwnerName: { type: 'String', value: existPresentInfo.customerName } }, parentProps);
    if (existPresentInfo.customerName){
      sectionpopulatore('eligibilityCheck', { "businessLoanReason": { type: "string", value: 'old',valueInfo:{} } }, parentProps);
    }
  }
  useEffect(() => {

    if (isValidPage) {
      dispatch(mainApplicantProcessVarList('panCardNumber', form['eligibilityCheck']['panCardNumber']['value'], 'String'));
      checkExistCustAvaialbe(loginReg.processVariableUpdateList);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isValidPage]);
  // oldbusinessLoanReason
  return (
    <div className="md-height welcom_wraper sm-mobileView" style={{ marginLeft: '4%' }}>
      <>
        {combinedLabel(ThankYouKinaraCust, pleaseEnterDetailsBelow)}
      </>
      <Field
        type="text"
        component={TextBox}
        placeholder="Type here"
        minLength={4}
        maxLength={10}
        labelOne={panCardNumber.labelOne + `${panCardNumber.labelTwo ? '' : ` `}`}
        labelTwo={panCardNumber.labelTwo ? panCardNumber.labelTwo : ''}
        validate={[required, maxLength10, minLength10]}
        name="panCardNumber"
        upperCase={true}
        removeSpecialChar={true}

      />
      <Field
        component={TextBox}
        placeholder={"Type here"}
        minLength={6}
        maxLength={6}
        labelOne={loanIdNum}
        labelTwo={""}
        name={"customerId"}
        type="text"

      />
    </div>
  )
}

export default WelcomeExistingCustomer
