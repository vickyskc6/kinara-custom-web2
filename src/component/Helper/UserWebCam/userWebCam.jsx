import React, { useState, useRef, useCallback, useEffect } from "react";
import "./webcam.css";
import Webcam from "react-webcam";
import CameraIcon from "../../../assets/images/userImageCamera.svg";
import pensilIcon from "../../../assets/images/pensil.svg";
import { api } from '../../../baseUrl/baseUrl';
import { uploader } from '../../../constant/Api';
import ModalWindow from '../../../Modal/Moda';
import Spinner from '../../Helper/spinner/Spinner';
import { useLocation } from 'react-router-dom';
import useWebLastAccessScreen from '../../../customeHooks/lastAccessScreen/useWebLastAccessScreen';
import { combinedLabel } from '../../Helper/form/antdRf/antdRF';
// import SuccessTIckMark from '../../Helper/successTickMark/SuccessTIckMark';
import { useCustomeButtonControls } from '../../../customeHooks/buttonControls/buttonControls';
import { useEligibilityCheck } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import { livelinessCheck } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
import { message } from "antd";

const UserWebCam = ({ fineName, input, labelOne, labelTwo }) => {
  const [openCam, setOpenCam] = useState(false);
  const [src, setImageSrc] = useState(null);
  const [loading, setloading] = useState(false)
  const webcamRef = useRef(null);

  const openCamera = () => {
    setOpenCam(!openCam);
    // setImageSrc(null)
  };

  let location = useLocation();
  let currenPath = location.pathname;
  useWebLastAccessScreen(currenPath);
  const closeCamera = useCallback(() => {

    const imageSrc = webcamRef.current.getScreenshot({width: 1920, height: 1080});
    console.log(imageSrc);
    setOpenCam(false);

    setImageSrc(imageSrc);
  }, [webcamRef]);

  const reOpen = () => {
    setImageSrc(null);
    setOpenCam(true)
  }

  useEffect(() => {

    if (input && input.value && input.value.value) setImageSrc(input.value.value)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  let statusVal = fineName === 'applicantPhoto' ? 29 : 54;
  let isValidPage = src ? true : false;
  useCustomeButtonControls(true, statusVal, isValidPage);

  const { capture } = useEligibilityCheck();

  useEffect(() => {
    if (src && src.includes('data:image/jpeg;base64,')) {
      setloading(true)
      let remove = `data:image/jpeg;base64,`;
      let trimValue = src.replace(remove, "");
      let data = {
        data: trimValue,
        contentType: 'image/jpeg',
        fileName: fineName,
      };
      JSON.stringify(data);
      api({ url: uploader, method: "post", data: data })
        .then((res) => {
          let { url } = res.data;

          return livelinessCheck({ url })
        }).then((resp) => {
          if (resp.status && resp?.data?.isLive && !resp?.data?.multipleFacesDetected) {
            const { url } = resp;
            input.onChange({
              value: url,
              type: 'image/jpeg',
              valueInfo: { imageUrl: url, name: fineName, imageInfo: { imageName: 'fineName', imageType: 'image/jpeg' } }

            })
          } else {
            setImageSrc(null)
            throw new Error(resp.message ? resp.message : 'Liveliness check failed. Please ensure proper lighting and try once more.')
          }
          setloading(false)
        })
        .catch((err) => {
          setImageSrc(null);
          message.info(err?.message)
          setloading(false);

        })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src])

  return (
    <>
      {combinedLabel(labelOne, labelTwo)}
      <div
        className="outer"
        onClick={src === null ? openCamera : () => { return null }}

      >
        <div className={src === null ? "innerCard" : "innerCardImage"}>
          {src === null ? (
            <span className='cameIcon' style={{ backgroundColor: openCam === true ? "" : "#cc363f", borderRadius: 5, cursor: "pointer" }}>
              {openCam === true ? (
                <Webcam
                  height={180}
                  width={280}
                  audio={false}
                  ref={webcamRef}
                  screenshotFormat="image/jpeg"
                  screenshotQuality={2.0}
                  imageSmoothing={true}
                />
              ) : (
                <img loading='lazy' className={"imageCaptureIcon"} src={CameraIcon} alt="camera" />
              )}
            </span>
          ) : (
            <>
              <span style={{ position: "absolute", top: 0, right: 0, backgroundColor: "#cc363f", borderRadius: "50%", width: "36px", height: "36px", padding: "8px" }}>
                <img loading='lazy' src={pensilIcon} alt="" width={20} onClick={reOpen} />

              </span>
              <img loading='lazy' src={src} alt={'userimage'} style={{ display: "block" }} width={280} height={180} />
            </>
          )}
          {openCam !== true && src && <span className={'webCameTickMark'}>{/* <SuccessTIckMark /> */}</span>}
        </div>
        {openCam === true ? <button className={'webCameCaptureBtn'} onClick={closeCamera}>{capture}</button> : ''}
      </div>
      {loading ? <ModalWindow closeModal={() => ''} spinner={loading ? <Spinner /> : ""} /> : ''}
    </>
  );
};

export default UserWebCam;
