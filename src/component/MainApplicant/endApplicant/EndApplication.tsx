import React from "react";
import EligibilityCompleteAndFailure from "../../Helper/EligibilityCompleteAndFailure/EligibilityCompleteFailure";
import { endMainApplicant } from '../../../mapingValue/mapingValue';
import sadWomen from '../../../assets/images/sad_women.svg'
interface Props {}

const EndApplication = (props: Props) => {
  return (
    <div className='eligibityStatus'>
      <div className="eligibityStatus">
        <EligibilityCompleteAndFailure
          status={sadWomen}
          msgOne={endMainApplicant[0].msgOne}
          msgTwo={endMainApplicant[0].msgTwo}
        />
      </div>
    </div>
  );
};

export default EndApplication;
