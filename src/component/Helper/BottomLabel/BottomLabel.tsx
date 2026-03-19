import React from "react";
import "./bottomLabel.css";
import { convertNumberToWords } from '../numberToLetters/NumbersToLetters';


interface Props {
  rupees ?: any;
  moneySign ?: string;
  label?:string
}

const BottomLabel = ({ rupees, moneySign }: Props) => {  
  return (
    <>
      <div className={`bottom_text_NumToLetter `}  >
        <p className="Bold_text">{rupees ?convertNumberToWords(rupees) : 'Zero' }</p>
        <p className='monthWithSymbol'>{moneySign}</p>
      </div>
    </>
  );
};

export default BottomLabel;
