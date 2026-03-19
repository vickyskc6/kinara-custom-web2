import { message } from "antd";
import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { Field, getFormValues, getFormSyncErrors } from "redux-form";
import { BusinessTypeHandler } from "../../Helper/form/antdRf/antdRF";
import { businessTypes } from "../../../constant/Api";
import { serviceApi } from "../../../baseUrl/baseUrl";
import { useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { useEligibilityCheckSectionString } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { useCustomeButtonControls, useUpdateAdjustSDK } from "../../../customeHooks/buttonControls/buttonControls";
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";

interface Props {
  values: any;
  syncErrors: any;
  containerState: any;
  businessTypeData: any;
  history: any;
}

const MainBusinessSector = (props: Props) => {
  //business Sector values
  const [BusinessSector, setBusinessSector] = useState<string[]>([]);
  const { values, } = props;

  let businessType = values.eligibilityCheck.businessType["value"];


  useEffect(() => {
    if (BusinessSector && !BusinessSector.length) {
      const sectorData = async () => {
        try {
          let data = {
            table_name: "business-sectors",
            column_name: "sector",
            filter: { business_type: businessType },
          };

          let businessSectorResponse = await serviceApi({
            url: businessTypes,
            method: "post",
            data: data,
          });
          if (businessSectorResponse.data) {
            setBusinessSector(businessSectorResponse.data.data);
          }
        } catch (error) {
          if (error.message === "Network Error") {
            message.error("Please check your internet connection");
          }
        }
      };
      sectorData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [BusinessSector && BusinessSector.length, businessType]);

  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);

  //multi language labels
  let { mainBusinessSectorLabel } = useEligibilityCheckSectionString();


  const isValid = customeGet(values, "eligibilityCheck.sector.value", null)

  useCustomeButtonControls(true, 30, isValid ? true : false);
  useUpdateAdjustSDK({mount:'subsectortype_screen',unmount:isValid?'next_subsectortype':''})




  return (
    <div className="md-height sm-mobileView">
      <Field
        name="sector"
        component={BusinessTypeHandler}
        labelOne={mainBusinessSectorLabel.label ? "" : "Select your"}
        labelTwo={
          mainBusinessSectorLabel.label
            ? mainBusinessSectorLabel.label
            : "Main Business Sector"
        }
        businessData={BusinessSector ? BusinessSector : []}
      // typeOfData={"sector"}
      />
    </div>
  );
};

const mapStateToProps = (state: any) => {
  return {
    values: getFormValues("eligibilityCheck")(state),
    syncErrors: getFormSyncErrors("eligibilityCheck")(state),
    businessTypeData: state.eligibilityContainer.businessData,
  };
};

const mapDispatchToProps = (dispatch: any, ownProps: any) => {
  return {};
};
export default connect(mapStateToProps, mapDispatchToProps)(MainBusinessSector);
