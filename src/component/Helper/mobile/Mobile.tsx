/* eslint-disable react-hooks/exhaustive-deps */
import { message } from "antd";
import React, { useState, useEffect } from "react";
import { validateMobile } from "../form/Validation/Validate";
import "./mobile.css";
import SuccessTickMark from "../successTickMark/SuccessTIckMark";
import { connect, useDispatch, useSelector } from "react-redux";
import { useLoginRegPage } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage';
import { mobileNumberGet } from "../../../store/actions/loginRegister";
interface Props {
}


const MobileInput = (props: Props) => {
  const [mobileNumber, setmobileNumber] = useState<string | number | any>("");
  const dispatch = useDispatch();
  const [visibility, setvisibility] = useState('');
  const mobileNumVal = useSelector((state: any) => state.loginReg.mobileNumber)
  useEffect(() => {
    if (validateMobile(mobileNumber)) {
      setvisibility("hide");
      if (mobileNumber?.length === 10) {
        message.error("Invalid Mobile Number !");
      }
    }else setvisibility('')
  }, [mobileNumber]);

  useEffect(() => {
    setmobileNumber(mobileNumVal.value)
  }, [mobileNumVal.value])


  let { mobileNumbeOtpSend } = useLoginRegPage()

  //get mobileNum and update local state
  let customerPhNumber = (e: any) => {
    if (!isNaN(e.target.value)) {
      setmobileNumber(e.target.value);
      dispatch(mobileNumberGet({ value: e.target.value, type: "number", valueInfo: {} }));

    }
  };




  return (
    <>
      <input
        className="mobleExtention input_txt "
        type="text"
        defaultValue={"+91"}
        maxLength={3}
        readOnly={true}
      ></input>
      <input
        className="mobileNumber input_txt "
        type="text"
        value={mobileNumber ? mobileNumber : ""}
        maxLength={10}
        required
        onChange={(e) => customerPhNumber(e)}
        placeholder={"Type here"}
        autoFocus={true}
      ></input>
      <span className={`tick_mark ${visibility} `}>
        <SuccessTickMark />
      </span>
      <p className='mobileNum_msg'>
        {mobileNumbeOtpSend}
      </p>
    </>
  );
};
const mapStateToProps = (state: any) => {
  return {
    mobileNumVal: state.loginReg.mobileNumber,
  };
};

export default connect(mapStateToProps, null)(MobileInput);
