import React from "react";
import { useSelector } from "react-redux";
import { useHistory, useLocation } from "react-router-dom";
import { Field } from "redux-form";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import { useBusinessDetailsLabels } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import DoNotHave from "../../Helper/Button/DoNotHave";
import { DocList } from "../../Helper/DocList/DocList";
import { rejectAppWhenDocNotHave } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";

interface Props { BusinessType: string | any }

const BusinessDocumentList = ({ BusinessType }: Props) => {
  //set current path in redux store
  let location = useLocation();
  let history = useHistory();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);
  //next and status bar controls
  useCustomeButtonControls(true, 57, true);

  const loginReg = useSelector((state:any) => state.loginReg)
  const eligibility = useSelector((state:any) => state.eligibilityContainer)

  let { documentLists, udyogAdhar, udyogRegNumber } = useBusinessDetailsLabels();
  console.log(documentLists, udyogAdhar, udyogRegNumber)
  let { beReadyWithFollow,
    mandotoryDocTit,
    partnerShipdee,
    businessRegProofTit,
    gstCert,
    businessPan: businessPanlangStr,
    memorandom,
    shopEstables,
    article,
    tradeLicence,
    incorparation,
    factoryReg: factoryRegLanguageStr,
    smaillIndLicence,
    businessAddProofanyOne,
    latestBankState,
    validRendalAggre,
    latestElectric,
    udyamAdharTit,
    preferred
  } = documentLists;


  let hideDocList = BusinessType === "propertier" || BusinessType === "Single" ? true : false,
    // partnershipeDocHide = BusinessType === "Partnership" ? true : false,
    privateDocsHide = BusinessType === "Private" ? true : false;



  let mandatoryDocs = hideDocList ? '' : <strong className="mediumText">{mandotoryDocTit}</strong>,
    partnerShipDeed = hideDocList || privateDocsHide ? '' : <span>{partnerShipdee}</span>;

  const businessDocListHeading = (
    privateDocsHide ? "" : <strong className="mediumText">{businessRegProofTit}</strong>
  );
  const businessGstDocs = (
    <span>
      {gstCert} <strong>{privateDocsHide ? '' : `(${preferred})`}</strong>{" "}
    </span>
  );
  const businessPan = <span>{businessPanlangStr}</span>;

  const shopEstableshMent = <span>3.{privateDocsHide ? `${memorandom}` : `${shopEstables}`}</span>;
  const tranding = <span> 4.{privateDocsHide ? `${article}` : `${tradeLicence}`}</span>;
  const factoryReg = <span> 5.{privateDocsHide ? `${incorparation}` : `${factoryRegLanguageStr}`}</span>;
  const smallScaleIndus = privateDocsHide ? '' : <span> 6. {smaillIndLicence}</span>;//6 must be here not include landuage strings

  //second heading
  const businessRegAddressDocList = (
    <strong className="mediumText">{businessAddProofanyOne}</strong>
  );
  //number should be here only ===> 
  const bankState = <span> 1. {latestBankState}</span>;
  const validRendalAgreement = <span> 2. {validRendalAggre} </span>;
  const latestElictricityBill = <span> 3. {latestElectric} </span>;
  //third header udyog aadhar i
  const udyogAdharHeading = <strong className="mediumText">{udyamAdharTit}</strong>;
  const udyogAadhar = <span>1. {udyogAdhar.labelOne !== 'Upload Your' ? udyogAdhar.labelOne : udyogAdhar.labelTwo}</span>;
  const udyogAadharNumber = <span>2. {udyogRegNumber.labelOne !== 'Enter your' ? udyogRegNumber.labelOne : udyogRegNumber.labelTwo} </span>;

  let documentListDetails: any = [];

  documentListDetails.push(
    mandatoryDocs,
    partnerShipDeed,
    businessDocListHeading,
    businessGstDocs,
    businessPan,
    shopEstableshMent,
    tranding,
    factoryReg,
    smallScaleIndus,
    businessRegAddressDocList,
    bankState,
    validRendalAgreement,
    latestElictricityBill,
    udyogAdharHeading,
    udyogAadhar,
    udyogAadharNumber
  );

  async function mandatoryDocNotAvail() {
    const businessName = eligibility.processVariableUpdateList ? eligibility.processVariableUpdateList.eligibile_BusinessName.value : ''

    rejectAppWhenDocNotHave('doNotHave','businessDetail mandatory document not available',"Business Screening",loginReg,businessName,history)
  }

  return (
    <div className="md-height sm-mobileView">
      <p className='docListTitle'>{beReadyWithFollow}</p>
      <Field
        name={"documentList"}
        component={DocList}
        type={"text"}
        businessData={documentListDetails}
        typeOfData={"documentList"}
      />

      {
        BusinessType === "Private" && <div style={{ marginRight: '18%' }}>
          <DoNotHave callBack={mandatoryDocNotAvail} name='businessMandatoryDoc_notAvail' size='lg-card' align={true} data={'Do not have mandatory document'} />
        </div>
      }

    </div>
  );
};

export default BusinessDocumentList;
