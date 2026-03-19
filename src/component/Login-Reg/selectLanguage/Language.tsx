/* eslint-disable react-hooks/exhaustive-deps */
import React, { ReactElement, useEffect } from "react";
import Header from "../../Helper/header/Header";
import LanguageList from "./languageList/LanguageList";
import "./language.css";
import { useRemoveBackgroundImga } from "../../../customeHooks/buttonControls/buttonControls";
import { debounceMethod } from "../../Helper/helperMethod";
import { adjustEventLogging } from "../../../chatBot";
import { useDispatch } from "react-redux";
import serverUnderMaintenance from '../../../assets/images/serverDown.svg'
import { serviceDown, serviceDownMsg } from "../../../constant/Api";



interface Props { kinaraQueryString: any }
function Language({ kinaraQueryString }: Props): ReactElement {
  useRemoveBackgroundImga(false)
  const dispatch = useDispatch()
  useEffect(() => { debounceMethod({ callBack: () => adjustEventLogging({ eventName: 'language_selection_screen', eventType: 'Screen view', dispatch }), delay: 500 }) }, [])

  return (

    <>
      <div className="header_wrap">
        <Header title={serviceDown ? "Service Unavailable" : "Select Your Language"} closeBtn={false} />
      </div>
      <div className="language_wrap">
        {serviceDown ? <img src={serverUnderMaintenance} alt="" width={'50%'} height={'50%'} style={{
          maxHeight: '393px',
          maxWidth: '393px',
          minHeight: '265px',
          minWidth: '265px',
        }} /> :
          <LanguageList />}
      </div>
      {serviceDown ? <div style={{
        margin: 'auto',
        display: 'block',
        textAlign: 'center',
        color: '#484848',
        fontSize: "18px",
        maxWidth: '600px',
        padding: '5px'
      }}> {serviceDownMsg}
      </div> : null}
    </>
  );
}


export default Language;