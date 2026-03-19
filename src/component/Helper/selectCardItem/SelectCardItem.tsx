import React, { Fragment } from "react";
import "./selectCardItem.css";
import { combinedLabel } from "../form/antdRf/antdRF";
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";

interface Props {
  data: any;
  input: any;
  meta: { touched: boolean; error: string; dirty: boolean };
  dataName: string;
  labelOne?: string | any;
  labelTwo?: string | any;
  sizeCard: string;
  leftAlign?: any;
  centerAlignCard?: string;
  callbackFun?: (val: any) => void;
  defaultValues?: any;
  smallText?: any; isEducationComponent?: boolean; resetValue?: Boolean; disabledField?: any;
  spaceBetween?: boolean
  uncheck?: boolean,showLabel?:boolean
}

const SelectCardItem = ({
  data,
  input,
  meta,
  leftAlign,
  dataName,
  labelOne,
  labelTwo,
  sizeCard,
  centerAlignCard,
  callbackFun,
  defaultValues = false,
  smallText, isEducationComponent = false, resetValue = false, disabledField,
  spaceBetween = false,
  showLabel= false,
  uncheck = false
}: Props) => {
  const onChangeHandler = (value: any) => {
    if (uncheck && value.value && input.value.value && value.value.toLowerCase() === input.value.value.toLowerCase()) return input.onChange({
      value: '',
      type: 'String',
      valueInfo: {}
    })
    if (!defaultValues) {
      if (callbackFun) callbackFun(value);
      const valueIn = value.label === "Registration Documents" ? true : false;
      if (resetValue && input.name === "businessDetails.Applicant_BusinessAddrProof" && valueIn) return;

      return input.onChange({
        value: (value.value && value.label && value.value) || value[dataName],
        type: "string",
        valueInfo: { value: value.id ? value.id : value.value, rest: value.rest ? value.rest : null },
      });
    }
  };
  if (defaultValues && (defaultValues !== input.value.value)) {
    input.onChange({ value: defaultValues, type: "string", valueInfo: {} });
  }

  let smallTextString = smallText ? 'mdTextCard' : '';
  return (
    <Fragment>
      <div className={`cardLabel ${leftAlign}`}>
        {combinedLabel(labelOne, labelTwo, false, false, spaceBetween)}
      </div>
      <div className={`card_container ${centerAlignCard}`}>
        {data.length ? (
          data.map((value: any, index: number) => {
            const getExistingVal = customeGet(input, 'value.valueInfo.existingCustoVal', null)
            let disabledCard = (getExistingVal &&input?.value&& input?.value?.value?.toString().toLowerCase() !== (value[dataName] || defaultValues)?.toLowerCase()) || disabledField ? 'listItemDisable' : ''
            const bgColor = (customeGet(input,'value.value',null)?.toString()?.toLowerCase() === customeGet(value,dataName,null)?.toString().toLowerCase()) || ((input?.value && input?.value?.valueInfo?.value === (value?.id !== undefined ? value?.id : '0')) || (value?.value && value?.label && input?.value?.value === value?.value))
            return (
              <div
                key={index}
                className={`card_item ${sizeCard} ${smallTextString}  ${disabledCard}`}
                onClick={() => onChangeHandler(value)}
                id={bgColor ? "Success_bg" : ""}
              >
                <span className="card_item_span">{showLabel? value.label : value[dataName]}</span>
              </div>
            );
          })
        ) : (
          <span className="loading_msg">{"Loading ..."}</span>
        )}
      </div>
    </Fragment >
  );
};
export default SelectCardItem;
