import React from "react";
import "./button.css";
import { debounceMethod } from "../helperMethod";
interface Props {
  name: String;
  symbol?: Boolean | undefined;
  appStart?: any;
  color?: boolean;
  forawardArr?: boolean;
  smallText?: any;
  loadingNextBtn?: any; callUs?: any;
  xlongBtn?:boolean;
}

const Button = ({ name, symbol, appStart, color, forawardArr, smallText = false, loadingNextBtn, callUs,xlongBtn=false }: Props) => {
  let colorVal = color ? "addClass" : "";
  let addSymbols = forawardArr ? 'addSymbols' : '';
  // let isLoadinBtn = loadingNextBtn ? 'loadingBtn' :'';


  let nexButtonLoading = loadingNextBtn ? 'buttonLoading' : '';
  let longButton = xlongBtn ? 'x-longBtn' :''
  let isMobileDeviceAvail = (typeof window.orientation !== "undefined") || (navigator.userAgent.indexOf('IEMobile') !== -1);
  let isMobileButton = isMobileDeviceAvail?'isMobileViewBtn':''

  return (
    <>
      <button
        onClick={()=>debounceMethod({callBack:appStart,delay:350})}
        className={`lg-btn ${colorVal} ${addSymbols} ${nexButtonLoading}${longButton} ${isMobileButton}`}
        disabled={color || loadingNextBtn}
        id={smallText ? 'smallText' : ''}
        type='button'
        title="next-button"
      >
        {callUs ? <a className='callUsRedirect' href='tel:1-800-103-2683'>{name}</a> : name}
        {forawardArr ? (
          <svg
            width="10"
            height="16"
            viewBox="0 0 10 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.4998 0.5L0.737305 2.2625L6.46231 8L0.737305 13.7375L2.4998 15.5L9.99981 8L2.4998 0.5Z"
              fill="white"
            />
          </svg>
        ) : (
          ""
        )}
      </button>
    </>
  );
};

export default Button;
