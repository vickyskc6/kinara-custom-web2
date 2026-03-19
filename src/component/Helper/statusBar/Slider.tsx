import React from "react";
import { Slider } from "antd";
import "./slider.less";
import successTickMark from '../../../assets/images/TickMark.svg'
interface Props {
  step: number;
  value: number;
}
const SliderStatus = ({ step = 5, value }: Props) => {
  let marks = {
    20: <img loading='lazy' src={successTickMark} alt="tickMarl" />,
    40: <img loading='lazy' src={successTickMark} alt="tickMarl" />,
    60: <img loading='lazy' src={successTickMark} alt="tickMarl" />,
    80: <img loading='lazy' src={successTickMark} alt="tickMarl" />,
    100:<img loading='lazy' src={successTickMark} alt="tickMarl" />,
  };
  return (
    <>
      <Slider
        marks={marks}
        step={step}
        value={value}
        className="slider"
        tipFormatter={(value) => null}
        tooltipVisible={false}
        // disabled={true}
      />
    </>
  );
};

export default SliderStatus;
