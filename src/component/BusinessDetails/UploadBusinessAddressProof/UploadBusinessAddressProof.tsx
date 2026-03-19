import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { Field, getFormValues } from 'redux-form'
import { useCustomeButtonControls } from '../../../customeHooks/buttonControls/buttonControls'
import { useBusinessDetailsLabels, useMainApplicantMapingValues } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import useWebLastAccessScreen from '../../../customeHooks/lastAccessScreen/useWebLastAccessScreen'
import { businessAddressProofDocs } from '../../../mapingValue/mapingValue'
import { TextBox } from '../../Helper/form/antdRf/antdRF'
import { minLength4, required } from '../../Helper/form/Validation/Validate'
import SuccessTIckMark from '../../Helper/successTickMark/SuccessTIckMark'
import Uploader from '../../Helper/Uploader/Uploader'

interface Props {

}

const UploadBusinessAddressProof = (props: Props) => {

  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);

  let { businessRendalAgg, businessBankDoc, buisnessElectricBill, businessWaterBill, businessTelephoneBill } = useBusinessDetailsLabels()
  let { bankStatementBottomLabel, rendalAgreementBottomLabel } = useMainApplicantMapingValues()
  const businessFormValues: any = useSelector((state: any) => getFormValues('BusinessDetails')(state));

  let businessDetailsAddressVal = businessFormValues.businessDetails.Applicant_BusinessAddrProof.valueInfo.value;

  let BusinessAddressDynamicNames = businessAddressProofDocs[businessDetailsAddressVal];

  const [labels, setlabels] = useState<any>()
  const [bottom, setbottom] = useState<any>()
  useEffect(() => {
    if (BusinessAddressDynamicNames) {
      switch (BusinessAddressDynamicNames.name) {
        case 'Latest_Bank_Statement_Img':
          setlabels(businessBankDoc);
          setbottom(bankStatementBottomLabel)
          break;
        case "Valid_Rental_Agreement_Img":
          setlabels(businessRendalAgg);
          setbottom(rendalAgreementBottomLabel);
          break;
        case 'Latest_Electricity_Bill_Img':
          setlabels(buisnessElectricBill);
          break;
        case 'Latest_Telephone_Bill_Img':
          setlabels(businessTelephoneBill);
          break;
        case 'Latest_Water_Bill_Img':
          setlabels(businessWaterBill);
          break;
        default:
          setlabels(buisnessElectricBill);
          break;
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [BusinessAddressDynamicNames])

  let isValidPage = businessFormValues['businessDetails'][BusinessAddressDynamicNames.name] && businessFormValues['businessDetails'][BusinessAddressDynamicNames.name]['value'] ? true : false;

  useCustomeButtonControls(true, 90, isValidPage);
  return (
    <div className="md-height">
      <Field
        name={BusinessAddressDynamicNames.name}
        labelOne={labels ? labels.labelOne : ''}
        labelTwo={labels ? labels.labelTwo : ''}
        component={Uploader}
        type={"withoutParser"}
        hideIcon={false}
        validate={[required]}
        size={"lg-box"}
        firstPage={true}
        docName={BusinessAddressDynamicNames.name}
      />


      <div className="uploader_labelIconWraper">
        <p className={isValidPage ? "showIcon_addressDocs" : "HideIcon_addressDocs"}>
          {<SuccessTIckMark />}
        </p>
        <p className={isValidPage ? "HideIcon_addressDocs" : "showIcon_addressDocs"}>
          {bottom ? bottom : ''}
        </p>
      </div>
      {1 > 23 && <Field
        type="text"
        component={TextBox}
        placeholder="Type here"
        minLength={4}
        maxLength={25}
        labelOne={BusinessAddressDynamicNames.number}
        labelTwo={''}
        validate={[required, minLength4]}
        name={BusinessAddressDynamicNames.number}
        lineHeightSmall={true}
      />}
    </div>

  )
}

export default UploadBusinessAddressProof
