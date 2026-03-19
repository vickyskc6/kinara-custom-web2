import React from "react";
import SuccessTIckMark from "../../../successTickMark/SuccessTIckMark";
import './valueButton.css'

interface Props {
  number: number | any;
  letters: string;
  language?:any;
}

const ValueButton = ({ number, letters,language }: Props) => {
  let numberValue = parseInt(number)
  return (
    <div className="show_Year_month" id={numberValue > 0 ?'Year_color_add' :''} >
      <span className={numberValue > 0 ? 'show_year' :'hide_year'}>
        <SuccessTIckMark />
      </span>
      <span  className='numbers_Year' id={letters ? '': 'numbers_YearStyleOverride'}>{numberValue}</span>
      <span className='years_letters' id={language === 'English' ? '' :'smallText'}>{letters}</span>
    </div>
  );
};

export default ValueButton;
