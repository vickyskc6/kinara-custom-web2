import React from 'react'
import { useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { Field, getFormValues } from 'redux-form'
import { useCustomeButtonControls } from '../../../customeHooks/buttonControls/buttonControls'
import useWebLastAccessScreen from '../../../customeHooks/lastAccessScreen/useWebLastAccessScreen'
import { required } from '../form/Validation/Validate'
import SuccessTIckMark from '../successTickMark/SuccessTIckMark'
import Uploader from '../Uploader/Uploader'

interface Props {
  procname:string;
  docName:string;
  formName:any;
  statusRange?:any;
  labels:any|object,
  dynamicName:any
}

const DocumentImageCapture = ({procname,docName,formName,statusRange=55,labels,dynamicName}: Props) => {
    const formValues: any = useSelector((state) => getFormValues(formName)(state));
    const isValid = formValues[formName]&&formValues[formName][procname]&&formValues[formName][procname].value;
    useCustomeButtonControls(true, statusRange, isValid);
    let location = useLocation();
    let currenPath = location.pathname;
    useWebLastAccessScreen(currenPath, dynamicName);


    return (
        <div className="md-height sm-mobileView">
            <Field
                name={procname}
                labelOne={labels?labels.labelOne:''}
                labelTwo={labels?labels.labelTwo:''}
                component={Uploader}
                type={"withoutParser"}
                hideIcon={false}
                validate={[required]}
                size={"lg-box"}
                firstPage={true}
                docName={docName}
            />

            <div className="uploader_labelIconWraper">
                <p className={isValid ? "showIcon_addressDocs" : "HideIcon_addressDocs"}>
                    {<SuccessTIckMark />}
                </p>
            </div>
        </div>
    )
}

export default DocumentImageCapture
