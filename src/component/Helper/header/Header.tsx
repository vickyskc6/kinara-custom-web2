/* eslint-disable react-hooks/rules-of-hooks */
import React from "react";
import "./header.css";
import { useHistory } from "react-router-dom";
import phoneIcon from '../../../assets/images/phoneIcon.svg';
import kinaraLogo from '../../../assets/images/kinaralogo.png'
import { isMobileDevice } from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";


interface Props {
  title: String;
  openModalFunc?: any;
  phoneICon?: boolean;
  closeBtn?: boolean;
  mdText?:boolean;
}

const Header = ({
  title,
  openModalFunc,
  phoneICon,
  closeBtn = true,
  mdText=false
}: Props) => {
  const history = useHistory();
  const homeScreen = () => {
    if (!openModalFunc)  history.replace("/");
     else   openModalFunc();
    
  };

  //contact us component
  const contactUsHandler = () => {
    history.push('/customer-care')

  }

  const mobileDevice = isMobileDevice();
  let phone = phoneICon&&!mobileDevice ? "addFlex" : "";
  const mobileDeviceStyle = mobileDevice ? 'mobileDivceDetect' : "";
  const customerPage = mobileDeviceStyle&&history.location.pathname === '/customer-care';
  const closeBtnMblDev={display:`${customerPage?'block':''}`} 
  const textMblView = {fontSize:`${mdText?'5.4vw':'1.4em'}`,margin:`auto 0 0.7em ${customerPage?'-6%':'2rem'}`,zIndex:1,width:'100vw'}
  return (
    <div className={`title ${phone} onlyTitle`} id={mobileDeviceStyle}>
      <button className={`header_exit`} style={closeBtnMblDev} id={!closeBtn ? "hideBtn" : "showBtn"} onClick={homeScreen}>
        ✕
      </button>
      <div className="text">
        {mobileDevice && <img loading="lazy" className='kinaraLogo' src={kinaraLogo} alt="kinara log" />}
        {mobileDevice &&<p style={textMblView}>{title}</p>}{!mobileDevice&&title }
      </div>
      {phoneICon && (
        <button className="phoneIcon" onClick={contactUsHandler}>
          <img loading="lazy" src={phoneIcon} alt={"phone icon"} />
        </button>
      )}
    </div>
  );
};

export default Header;
