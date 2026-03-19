/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import { Field, getFormSyncErrors } from "redux-form";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { gstValidator, minLength15, minLength4, required } from "../Helper/form/Validation/Validate";
import useWebLastAccessScreen from "../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { TextBox } from "../Helper/form/antdRf/antdRF";
import { useCustomeButtonControls } from "../../customeHooks/buttonControls/buttonControls";
import { useAdressCardString } from "../../customeHooks/getCurrentLanuage/useCurrentLanguage";

interface Props {
    formValues: any;
    formValid: any;
    buttonControls: any;
}

const GstNumber = ({ formValues, formValid, buttonControls }: Props) => {
    //set current path in redux store
    const location = useLocation();

    const { missingDocumentValues: { gstNumber, gstTradeName } } = useAdressCardString();
    const currenPath = location.pathname,
        // businessDetailsFormValues: any = useSelector((state: any) => getFormValues("BusinessDetails")(state)),
        businessDetailError: any = useSelector((state: any) => getFormSyncErrors("BusinessDetails")(state));
    const businessDetailsRedux = useSelector((state: any) => state.businessDetails.gstValuesMissing)
    useWebLastAccessScreen(currenPath);
    const errorField = ["GSTCertificate_No", `trade_name`];

    const isError = errorField.filter((value) => { if (businessDetailError.businessDetails) { return businessDetailError.businessDetails.hasOwnProperty(value); } return ''; })
    useCustomeButtonControls(true, 57, !isError.length);

    return (
        <div className="md-height sm-mobileView">
            {businessDetailsRedux.hasOwnProperty('GSTCertificate_No') && <Field
                name={"GSTCertificate_No"}
                placeholder="Type here"
                type={"text"}
                component={TextBox}
                validate={[required, gstValidator, minLength15]}
                labelOne={gstNumber.labelOne}
                labelTwo={gstNumber.labelTwo}
                minLength={15}
                maxLength={15}
            />
            }

            {

                businessDetailsRedux.hasOwnProperty('trade_name') && <Field
                    type="text"
                    component={TextBox}
                    placeholder="Type here"
                    minLength={4}
                    maxLength={25}
                    labelOne={gstTradeName.labelOne}
                    labelTwo={gstTradeName.labelTwo}
                    validate={[required, minLength4]}
                    name={`trade_name`}
                />}

        </div>
    );
};

export default GstNumber;
