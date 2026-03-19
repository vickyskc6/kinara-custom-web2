import React from "react";
import { useSelector } from "react-redux";
import { useHistory, useLocation } from "react-router-dom";
import { Field, getFormValues } from "redux-form";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import { useBusinessDetailsLabels } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { businessAddressProof } from "../../../mapingValue/mapingValue";
// import DoNotHave from "../../Helper/Button/DoNotHave";
import { required } from "../../Helper/form/Validation/Validate";
import SelectCardItem from "../../Helper/selectCardItem/SelectCardItem";
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";

interface Props { }

const SelectBusinessAddressProof = (props: Props) => {
  const fomrValues: object | any = useSelector((state: any) =>
    getFormValues("BusinessDetails")(state)
  );
  let location = useLocation();
  const history = useHistory()
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);

  let { businessAddProof: { labelOne, labelTwo } } = useBusinessDetailsLabels()

  let isValidPage: string | any = customeGet(fomrValues,'businessDetails.Applicant_BusinessAddrProof.value',false)

  if(isValidPage)isValidPage = isValidPage.includes('Bill') || isValidPage.includes('Have')?true:false
  useCustomeButtonControls(true, 83, isValidPage);

  function businessRegCert(e: any) {
    if (e.label === "Registration Documents") {
      history.push({
        pathname: '/businessDetails/RegistrationProof-forAddr',
        search: '?addressDocs'
      })
    }

  }
  return (
    <div className="md-height sm-mobileView">
      {/* <div className="topSingleLabel">Upload ANY ONE as your Current Business Address Proof</div> */}
      <Field
        name={"Applicant_BusinessAddrProof"}
        data={businessAddressProof}
        dataName={"label"}
        sizeCard={"md-card"}
        labelOne={labelOne} labelTwo={labelTwo}
        component={SelectCardItem}
        validate={[required]}
        centerAlignCard={true}
        resetValue={true}
        callbackFun={businessRegCert}
      />
    </div>
  );
};

export default SelectBusinessAddressProof;
