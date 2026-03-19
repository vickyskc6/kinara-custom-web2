import React, { useContext } from 'react'
import { Field, getFormValues } from 'redux-form'
import { required } from '../../Helper/form/Validation/Validate'
import SelectCardItem from '../../Helper/selectCardItem/SelectCardItem'
import { useSelector } from 'react-redux'
import { useCustomeButtonControls } from '../../../customeHooks/buttonControls/buttonControls'
import { useLocation } from 'react-router-dom'
import useWebLastAccessScreen from '../../../customeHooks/lastAccessScreen/useWebLastAccessScreen'
import { useCoApplicantLabels } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import { languageStringSet } from '../putRequestForCoApplicant/putRequestForCoApplicant'
import CoAppContext from '../../../Context/CoAppContext'
import { customeGet } from '../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant'
import { DocsProof_Mapping } from '../../../mapingValue/mapingValue'

interface Props {
}

const CoApplicantResidentAddressProof = (props: Props) => {
  const context = useContext(CoAppContext)
  const { coAppCnt, currentCoAppCount, pageHeading } = context;
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath, currentCoAppCount);

  const coApplicantFormValues: any = useSelector((state: any) => getFormValues('coApplicant')(state));
  const getIdProofValue = customeGet(coApplicantFormValues, `coApplicant.${currentCoAppCount}_otherIdProof.valueInfo.value`, null);
  // const [ data ,setData] = useState<any>([])
  const addrVal = currenPath.includes('/coApplicant/coApplicantResiAddressProof') ? true : false;

  let data = DocsProof_Mapping;
  if (addrVal) data = DocsProof_Mapping.filter((value: any) => value.label !== getIdProofValue)

  let { selectAddrDoc: { coApp, pvtltd, partnership } } = useCoApplicantLabels();
  let languageStrins = languageStringSet(pageHeading, coApp, partnership, pvtltd, coAppCnt);


  let isValidpage = coApplicantFormValues && coApplicantFormValues.coApplicant && coApplicantFormValues.coApplicant[`${currentCoAppCount}_AddrDocsProof`] && coApplicantFormValues.coApplicant[`${currentCoAppCount}_AddrDocsProof`]['value'] ? true : false
  useCustomeButtonControls(true, 50, isValidpage)
  return (
    <div className="md-height sm-mobileView" style={{ marginLeft: '5%' }}>
      <Field
        name={`${currentCoAppCount}_AddrDocsProof`}
        data={data}
        dataName={"label"}
        sizeCard={"lg-card"}
        component={SelectCardItem}
        labelOne={languageStrins ? languageStrins.labelOne : ""}
        labelTwo={languageStrins ? languageStrins.labelTwo : ''}
        validate={[required]}
      />
    </div>
  )
}

export default CoApplicantResidentAddressProof
