import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Field } from 'redux-form'
import { useCustomeButtonControls } from '../../customeHooks/buttonControls/buttonControls'
import { useExistingCustomer } from '../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import useWebLastAccessScreen from '../../customeHooks/lastAccessScreen/useWebLastAccessScreen'
import { TextBox } from '../Helper/form/antdRf/antdRF'
import { minLength4, required } from '../Helper/form/Validation/Validate'
import Uploader from '../Helper/Uploader/Uploader'
import { customeGet } from '../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant';

type Props = { formvalue: any, formError: any, optionalField: Array<string>, tenantNo?: number | string }

const PropertyDocument = ({ formvalue, formError, optionalField, tenantNo }: Props) => {
  const location = useLocation();
  const { lapFlow: { propertyDocument: {
    revenueDocument,
    encumbranceCert,
    taxPaidReceipt,
    uploadSaleDeed,
    refrenceNum
  },
  nameOfTenant,
    // referenceNumber,
    rentalAgreement,
    nocForm,
    TenantNumber
  }

  } = useExistingCustomer();
  const { pathname } = location;
  const smallTextLable = pathname.endsWith('/revenue_PropertyDocument') ? revenueDocument :pathname.endsWith('/nocForm')? { labelTwo: TenantNumber.replace('###', tenantNo), labelOne: nocForm } :{ labelTwo: TenantNumber.replace('###', tenantNo), labelOne: rentalAgreement };
  function createDocumentObject(labelOne: string, labelTwo: string, name: string) {
    return { labelOne, labelTwo, name };
  }

  function createDocumentNumberObject(name: string, secondDocName = '') {
    return { name, secondDocName };
  }

  const pathNameValue = {
    salesDeed: {
      document: createDocumentObject(uploadSaleDeed.labelOne, uploadSaleDeed.labelTwo, 'property_saleDeed_Img'),
      documentNumber: createDocumentNumberObject('property_saleDeed_No')
    },
    RevenueDocument: {
      document: createDocumentObject('', '', 'property_khata_Img'),
      documentNumber: createDocumentNumberObject('property_khata_No')
    },
    Encumbrance: {
      document: createDocumentObject(encumbranceCert.labelOne, encumbranceCert.labelTwo, 'property_encumbrance_Img'),
      documentNumber: createDocumentNumberObject('property_encumbrance_No')
    },
    TaxPaid: {
      document: createDocumentObject(taxPaidReceipt.labelOne, taxPaidReceipt.labelTwo, 'property_taxPaidReceipt_Img'),
      documentNumber: createDocumentNumberObject('property_taxPaidReceipt_No')
    },
    nocForm: {
      document: createDocumentObject('', '', `property_tenant${tenantNo}Noc_Img`),
      documentNumber: createDocumentNumberObject(`property_tenant${tenantNo}NocDoc_No`, `property_tenant${tenantNo}Name`)
    },
    rentalAgreement: {
      document: createDocumentObject('', '', `property_tenant${tenantNo}RentalAgreement_Img`),
      documentNumber: createDocumentNumberObject(`property_tenant${tenantNo}RentalAgreement_No`)
    }
  };



  const [state, setState] = useState({
    name: pathNameValue.salesDeed.document.name,
    labelOne: pathNameValue.salesDeed.document.labelOne,
    labelTwo: pathNameValue.salesDeed.document.labelTwo,
    docName: 'salesDeed',

  });
  const [docNumber, setdocNumber] = useState({
    name: pathNameValue.salesDeed.documentNumber.name,
    secondDocName: ''

  });
  useEffect(() => {
    const documentMappings: any = {
      '/propertyDocument': {
        data: pathNameValue.salesDeed.document,
        docName: 'salesDeed',
        docNumber: pathNameValue.salesDeed.documentNumber
      },
      '/propertyDocument/revenue_PropertyDocument': {
        data: pathNameValue.RevenueDocument.document,
        docName: 'revenueDocument',
        docNumber: pathNameValue.RevenueDocument.documentNumber
      },
      '/propertyDocument/encumbrance_PropertyDocument': {
        data: pathNameValue.Encumbrance.document,
        docName: 'encumbrance',
        docNumber: pathNameValue.Encumbrance.documentNumber
      },
      '/propertyDocument/taxPaid_PropertyDocument': {
        data: pathNameValue.TaxPaid.document,
        docName: 'taxPaid',
        docNumber: pathNameValue.TaxPaid.documentNumber
      },
      '/propertyDocument/nocForm': {
        data: pathNameValue.nocForm.document,
        docName: 'nocForm',
        docNumber: pathNameValue.nocForm.documentNumber
      },
      '/propertyDocument/rentalAgreement': {
        data: pathNameValue.rentalAgreement.document,
        docName: 'rentalAgreement',
        docNumber: pathNameValue.rentalAgreement.documentNumber
      }
    };

    const documentMapping = documentMappings[pathname];

    if (documentMapping) {
      setState({ ...documentMapping.data, docName: documentMapping.docName });
      setdocNumber({ ...documentMapping.docNumber });
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])
  const commonStyle: object = {
    width: '300px',
    margin: '0',
    padding: '0',
  }


  const createTextStyle = (fontSize: string, fontWeight: string, lineHeight: string) => ({
    ...commonStyle,
    fontSize,
    fontWeight,
    lineHeight,
  });

  const smText: object = createTextStyle('14px', 'normal', '1.5');

  const spOne: object = createTextStyle('21px', '400', '1.5');

  const spTwo: object = {
    ...createTextStyle('21px', '800', 'normal'),
    marginLeft: '5px',
    maxWidth: '300px',
    display: 'inline-block',
    minHeight: 'auto',
  };

  const imageUrl = customeGet(formvalue, `${state.name}.valueInfo.imageUrl`, null);
  const docNumberVal = customeGet(formvalue, `${docNumber.name}.value`, null);
  const secondDocName =docNumber.secondDocName ? customeGet(formvalue, `${docNumber.secondDocName}.value`, null) && !customeGet(formError, `propertyDocuments.${docNumber.secondDocName}`, null): true;
  const docNumberError = customeGet(formError, `propertyDocuments.${docNumber.name}`, null);

  const enableNxtBtn = (imageUrl && docNumberVal&&secondDocName && !docNumberError) || (optionalField.includes(state.name) && optionalField.includes(docNumber.name))
  useCustomeButtonControls(true, 60, enableNxtBtn);
  useWebLastAccessScreen(pathname);
  return (
    <div className="md-height sm-mobileView" id={'udyamcontainer'} >
      {!state.labelOne && !state.labelTwo && (<>
        <span style={spOne}></span ><span style={spTwo}>{smallTextLable.labelTwo}</span>
        <p style={smText}>{smallTextLable.labelOne}</p>
      </>
      )}
      <Field
        name={state.name}
        labelOne={state.labelOne}
        labelTwo={state.labelTwo}
        component={Uploader}
        type={"withoutParser"}
        hideIcon={true}
        validate={[required]}
        size={"md-box"}
        firstPage={true}
        docName={state.name}
      />
      <div className={'udyogAadharOr'}></div>
      <Field
        name={docNumber.name}
        placeholder="Type here"
        type={"text"}
        component={TextBox}
        validate={[required, minLength4]}
        labelOne={refrenceNum.labelOne}
        labelTwo={refrenceNum.labelTwo}
        minLength={12}
        maxLength={12}
      />
      {docNumber?.secondDocName && <Field
        name={docNumber.secondDocName}
        placeholder="Type here"
        type={"text"}
        component={TextBox}
        validate={[required, minLength4]}
        labelOne={nameOfTenant}
        labelTwo={''}
        minLength={12}
        maxLength={12}
      />}
    </div >
  )
}

export default PropertyDocument;


