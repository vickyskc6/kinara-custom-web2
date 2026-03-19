import React from "react";

import ButtonControls from "./plusAndMinusButton";
import ValueButton from "./ValueShowButtons/ValueButton";

interface Props {
  input: any;
  meta: { touched: boolean; error: boolean; visited: boolean };
  rest?: any;
  labelOne: string;
  labelTwo: string;
  label:any;
  maxVal:any
}

const BankAccountCounts = ({ input, meta,label, labelOne, labelTwo,maxVal, ...rest }: Props) => {
  //year update handler
  const accountsHandler = (update: any, e: any) => {
    
    e.preventDefault();
    let value = parseInt(update);
    input.onChange((previousValue: any) => {
      if (previousValue) {
      
        if (previousValue.value.Year >= 0) {
          return {
            value: {
              ...previousValue.value,
              Year: previousValue.value.Year + value,
            },
            type: "number",
            valueInfo: {},
          };

        } else if (previousValue.value.Month >= 0) {
          return {
            value: {
              ...previousValue.value,
              Month: previousValue.value.Month,
              Year: value
            },
            type: "number",
            valueInfo: {},
          };
        }
      } else {
        return {
          value: {
            Year: value,
          },
          type: "number",
          valueInfo: {},
        };
      }
    });
  };


  let { value } = input;
  

  return (
    <div style={{ marginBottom: "3px" }} className='Bank_Counts_Container'>
      <p className="increment_degrement_label howOldYourbusinessLab">{labelOne}</p>
      <p className="increment_degrement_label howOldYourbusinessLab">{labelTwo}</p>
      {/* <div className="Increment_degrement_wraper"> */}
        <div className="Bank_Counts_wrapper">
          {/* year selecotr */}
          <ButtonControls
            sign={"−"}
            updateVal={(update: any, e: any) => accountsHandler(update, e)}
            value={value.value?.Year ? value.value.Year : 0}
            existingValue ={value.valueInfo&&value.valueInfo.existingCustoVal?true :false}
          />
          <ValueButton
            number={value.value?.Year ? value.value.Year : 0}
            //for bank account count send accounts as label
            letters={label}
            
          />
          <ButtonControls
            sign={"+"}
            updateVal={(update: any, e: any) => accountsHandler(update, e)}
            maxVal={maxVal?maxVal:100}
            value={value.value?.Year ? value.value.Year : 0}
            existingValue ={value.valueInfo&&value.valueInfo.existingCustoVal?true :false}

          />
        </div>


      {/* </div> */}
    </div>
  );
};

export default BankAccountCounts;
