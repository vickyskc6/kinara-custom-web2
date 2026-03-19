import React from "react";
import './uploaderFailure.css';
import UploadeFailure from '../../../assets/images/uploaderFailure.png';
import closeIncon from '../../../assets/images/closeIncon.png'

interface Props {callBack:()=>any}

const UploaderFailure = ({callBack}: Props) => {
  return (
    <div className='uploadfailure_wraper'>
      <div className="uploaderFailure_header">
        <div className='header_section'>
          <div>Sorry! Upload Failed </div>
          <div className='failureIcon'>
            <img loading='lazy' className='uploadFail_img' src={UploadeFailure} alt="uploader fails" />
            <img loading='lazy' className='closeIncon' src={closeIncon} alt='closeIcon'></img>
          </div>
        </div>
      </div>
      <div className="uploaderFailure_footer">
        <div>
          <p>Your document is not clear.</p>
          <p>Please upload again.</p>
        </div>
        <div>
            {/* button style write single exit card  */}
          <div className="singleExit_buttons">
            <button className="exit" onClick={callBack}>
            Try Again
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploaderFailure;
