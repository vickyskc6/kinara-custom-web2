import React from "react";
import { useExistingCustomer } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import './BackButton.css'
interface Props { back: () => void, text?: boolean; }

const BackButton = ({ back, text = false }: Props) => {
  let txt= text ? 'exittextMsg':'';
  let {foreCloseDetail:{exit:exitLabel}} = useExistingCustomer();
  let isEng = exitLabel.includes('Exit')?'':'smallText'
  return (
    <>
      <button className={`Back_btn ${txt} ${isEng}`} onClick={back}  title="back-button" >
        {text ? exitLabel : <svg
          width="9"
          height="14"
          viewBox="0 0 9 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7.16684 13.5L8.69434 11.9725L3.73267 7L8.69434 2.0275L7.16684 0.5L0.666836 7L7.16684 13.5Z"
            fill="#CC363F"
          />
        </svg>}
      </button>
    </>
  );
};

export default BackButton;
