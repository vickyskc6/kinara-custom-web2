import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { Field, getFormValues } from 'redux-form'
import { useCustomeButtonControls } from '../../../customeHooks/buttonControls/buttonControls'
import { useBusinessDetailsLabels } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import useWebLastAccessScreen from '../../../customeHooks/lastAccessScreen/useWebLastAccessScreen'
import { required } from '../../Helper/form/Validation/Validate'
import SuccessTIckMark from '../../Helper/successTickMark/SuccessTIckMark'
import Uploader from '../../Helper/Uploader/Uploader'

interface Props {
  specialCaseDocs: any;
}

const ApplicantsectorAddProof = ({ specialCaseDocs }: Props) => {

  const businessDetailsVals: any = useSelector(state => getFormValues('BusinessDetails')(state));

  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);


  let isValidPage = businessDetailsVals['businessDetails'] && businessDetailsVals['businessDetails']['Applicant_sectorAddProof'] && businessDetailsVals['businessDetails']['Applicant_sectorAddProof']['value'] ? true : false;
  let { specialCase: { Druglicence, fssaiCertificate, pollutionCertificate, forestLicence } } = useBusinessDetailsLabels();
  const [labels, setlabels] = useState<any>()
  useEffect(() => {
    if (specialCaseDocs.includes('Drug')) setlabels(Druglicence);
    if (specialCaseDocs.includes('FSSAI')) setlabels(fssaiCertificate);
    if (specialCaseDocs.includes('Pollution')) setlabels(pollutionCertificate);
    if (specialCaseDocs.includes('forest')) setlabels(forestLicence);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [!labels])

  useCustomeButtonControls(true, 98, isValidPage)

  return (
    <div className="md-height">
      <Field
        name={'Applicant_sectorAddProof'}
        labelOne={labels ? labels.labelOne : ''}
        labelTwo={labels ? labels.labelTwo : ''}
        component={Uploader}
        type={'withoutParser'}
        hideIcon={false}
        firstPage={true}
        validate={[required]}
        size={"lg-box"}
        docName={specialCaseDocs}
      />
      <div className="uploader_labelIconWraper">
        <p className={isValidPage ? "showIcon_addressDocs" : "HideIcon_addressDocs"}>
          {<SuccessTIckMark />}
        </p>
        {/* <p className={1 > 2 ? "HideIcon_addressDocs" : "showIcon_addressDocs"}>
            {businessRegisterProof}
          </p> */}
      </div>
    </div>
  )
}

export default ApplicantsectorAddProof
