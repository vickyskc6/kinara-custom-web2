/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { BusinessTypeHandler } from "../../Helper/form/antdRf/antdRF";
import { Field, getFormValues, getFormSyncErrors } from "redux-form";
import { connect } from "react-redux";
import {   serviceApi } from "../../../baseUrl/baseUrl";
import { businessTypes } from "../../../constant/Api";
import { message } from "antd";
import { useHistory, useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { useEligibilityCheckSectionString } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { required } from "../../Helper/form/Validation/Validate";
import { useCustomeButtonControls, useUpdateAdjustSDK } from "../../../customeHooks/buttonControls/buttonControls";
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";

interface Props {
  containerState: any;
  values: any;
  syncErrors: any;
  businessSpecificSector: any;
}

const SpecificBusinessSector = (props: Props) => {
  //set Specific sectors
  const [SpecificSector, setSpecificSector] = useState<string[]>([]);

  const { values, } = props;

  useEffect(() => {
    specificSector();
  }, []);

  //set current path in redux store
  let location = useLocation();
  const history = useHistory()
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);

  //  multilanguage labels
  let { specificBusinessSectorLabel } = useEligibilityCheckSectionString();
  
  
  const isValid = customeGet(values, "eligibilityCheck.subsector.value",null);
  useUpdateAdjustSDK({mount:'specificsectortype_screen',unmount:isValid?'next_specificsectortype':''})
  useCustomeButtonControls(true, 30, isValid ? true : false)

  const specificSector = async () => {
    let { businessType, sector } = values.eligibilityCheck;
    try {
      let data = {
        table_name: "business-sectors",
        column_name: "sub_sector",
        filter: { business_type: businessType.value, sector:  sector.value  },
      };
      let specificSectorResp = await serviceApi({
        url: businessTypes,
        method: "post",
        data: data,
      });
      if (specificSectorResp.data &&specificSectorResp.data.message===''&&specificSectorResp.data.data.length)  setSpecificSector(specificSectorResp.data.data);
      else if(specificSectorResp.data.message === 'Strapi business-sectors Api Failed'||!specificSectorResp.data.data.length) history.push('/eligibilityCheck/mainSector')
      
    } catch (error) {
      if (error.message === "Network Error") message.error("Please check your internet connection");
      
    }
  };
  return (
    <div className="md-height sm-mobileView">
      <Field
        name="subsector"
        component={BusinessTypeHandler}
        labelOne={specificBusinessSectorLabel.label ? "" : "Choose your"}
        labelTwo={
          specificBusinessSectorLabel.label
            ? specificBusinessSectorLabel.label
            : "Business Sub-Sector"
        }
        validate={[required]}
        businessData={SpecificSector ? SpecificSector : []}
        typeOfData={"sub_sector"}
      />
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    values: getFormValues("eligibilityCheck")(state),
    syncErrors: getFormSyncErrors("eligibilityCheck")(state),
    businessSpecificSector: state.eligibilityContainer.businessData,
  };
};

const mapDispatchToProps = (dispatch: any, ownProps: any) => {
  return { };
};
export default connect(
  mapStateToProps,
  mapDispatchToProps
)(SpecificBusinessSector);
