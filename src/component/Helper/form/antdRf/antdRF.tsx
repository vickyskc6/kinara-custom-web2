import React, { Fragment, useCallback,useRef, } from "react";
import "./antdRf.less";
import '../../../Login-Reg/MobilNumber/Mobile.css';
import '../../../../App.less';
import '../../mobile/mobile.css'
import OtpInput from "react-otp-input";
import {
  Form,
  Input,
  Slider,
  Select as antdSelect,
  Radio as antdRadio,
  Switch as antdSwitch,
  Cascader,
  Checkbox as antCheckBox,
  message,
} from "antd";
import "antd/dist/antd.css";
import validate from "validate.js";
import SuccessTIckMark from "../../successTickMark/SuccessTIckMark";
import { isMobileDevice } from "../../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import { customeGet } from "../../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import { removeSpecialCharacter } from "../Validation/Validate";

interface ElementProps {
  input: any;
  meta: { touched: boolean; invalid: boolean; error: any; dirty: boolean, pristine: boolean };
  children: any;
  formItemStyle: object;
  isNumber: boolean;
  formItemLayout: object;
  numInputs: any;
  tooltipVisible: boolean;
  overrideStyle: boolean;
  label: any;
  labelType?: any;
  placeholder: any | string;
  open: boolean;
  businessData: object[];
  hasFeedback: boolean;
  labelOne?: string | any;
  labelTwo?: string | any;
  minLength: number;
  maxLength: number;
  step?: number;
  type?: String;
  colon: boolean;
  typeOfData: string;
  inputRef?: (value: string) => void | any;
  onInputBlur: (value: any) => void;
  cType: any;
  cascaderProps: any;
  toolTipLabel: any;
  placeholderCenterAlign?: string;
  smallTextLabel?: boolean;
  moreSpace?: boolean;
  fontBold?: boolean;
  isBgColor?: any;
  valType?: any;
  NumberPropertyType?: any;
  defaultValue?: any;
  isEmail?: any;
  maxVal?: any;
  errorMsg?: string;
  rupeesFormate?: boolean;
  lineHeightSmall: boolean;
  id: string;
  disabledField?: any;
  textAlign?: any;
  removeSpecialChar?: boolean;
  upperCase?: boolean, disabledTextField?: boolean,
  callBack?: (param?:any) => void, onChangeHandler?: () => void;

}

//input label render

//input label bottom border add

export let combinedLabel = (
  labelOne: string,
  labelTwo: string,
  smallTextLabel?: boolean,
  moreSpace?: boolean,
  spaceBetween?: boolean,
) => {
  const isMobile = isMobileDevice()
  let addSpaceToCombineLabel = moreSpace ? "combineLabelMoreSpace" : "",
    hideLabel = !labelOne && !labelTwo ? "disPlayNone" : '',
    spaceBetweenLbl = spaceBetween ? "spaceBetween" : "";
  if(!labelOne && !labelTwo)return null;
  return (
    <div className={`label_wraper ${addSpaceToCombineLabel} ${hideLabel} ${isMobile ? 'mobileDevLabel' : ''} ${spaceBetweenLbl}`}>
      <span
        className={`antdRf_label_light`}
        id={smallTextLabel ? "smallLabelText" : ""}
      >
        {labelOne}
      </span>
      <span
        className="antdRf_label_strong"
        id={smallTextLabel ? "smallLabelText" : ""}
      >
        {labelTwo}
      </span>
    </div>
  );
};

//render input and select fields

export const RenderField = (Component: any, cType = "text") => ({
  input,
  meta,
  minLength,
  maxLength,
  children = null,
  formItemStyle = {},
  formItemLayout = {},
  hasFeedback,
  label,
  labelType,
  open,
  type,
  labelOne,
  placeholder,
  NumberPropertyType,
  labelTwo,
  colon = false,
  businessData,
  isBgColor,
  inputRef = () => null,
  onInputBlur,
  smallTextLabel,
  moreSpace,
  maxVal = false,
  fontBold,
  rupeesFormate = false,
  isEmail,
  defaultValue, lineHeightSmall, id,
  //error msg used to maximum loan amound component in this fun type number type
  errorMsg,
  textAlign,
  removeSpecialChar = false,
  ...rest
}: ElementProps) => {
  //morespace id

  let moreSpaceAndBoldText =
    fontBold && moreSpace ? "addMoreSpaceToAntdIput" : "";
  let moreSpaceAntdFormItem =
    fontBold && moreSpace ? "addMoreSpaceToAntdFormItem" : "";


  const hasError = (meta.touched || meta.invalid) && meta.error !== 'Required Field !';

  let { value: { value } } = input;
  let valueProp: any = {};
  if (cType === "checkBox" || cType === "switch") {
    valueProp["checked"] = value ? value : undefined;
  } else {
    valueProp[value] = value ? value : undefined;
  }
  if (value && value.toString().length === 8 && !isNaN(value) && value.toString().includes('100')) {
    let first = value.slice(0, 4);
    let last = value.slice(4);
    value = first === last ? first : value;
  }

  let labelHeight = lineHeightSmall ? 'ant-form-item-label' : '';
  if (textAlign) moreSpaceAndBoldText += ` inputTextAlign`;
  if (rest.disabledTextField) moreSpaceAndBoldText += ` disabledTextField`
 const valueProps = cType === 'checkBox' ? {checked:value,defaultChecked:value} : {value:value && rupeesFormate ? Number(value).toLocaleString('en-IN') : value}
  return (
    <Form.Item
      {...formItemLayout}
      className={labelType ? `singleLabel ${labelHeight}` : ""}
      id={moreSpaceAntdFormItem}
      htmlFor={''}
      label={label ? label : combinedLabel(labelOne, labelTwo, smallTextLabel, moreSpace)}
      validateStatus={hasError ? "error" : "success"}
      hasFeedback={hasFeedback && hasError}
      help={hasError && meta.error}
      style={{ ...formItemStyle }}
      colon={colon}
    >
      <Component

        className={`antdRF_input_txt ${moreSpaceAndBoldText}`}
       {...valueProps}
        defaultValue={defaultValue}
        placeholder={placeholder}
        disabled={customeGet(input, 'value.valueInfo.existingCustoVal', null) || rest.disabledField ? true : false}
        maxLength={maxLength}
        autoComplete="off"
        onChange={(fieldValue: any) => {
          if (cType === "checkBox") {
            if(rest?.callBack)rest?.callBack(fieldValue.target.checked)
            input.onChange({
              type: value?.type ? value?.type : "Boolean",
              value: fieldValue.target.checked,
              valueInfo: {}
            });
          } else if (cType === "switch") {
            input.onChange({
              type: value.type ? value.type : "Boolean",
              value: fieldValue,
              valueInfo: validate.isEmpty(value.valueInfo)
                ? {}
                : value.valueInfo,
            });
          } else if (cType === "select") {
            input.onChange({
              type: value.type ? value.type : "String",
              value: fieldValue,
              valueInfo: !validate.isEmpty(value.valueInfo)
                ? value.valueInfo
                : {},
            });
          } else if (type === "text") {
            let inputVal = fieldValue.target.value;
            let valueInformation;
            // eslint-disable-next-line no-useless-escape
            var valid = /\@(?!(me|mac|icloud|gmail|googlemail|hotmail|live|msn|outlook|yahoo|ymail|aol)\.)/.test(
              fieldValue.target.value.toLowerCase()
            );
            if (valid) valueInformation = { emailType: "EMT02" };
            else valueInformation = { emailType: "EMT01" };
            inputVal = inputVal.replace(/[^A-Za-z0-9_ @.,:;'")(*%$_!/#&+-]/gi, "");
            if (rest.upperCase) inputVal = inputVal.toUpperCase()
            if (!removeSpecialChar) {
              input.onChange({
                value: inputVal,
                type: "String",
                valueInfo: valueInformation && isEmail ? valueInformation : {},

              });

            } else {
              inputVal = removeSpecialCharacter({ value: inputVal });
              input.onChange({
                value: inputVal,
                type: "String",
                valueInfo: valueInformation && isEmail ? valueInformation : {},

              });

            }
          } else if (type === "number") {
            // 
            let maximumValue, fieldValueWithoutComma = fieldValue.target.value.replace(/[,]/gi, '')
            if (maxVal && fieldValueWithoutComma && !isNaN(fieldValueWithoutComma)) {
              // maxValue= maxVal >= fieldValue.target.value ? fieldValue.target.value:"";
              // maximumValue = fieldValue.target.value;
              if (maxVal >= parseInt(fieldValueWithoutComma) || !fieldValueWithoutComma) {
                maximumValue = fieldValueWithoutComma;
              } else if (maxVal < parseInt(fieldValueWithoutComma)) {

                message.warn(errorMsg)
              }

            } else if (!isNaN(fieldValueWithoutComma)) {
              maximumValue = fieldValue.target.value
            }

            let propertyNumType = NumberPropertyType ? NumberPropertyType : "";
            if ((!isNaN(parseInt(maximumValue)) || !isNaN(maximumValue))) {
              input.onChange({
                value: maximumValue ? maximumValue.replace(/[,.]/gi, "") : '',
                type: "number",
                valueInfo: { propertyNumType },
              });
            }
          }


        }}
        // onBlur={(fieldValue: any) => onInputBlur && onInputBlur(fieldValue)}

        {...rest}
        children={children}
        ref={(refValue: string) => inputRef && inputRef(refValue)}
      />
      <span
        className="antRf_tickMark"
        id={value && value.toString().length >= minLength && value.toString().trim() !== "" && !meta.error ? "show" : ""}
      >
        <SuccessTIckMark />
      </span>
    </Form.Item>
  );
};

export const CascaderHelper = (props: ElementProps) => {
  const {
    input,
    cascaderProps,
    formItemStyle,
    meta,
    label = null,
    hasFeedback,
  } = props;
  const hasError = meta.dirty && meta.invalid;
  return (
    <Form.Item
      label={label ? label : null}
      validateStatus={hasError ? "error" : "success"}
      hasFeedback={hasFeedback && hasError}
      help={hasError && meta.error}
      style={{ ...formItemStyle }}
    >
      <Cascader
        value={input.value ? input.value : undefined}
        onChange={input.onChange}
        {...cascaderProps}
      />
    </Form.Item>
  );
};

// dashed input field

export const DashedInputField = (props: ElementProps) => {

  let {
    // numInputs,
    input,
    meta,
    formItemStyle = {},
    hasFeedback,
    maxLength,
    label,
    labelOne,
    labelType,
    labelTwo,
    isNumber,
    smallTextLabel = false,
    valType = 'number',
    defaultValue,
    placeholder
  } = props;
  const hasError = meta.dirty && meta.invalid;
  let {
    value: { value },
  } = input;
  if (input.name.toLowerCase().includes('pincode')) valType = 'String'

  if (defaultValue && defaultValue.value) {
    input.onChange({
      value: defaultValue.value,
      type: valType,
      valueInfo: {}
    })
  }
  return (
    <Form.Item
      className={labelType ? "singleLabel" : ""}
      label={label ? label : combinedLabel(labelOne, labelTwo, smallTextLabel)}
      validateStatus={hasError ? "error" : "success"}
      hasFeedback={hasFeedback && hasError}
      // help={hasError && meta.error}
      style={{ ...formItemStyle }}
    >
      <OtpInput
        numInputs={maxLength}
        isDisabled={(defaultValue && defaultValue.value) || (input.value.valueInfo && input.value.valueInfo.existingCustoVal) ? true : false}
        value={value}
        onChange={(pin: any) => {
          if (isNaN(pin)) { }
          else if (!isNaN(pin)) input.onChange({ value: pin, type: valType, valueInfo: {} })
        }
        }
        isInputNum={isNumber}

        containerStyle={"antdRf_Dashed_input"}
        placeholder={placeholder}

      />
      <span
        className="antRf_tickMark"
        id={(value && value?.length === maxLength && !meta.error) || (defaultValue && defaultValue?.value?.toString().length === maxLength) ? "show" : ""}
      >
        <SuccessTIckMark />
      </span>
    </Form.Item>
  );
};

//list of inputs


export const BusinessTypeHandler = ({
  input,
  meta,
  labelOne,
  labelTwo,
  businessData,
  typeOfData,
  overrideStyle,
  disabledField, callBack,
  isBgColor, ...rest
}: ElementProps) => {

  const valueHandler = (onChangeValue: any) => {
    if (callBack) callBack();
    if (rest.onChangeHandler) { rest.onChangeHandler(); };
    return input.onChange({
      value: onChangeValue.value ? onChangeValue.value : onChangeValue,
      type: "String",
      valueInfo: {},
    });

  };
  let { value: { value } } = input;

  //asscenting order business data
  let accentingData = businessData.sort((a: any, b: any): any => {
    if (a < b) {
      return -1;
    }
    if (a > b) {
      return 1;
    }
    return 0;
  });

  //if value includes accendingData
  if (value && accentingData.length && !accentingData.includes(value) && (typeof accentingData[0] !== 'object')) {
    input.onChange({});
  }
  const listItemSelectedItialRef = useRef<any>()


  //use ref 

  const selectedValueHandler = useCallback((element: any) => {
    if (element !== null) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, []);

  let backgroundNone = isBgColor ? "" : 'bgTransferrent';




  const updateHandler = (e: any, onChangeValue: any) => {

    e.preventDefault();
    let { code, key, keyCode } = e;
    if (code === 'Enter' || key === 'Enter' || keyCode === 13) {
      if (rest.onChangeHandler) { rest.onChangeHandler(); }

      return input.onChange({
        value: onChangeValue.value ? onChangeValue.value : onChangeValue,
        type: "String",
        valueInfo: {},
      });
    }
  }


  return (
    <>
      {/* <button onClick={currentSelectedHandler}></button> */}
      <div className="card_message_wraper">
        {combinedLabel(labelOne, labelTwo)}
      </div>
      <div
        className={`listOf_business_wraper ${backgroundNone} `}
        id={overrideStyle ? "override_wraper" : ""}
      >
        <ul
          className={`listOf_business `}
          id={overrideStyle ? "overrideStyle" : ""}
        >
          {businessData.length ? (
            accentingData.map((onChangeValue: any, index: number) => {
              return (
                <Fragment key={index}>
                  <li onClick={() => valueHandler(onChangeValue)}
                    id='listItem'
                    ref={(value && value === onChangeValue) || (value && value === (onChangeValue && onChangeValue.value ? onChangeValue.value : '')) ? selectedValueHandler : listItemSelectedItialRef}
                    className={(customeGet(input, 'value.valueInfo.existingCustoVal', null)) || (disabledField) ? 'listItemDisable' : ""}
                  >
                    <div onKeyUp={(e) => updateHandler(e, onChangeValue)} >
                      <p tabIndex={0}
                        className={(value && value === onChangeValue) || (value && value === (onChangeValue && onChangeValue.value ? onChangeValue.value : '')) ? "addBackground" : ""}
                      >
                        <span>{onChangeValue && onChangeValue.label ? onChangeValue.label : onChangeValue}</span>
                      </p>
                    </div>
                    <span className="businessType_double_circle">
                      <span></span>
                    </span>
                  </li>
                </Fragment>
              );
            })
          ) : (
            <span className="loading_msg center">Loading ...</span>
          )}
        </ul>
      </div>
    </>
  );
};

//slider Range picker

export const RangerPicker = (props: ElementProps) => {
  const {
    input,
    // meta,
    // label = null,
    labelOne,
    labelTwo,
    minLength,
    maxLength,
    tooltipVisible,
    step,
    toolTipLabel,
    smallTextLabel,
  } = props;
  let {
    value: { value },
  } = input;
  return (
    <>
      {combinedLabel(labelOne, labelTwo, smallTextLabel)}
      <Slider
        value={value ? value : undefined}
        onChange={(val: any) =>
          input.onChange({ value: val, type: "number", valueInfo: {} })
        }
        min={minLength}
        max={maxLength}
        step={step}
        className="custom_slider"
        tooltipVisible={tooltipVisible}
        tipFormatter={(val): any => `${toolTipLabel}`}
        tooltipPlacement={"topLeft"}
      />
    </>
  );
};

//mobile number with extention
interface MobileInputProps {
  input: any;
  meta: any;
  labelOne: string;
  labelTwo: string;
  minLength: any;
  maxLength: any;
}
export const MobileNumber = (props: MobileInputProps) => {
  const { input, meta, labelOne, labelTwo } = props;

  let tickMarkVisibility = meta.error ? "mobileNumTickMarkHide" : "";

  const mobileNumberHandler = (e: any) => {
    let isValidMobileNum = e.target.value;
    if (!isNaN(isValidMobileNum)) {
      input.onChange({
        value: isValidMobileNum,
        type: "String",
        valueInfo: {},
      });
    }
  };

  let mobileNumLabelHide = !labelOne && !labelTwo ? "disPlayNone" : ''

  return (
    <>
      <div className={`antd_mobileNumber_label ${mobileNumLabelHide}`}>{combinedLabel(labelOne, labelTwo)}</div>
      <input
        type="text"
        defaultValue={"+91"}
        className="mobleExtention "
        disabled
      />
      <input
        placeholder={'Type here'}
        type="phone"
        onChange={(e) => mobileNumberHandler(e)}
        className="mobleNumber_tenDigit mobileNumber input_txt"
        maxLength={10}
        value={isNaN(input.value.value)?'':input.value.value}
      />

      <span className={`tick_mark ${tickMarkVisibility}`}>
        <SuccessTIckMark />
      </span>
    </>
  );
};


//connect antd element with redux-form
export const TextBox = RenderField(Input);

//password field
export const Password = RenderField(Input.Password);

//conenct antd element with redux-form
export const TextAreaHelper = RenderField(Input.TextArea);

//select component
export const SelectHelper = RenderField(antdSelect, "select");

//rupees input field

//select option helper
// export const SelectHelper = antdSelect;

//Radio.Group Wrapper
export const RadioWrapper = RenderField(antdRadio.Group);

//export radioHelpers
export const Radio = antdRadio;

//Upload wrapper with redux-form
// export const UploadHelper = RenderField(Upload);

//Switch wrapper
export const Switch = RenderField(antdSwitch, "switch");

//checkbox connector
export const Checkbox = RenderField(antCheckBox, "checkBox");

//Option Helper for Select Widget
export const Option = antdSelect.Option;

//range Picker

// export const RangerPicker = RenderRangerPicker(Slider)
