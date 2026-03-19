import React from "react";
import { Field } from "redux-form";

import { DocList } from "../../Helper/DocList/DocList";
import { useLocation } from "react-router-dom";
import useWebLastAccessScreen from "../../../customeHooks/lastAccessScreen/useWebLastAccessScreen";
import { useCustomeButtonControls } from "../../../customeHooks/buttonControls/buttonControls";
import { combinedLabel } from "../../Helper/form/antdRf/antdRF";
import { useExistingCustomer, useMainApplicantMapingValues } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import { dateMonthYearFormate } from "../PutRequestForMainApplicant/PutRequestForMainApplicant";
import "./DocumentList.css";
// import { validDateFormate } from "../PutRequestForMainApplicant/PutRequestForMainApplicant";

interface Props {
  docListType: any; inlineEditable?: boolean; currentCoAppCount?: any, coAppCnt?: any;
}

const DocumentList = ({ docListType, inlineEditable, currentCoAppCount }: Props) => {
  //set current path in redux store
  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath, currentCoAppCount);
  let { belowAreYourCurrentDetails:{belowDetailsCurr,PanNumber,businessOwnerName,Dob,coAppName,clickNext} } = useExistingCustomer()


  //multilanguage doclist 

  let {
    required,
    preferred,
    docListTitle,
    mainAppKycNeedDoc,
    coAppKycNeedDoc,
    needDoc, mainAppDocListFooter,
    anyOneProofOfId, voterId, dl, passPort, individualPanCard, aadharCard } = useMainApplicantMapingValues(),
    requredLabel = required, preferredLabel = preferred;


  useCustomeButtonControls(true, 20, true);
  let documentList: any = [];

  if (docListType === "newFlow") {
    let documentListHeadLine = (<strong style={{ fontSize: "18px" }}>    {docListTitle}  </strong>),
      documentListSubTitle = (<strong style={{ fontSize: "15px" }}>{`${mainAppKycNeedDoc} ${needDoc}`}</strong>),
      required = (<span>    1.{`${individualPanCard}`}(<strong>{requredLabel}</strong>)  </span>),
      preferred = (<span>    2. {`${aadharCard}`}( <strong>{preferredLabel}</strong>)  </span>),
      coApplicant = (<strong style={{ fontSize: "15px" }}>{`${coAppKycNeedDoc} ${needDoc}`}</strong>),
      coApplicantPan = (<span>     1. {`${individualPanCard}`}( <strong>{preferredLabel}</strong>){" "}   </span>),
      coApplicantAdhar = (<span>    2. {`${aadharCard}`}( <strong>{preferredLabel} </strong>) <br></br>OR  </span>),
      voterPassPort = <span>3. {`${anyOneProofOfId} ${voterId},${passPort},${dl})`.replaceAll('Valid', '')} </span>;
    documentList.push(
      documentListHeadLine,
      documentListSubTitle,
      required,
      preferred,
      coApplicant,
      coApplicantPan,
      coApplicantAdhar,
      voterPassPort
    );
  } else {
    let existingDocListVal = Object.keys(docListType);
    // eslint-disable-next-line array-callback-return
    existingDocListVal.map((value) => {
      
      if ((value === "businessOwnerName"||value==='customerName'|| value === "dob" || value === "panNumber" || value === 'coapplicantName') && !inlineEditable) {
        if (docListType[value]) {
          return documentList.push(
            <>
              <p className="verifyBusiness_title">{((value ==='businessOwnerName'|| value==='customerName')|| value === 'coapplicantName') ?
                ((value ==='businessOwnerName' || value==='customerName') && location.pathname !== '/coApplicant/documentLists' ? businessOwnerName : coAppName)
                : value === 'dob' ? Dob : value === 'panNumber' ? PanNumber : ''}</p>
              <p>{value === 'dob'?dateMonthYearFormate(docListType[value]):docListType[value]}</p>
            </>
          );

        }
      }
    });
  }

let isEnglish = belowDetailsCurr.includes('Below')?true:false;

  return (
    <div className="md-height sm-mobileView">
      <div style={{}}>{docListType !== "newFlow" ? combinedLabel(isEnglish?"":belowDetailsCurr, isEnglish?belowDetailsCurr:'') : ''}</div>
      <Field
        name={"documentList"}
        component={DocList}
        type={"text"}
        businessData={documentList}
        typeOfData={"documentList"}
      />
      <p className="document_label">
        {" "}
        {docListType === "newFlow"
          ? `${mainAppDocListFooter}` : clickNext}
      </p>
    </div>
  );
};

export default DocumentList;
