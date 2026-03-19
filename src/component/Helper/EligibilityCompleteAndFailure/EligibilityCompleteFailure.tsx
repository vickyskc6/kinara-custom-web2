import React from "react";
import { useRemoveBackgroundImga } from "../../../customeHooks/buttonControls/buttonControls";
import "./EligibilityCompleteFailure.css";

interface Props {
  status: string;
  msgOne: string;
  msgTwo: string;
  centerAlign?:boolean;
}

const EligibilityCompleteAndFailure = ({ status, msgOne, msgTwo,centerAlign=false }: Props) => {


  useRemoveBackgroundImga(true)

 
  
  return (
    <div className="eligibilitySucess_wraper">
      <div className="img_wraper">
        <img
          loading="lazy"
          src={status}
          alt={"eligibilityCompleted"}
        />
      </div>
      <div className={`message_wraper`} id={centerAlign ? 'isSingleMsgCenterAlign':''}>
        <p>{msgOne}</p>
        <p className='eligibilityMuted_text'>{msgTwo}</p>
      </div>
    </div>
  );
};

export default EligibilityCompleteAndFailure;
