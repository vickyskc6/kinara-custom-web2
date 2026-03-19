import React, { useEffect, useState } from "react";
import { Field, getFormValues, getFormSyncErrors } from "redux-form";
import { connect, useSelector } from "react-redux";
import { BusinessTypeHandler, TextBox } from "../../Helper/form/antdRf/antdRF";
import { useLocation } from "react-router-dom";
import "./RequiredLoanAmd.css";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { useEligibilityCheckSectionString, useExistingCustomer } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import { required } from "../../Helper/form/Validation/Validate";
import BottomLabel from "../../Helper/BottomLabel/BottomLabel";
import '../AverageMonthlyTurnOver/AverageIncome.css'
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import { stlLoanAmt } from "../../../mapingValue/mapingValue";
import { useCustomeButtonControls, useUpdateAdjustSDK } from "../../../customeHooks/buttonControls/buttonControls";

interface Props {
  values: any;
  syncErrors: any;
  containerState: any;
  propertyCount?: any
}

const RequiredLoadAmound = ({ values, propertyCount = 1 }: Props) => {


  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);
  const { processVariableUpdateList } = useSelector((state: object | any) => state.eligibilityContainer);
  const { lapFlow: {
    valueOfProperty,
    oldestCoOwner,
    youngestCoOwner, Years
  } } = useExistingCustomer();

  let { requiredLoanAmoundLabel: { labelOne, labelTwo }, languageValues } = useEligibilityCheckSectionString();
  const findProductType = customeGet(processVariableUpdateList, `customer_productType.value`, null);
  const findStl = findProductType === 'stl' ? true : false;
  const [state, setState] = useState({
    labelOne: labelOne,
    labelTwo: labelTwo,
    name: 'loanAmount',
    errorMsg: `Maximum loan amount ${findStl ? '2,00,000' : '99,99,999/-'}  only`
  });

  const [rupeeSymbol, setRupeeSymbol] = useState('');
  const [minLength, setMinLength] = useState(4)


  //multi language labels


  useEffect(() => {

    if (currenPath.includes('/property_value')) {
      setState({
        labelOne: '',
        labelTwo: valueOfProperty,
        name: `property_approxValue_${propertyCount}`,
        errorMsg: ``,
      })
      setRupeeSymbol('Rs.')
      setMinLength(4)
    };
    if (currenPath.includes('/property_youngestCoOwnerAge')) {
      setMinLength(2)

      setState({
        labelOne: '',
        labelTwo: youngestCoOwner,
        name: `property_coownerBelowMinAge_${propertyCount}`,
        errorMsg: ``,
      })
      setRupeeSymbol(Years)
    }
    if (currenPath.includes('/property_oldestCoOwnerAge')) {
      setMinLength(2)
      setRupeeSymbol(Years)
      setState({
        labelOne: '',
        labelTwo: oldestCoOwner,
        name: `property_coownerAboveMaxAge_${propertyCount}`,
        errorMsg: ``,
      })
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currenPath, state.name,]);
  let isValid = customeGet(values, `eligibilityCheck.${state.name}.value`, null);
  isValid = isValid && isValid.toString().length >= minLength ? isValid : false;
  if (isValid && !state.name.endsWith(`Age_${propertyCount}`)) {
    isValid = parseInt(isValid) >= 1000 ? true : false;
    // containerState(true, 60, validValue);
  }
  useCustomeButtonControls(true, 60, isValid ? true : false)
  useUpdateAdjustSDK({mount:'loanamount_screen',unmount:isValid ?'next_loanamount':''})

  let rupees = values.eligibilityCheck[state.name] !== undefined ? values.eligibilityCheck[state.name].value : '';
  return (
    <div className="md-height sm-mobileView fitMblView">
      {!findStl && <><Field
        name={state.name}
        type={"number"}
        component={TextBox}
        minLength={minLength}
        maxLength={findStl ? 7 : 20}
        labelOne={state.labelOne}
        labelTwo={state.labelTwo}
        maxVal={findStl ? 200000 : rupeeSymbol ? 999999999 : 9999999}
        placeholder={"Enter here"}
        validate={[required]}
        errorMsg={state.errorMsg}
        moreSpace={true}
        fontBold={true}
        rupeesFormate={true}
        textAlign={'center'}
        smallTextLabel={languageValues === "Tamil" ? true : false}

      />
        <p className='numToLetter_moneySign'>{rupeeSymbol ? rupeeSymbol : `₹`}</p>
        <div className='bottom_label_numberToLetter emiBottomLabel'>
          <BottomLabel moneySign={rupeeSymbol ? rupeeSymbol : `₹`} rupees={rupees} />
        </div></>}
      {findStl && <>
        <Field
          name="loanAmount"
          component={BusinessTypeHandler}
          labelOne={labelOne}
          labelTwo={labelTwo}
          validate={[required]}
          businessData={stlLoanAmt ? stlLoanAmt : []}
          typeOfData={""}

        />
      </>}
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    values: getFormValues("eligibilityCheck")(state),
    syncErrors: getFormSyncErrors("eligibilityCheck")(state),
  };
};

const mapDispatchToProps = (dispatch: any, ownProps: any) => {
  return {};
};
export default connect(mapStateToProps, mapDispatchToProps)(RequiredLoadAmound);


