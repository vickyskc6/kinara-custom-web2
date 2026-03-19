import React from "react";
import { useMonthAndYearTranslation } from "../../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import ButtonControls from "./plusAndMinusButton";
import ValueButton from "./ValueShowButtons/ValueButton";

interface Props {
  input: any;
  meta: { touched: boolean; error: boolean; visited: boolean };
  rest?: any;
  labelTwo: string;
}

const IncrementDegrement = ({ input, meta, labelTwo, ...rest }: Props) => {
  // input.onChange("");


  let { MonthLabel, YearLabel, values } = useMonthAndYearTranslation()
  let language = values;

  //year update handler
  const YearHandler = (update: any, e: any) => {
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

  //month update  handler
  let MonthHandler = (updateMonth: any, e: any) => {
    e.preventDefault();
    let value = parseInt(updateMonth);

    input.onChange((previousValue: any) => {
      if (previousValue) {
        if (previousValue?.value.Month >= 0) {
          return {
            ...previousValue,
            value: {
              ...previousValue.value,
              Month: previousValue.value.Month + value,
            },
          };
        } else if (previousValue?.value.Year >= 0) {
          return {
            ...previousValue,
            value: {
              ...previousValue.value,
              Year: previousValue.value.Year,
              Month: value,
            },
          };
        }
      } else {
        return {
          value: {
            Month: value,
          },
          type: "number",
          valueInfo: {},
        };
      }
    });
  };
  let { value } = input;

  return (
    <div style={{ marginBottom: "3px" }} className='howOldYourBusiness_container'>
      <p className="increment_degrement_label howOldYourbusinessLab">{labelTwo}</p>
      <div className="Increment_degrement_wraper">
        <div className="howOldBusiness_wrapper">
          {/* year selecotr */}
          <ButtonControls
            sign={"−"}
            updateVal={(update: any, e: any) => YearHandler(update, e)}
            value={value.value?.Year ? value.value.Year : 0}
          />
          <ValueButton
            number={value.value?.Year ? value.value.Year : 0}
            letters={YearLabel}
            language={language}
          />
          <ButtonControls
            sign={"+"}
            updateVal={(update: any, e: any) => YearHandler(update, e)}
            maxVal={100}
            value={value.value?.Year ? value.value.Year : 0}

          />
        </div>

        {/* month selector */}
        <div className="howOldBusiness_wrapper">
          <ButtonControls
            sign={"−"}
            updateVal={(updateMonth: any, e: any) =>
              MonthHandler(updateMonth, e)
            }
            value={value.value?.Month ? value.value.Month : 0}
          />
          <ValueButton
            number={value.value?.Month ? value.value.Month : 0}
            letters={MonthLabel}
            language={language}
          />
          <ButtonControls
            maxVal={11}
            sign={"+"}
            updateVal={(updateMonth: any, e: any) =>
              MonthHandler(updateMonth, e)
            }
            value={value.value?.Month ? value.value.Month : 0}
          />
        </div>
      </div>
    </div>
  );
};

export default IncrementDegrement;
