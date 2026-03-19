import React, { useState, useEffect, useRef } from "react";

import { combinedLabel } from "../form/antdRf/antdRF";
import { api, serviceApi } from "../../../baseUrl/baseUrl";
import pensilIcon from "../../../assets/images/pensil.svg";
import {
  parsePanCard,
  uploader,
  parseAdharcard,
  parseVoterId,
  parsePassport,
  parseDLValues,
  gstParserApiRequest,
} from "../../../constant/Api";
import "./Uploader.css";
import SuccessTickMark from "../successTickMark/SuccessTIckMark";
import ModalWindow from "../../../Modal/Moda";
import Spinner from "../spinner/Spinner";
import { message } from "antd";
import { connect } from "react-redux";
import UploaderFailureComponent from '../../Helper/uploaderFailure/UploaderFailure'
import { useMainApplicantMapingValues } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";
import CameraIcon from '../../../assets/images/userImageCamera.svg';
import imageCompression from 'browser-image-compression';
import { aadharNumberValidation, dateOfBirthValidation, gstValidator } from "../form/Validation/Validate";
import { livelinessCheck } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";

// import { Document, Page, pdfjs } from 'react-pdf';

// pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;
// import { useMainApplicantMapingValues } from "../../../customeHooks/getCurrentLanuage/useCurrentLanguage";

interface Props {
  labelOne?: string | any;
  labelTwo?: string | any;
  input: any;
  meta: { error: string; touchec: boolean };
  type: string;
  size: string;
  hideIcon?: any;
  genInstanceId: any;
  specificType?: string;
  aadharSide?: any | boolean;
  PrevNumber?: any | number;
  firstPage?: any;
  docName: string;
  existingDocsValues?: any;
  regType?: any; uploaderSide?: any; captureType: string, frontPageDetails?: any; resetVal?: any, valueInfoData?: any,

}


const Uploader = (props: Props) => {
  let {
    labelOne,
    labelTwo,
    input,
    hideIcon = true,
    size,
    PrevNumber,
    aadharSide,
    firstPage,
    docName,
    regType = 'documents',
    existingDocsValues, uploaderSide, captureType = '', frontPageDetails, valueInfoData = false
  } = props;

  const [Uploader, setUploader] = useState<any>("");
  const [openModal, setopenModal] = useState<Boolean>(false);
  const [loading, setloading] = useState(false);
  useEffect(() => {
    if (input.value && input.value.valueInfo && input.value.valueInfo.imageUrl) {
      const url = input.value.valueInfo.imageUrl;
      setUploader(url);
    } else {
      setUploader('')
    }
    // if(resetVal){input.value='';}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [input.value]);

  //get instance id

  //uploader document failed
  const [UploaderFailure, setUploaderFailure] = useState(false)

  //click to upload here language strings
  let { clickhereToUpload } = useMainApplicantMapingValues();

  const handChange = async ({ target: { files } }: any) => {
    try {
      //update state previos values
      setloading(true);
      let file = files[0];
      if (file && file.name) {
        let { name, type } = file;
        const imageName = name, imageType = type;

        const fileName = file.name.toLowerCase();
        const isValidName = fileName.includes('.jpg') || fileName.includes('.png') || fileName.includes('.pdf') || fileName.includes('.jpeg') ? true : false;
        if (!isValidName) { setloading(false); message.info('Please Upload Valid formate file'); return false; }
        let encodedValue: any = await convertBase64(file);
        if (encodedValue === false) { setUploader(false); return false; }
        // remove  firstPage letters
        let remove = `data:${type};base64,`;
        let trimValue = encodedValue.replace(remove, "");



        setUploader(encodedValue);
        let data = {
          data: trimValue,
          contentType: type,
          fileName: name,
        };
        JSON.stringify(data);
        api({ url: uploader, method: "post", data: data })
          .then((res: any) => {
            let { url } = res.data;

            // setUploader(url);
            // setloading(false)

            switch (props.type) {
              case "panCard":
                parsePancardValues(url, imageName, imageType);

                break;
              case "adharCard":
                parseAdharCardValues(url, aadharSide, PrevNumber, imageName, imageType, valueInfoData);

                break;
              case "voterIdsecondIdVar":
                parseVoterIdVar(url, firstPage, PrevNumber, imageName, imageType);


                break;
              case "passportsecondIdVar":
                parsePassportVal(url, firstPage, PrevNumber, imageName, imageType);

                break;
              case "dlsecondIdVar":
                paseDrivingLicence(url, PrevNumber, firstPage, imageName, imageType);
                break;
              case 'BusReg_GSTCert_Img':
                gstParserHandler(url, imageName, imageType, PrevNumber)
                break;
              case "Rental_AgreementsecondIdVar":
                input.onChange({
                  value: "RentalAgreement proof",
                  type: "Rental Agreement",
                  valueInfo: { imageUrl: url, imageInfo: { imageName: imageName, imageType: imageType } },
                });
                setloading(false)
                break;
              case "Bank_Statement_3_monthssecondIdVar":
                input.onChange({
                  value: "Bank_Statement_3_monthssecondIdVar",
                  type: "bank_statement",
                  valueInfo: { imageUrl: url, name, type, url, imageInfo: { imageName: imageName, imageType: imageType } },
                });
                setloading(false)
                break;
              case 'withoutParser':
                //  input.onChange('')
                //  setloading(false)
                input.onChange({
                  value: docName,
                  type: imageType,
                  valueInfo: { imageUrl: url, imageInfo: { imageName, imageType }, regType }
                })
                setloading(false)

                break;
              case 'CaptureImage':
                getImageDimensions(url).then((response) => {
                  let min_width = 350;
                  let max_width = 32000;
                  if (response && (response?.width < 350 || response.width > max_width||  response.height > max_width || response.height < 350)) throw new Error(`Image dimensions must be between ${min_width}x${min_width} and ${max_width}x${max_width}`)
                  livelinessCheck({ url }).then(resp => {
                    if (resp.status && resp?.data?.isLive && !resp?.data?.multipleFacesDetected) {
                      input.onChange({
                        value: url,
                        type: imageType,
                        valueInfo: { imageUrl: url, imageInfo: { imageName, imageType } }
                      })
                    } else {
                      setUploader(false)
                      throw new Error(resp.message ? resp.message : 'Liveliness check failed. Please ensure proper lighting and try once more.')
                    }
                    setloading(false)
                  }).catch(e => {
                    input.onChange()
                    message.info(e?.message); setloading(false); setUploader(false)
                  })
                }).catch((e) => {
                  input.onChange()
                  setloading(false)
                  const msg = e && e.message ? e.message : 'Unable to get the image dimension'
                  message.info(msg)
                })
                // input.onChange('')

                break;
              default:
                parsePancardValues(url, imageName, imageType);
                break;
            }
          })
          .catch((e: any) => {
            message.info(e.message);
            setloading(false)
            console.log(e.message)
          });

      }
    } catch (e) {
      message.info(e);
      setloading(false)
      console.log(e)
    }
  };

  //convertBase64
  const convertBase64 = async (file: any) => {
    return new Promise((resolve, rejects) => {
      let getFileSize = (file.size / 1024)
      if (!file.name.includes('.pdf') && getFileSize > 501) {
        const options = {
          maxSizeMB: 0.5,
          maxWidthOrHeight: 1920,
          useWebWorker: true,

        }
        imageCompression(file, options).then(files => {
          imageCompression.getDataUrlFromFile(files).then(base64Val => resolve(base64Val))
            .catch(error => { setloading(false); rejects(error); return false; })

        })


      } else {

        let reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
          resolve(reader.result);
        };
        reader.onerror = (error) => {
          setloading(false);
          rejects(error);
          return false;
        };
      }

    });
  };

  //show images inside the  modal window
  const handleOpenModal = (e: any) => {
    e.preventDefault();
    e.stopPropagation();
    setopenModal(true);
  };

  const handleHideModal = (e: any) => {
    e.preventDefault();
    e.stopPropagation();
    setopenModal(false);
  };




  // ***********
  // gst uploader parser 
  // ***********


  const gstParserHandler = async (url: string, imageName: string, imageType: string, defaultValue: string = '') => {
    try {

      let gstParserResp = await serviceApi.post(gstParserApiRequest, {
        file: url,
        password: '',
        request_from: 'Customer Web App'
      })
      let { data: { gst_number, trade_name } } = await gstParserResp;
      // if (gst_number || trade_name) {
      const getGstNumber = gstValidator({ value: defaultValue || gst_number }) ? '' : defaultValue || gst_number;
      input.onChange({
        value: getGstNumber,
        type: docName,
        valueInfo: {
          trade_name,
          imageUrl: url,
          imageInfo: { imageName: imageName, imageType: imageType },
          regType,
          parserResp: gstParserResp.data,
        }
      })
      setloading(false);
      // } else {
      //   message.error(gstParserResp.data.message)
      //   setloading(false);
      //   setUploaderFailure(true)
      //   input.onChange('')
      // }

    } catch (error) {
      setloading(false);
      setUploaderFailure(true)
      input.onChange('')
      if (error.message === "Network Error") {
        message.warning(" please check your internet connection");
      } else {
        message.error('Something went wrong. Please try again later.')

      }
    }
  }

  // *********
  // panCard validation
  // *********

  const parsePancardValues = async (url: string, imageName: any, imageType: any) => {
    try {
      let panCardReq = await serviceApi.post(parsePanCard, { url: url });
      setloading(false);
      if (panCardReq && panCardReq.data.status && !existingDocsValues.includes(panCardReq.data.data.pan_number)) {
        let {
          pan_number,
          type,
          full_name,
          dob,
          father_name,
        } = panCardReq.data.data;
        const validation = props.input.name.includes("mainApplicant") || props.input.name.includes("withoutParser") ? '' : dateOfBirthValidation({ value: dob });
        console.log({ validation })
        pan_number = pan_number.toString().length === 10 ? pan_number : '';
        if ((pan_number || type || full_name || dob || father_name) && !validation) {
          input.onChange({
            value: pan_number,
            type,
            valueInfo: {
              fullName: full_name,
              Dob: dob,
              fatherName: father_name,
              imageUrl: url,
              name: imageName,
              type: imageType,
              imageInfo: { imageName: imageName, imageType: imageType }, parserResp: panCardReq.data

            },
          });
        } else {
          setUploader("");
          input.onChange("");
          message.warning(validation ? validation : 'Upload Valid pan card')
        }
      }
      if (existingDocsValues.includes(panCardReq.data.data.pan_number) && panCardReq.data.data.pan_number) {
        message.info("Pancard already exists")
      }
      if (panCardReq.data.status === false) {
        message.error(panCardReq.data.message);
        setUploader("");
        input.onChange("");
        setUploaderFailure(true)
      }
    } catch (error) {
      console.log(error.message);
      setloading(false);
      setUploaderFailure(true)
    }
  };

  // *********
  // adharCard validation
  // *********

  const parseAdharCardValues = async (
    url: any,
    aadharSide: any,
    PrevNumber: any, imageName: any, imageType: any, valueInfoData?: any
  ) => {
    try {

      let parseAdharRes = await serviceApi.post(parseAdharcard, { url: url });
      let { data, status } = parseAdharRes.data;
      if (parseAdharRes && status) {
        let { aadhaar_number, address_split, type } = data;
        if (!existingDocsValues.includes(aadhaar_number) || !aadhaar_number) {

          let { gender, dob, name } = data;
          let maskImg: any;
          if (data.aadhaar_Front_Image_Link) maskImg = data.aadhaar_Front_Image_Link;
          if (data.aadhaar_Back_Image_Link) maskImg = data.aadhaar_Back_Image_Link;
          if (((aadhaar_number && /^(\d{10}|\d{12})$/gm.test(aadhaar_number) === false)) || aadharNumberValidation({ value: aadhaar_number })) {
            input.onChange("");
            setUploader("");
            setloading(false);
            message.info('Please upload valid aadhar card')
            return;
          }
          if (aadharSide === type && PrevNumber === '') {
            input.onChange({
              value: '',
              type,
              valueInfo: {
                maskImg,
                gender: '',
                dob: '',
                name: '',
                imageUrl: url,
                address: '',
                imageInfo: { imageName: imageName, imageType: imageType },
                parserResp: parseAdharRes.data,
              },
            });
          }
          else if (aadharSide === false) {
            input.onChange({
              value: aadhaar_number,
              type,
              valueInfo: {
                maskImg,
                gender,
                dob,
                name,
                imageUrl: url,
                address: address_split,
                imageInfo: { imageName: imageName, imageType: imageType },
                parserResp: parseAdharRes.data,
              },
            });
          } else if (aadharSide === type && (((PrevNumber !== '' && aadhaar_number !== '') && PrevNumber === aadhaar_number))) {
            let { gender, dob, name } = data;
            let { aadhaar_number, address_split, type, } = data;
            input.onChange({
              value: aadhaar_number,
              type,
              valueInfo: {
                maskImg,
                gender,
                name,
                dob,
                imageUrl: url,
                address: address_split,
                imageInfo: { imageName: imageName, imageType: imageType },
                parserResp: parseAdharRes.data,
              },
            });
          } else {
            if (valueInfoData) {
              input.onChange({
                value: valueInfoData.value,
                type,
                valueInfo: {
                  ...valueInfoData.valueInfo,
                  imageInfo: { imageName: imageName, imageType: imageType },
                  imageUrl: url,
                }
              });
              setloading(false);
              return;
            }
            message.warning(`Please upload valid ${aadharSide}`);
            input.onChange("");
            setUploader("");
          }
        } else {
          message.info('Aadhar card already exists')
        }
      }
      if (status === false) {
        message.error(parseAdharRes.data.message);
        setUploader("");
        input.onChange("");
        // setUploaderFailure(true)
      }
      setloading(false);
    } catch (error) {
      message.error('Something went wrong please try again');
      setUploader("");
      input.onChange("");
    }
  };

  //Voted id var

  const parseVoterIdVar = async (url: any, firstPage: any, PrevNumber: any, imageName: any, imageType: any) => {
    try {
      let parseVoterResp: any = await serviceApi.post(parseVoterId, { url: url });
      if (parseVoterResp.data.status === true) {
        // 
        let { epic_number, full_name, type, gender, dob } = parseVoterResp.data.data;
        if (['male', 'female'].includes(gender.toLowerCase())) gender = gender.toLowerCase() === 'male' ? 'GN001' : 'GN002'
        if (!existingDocsValues.includes(epic_number)) {
          if (uploaderSide === type && uploaderSide) {
            message.info(`This  ${type} page is already  exist please upload  anotherside`)
          } else {
            epic_number = epic_number.toString().length === 10 ? epic_number : '';
            let addressResp: any = parseVoterResp.data.data;
            if ((firstPage && addressResp['address_split']) || (PrevNumber === epic_number)) {
              input.onChange({
                value: epic_number,
                type: "VoterID",
                valueInfo: { full_name, imageUrl: url, type: type ? type : 'voterBack', gender, dob, address: addressResp['address_split'], imageInfo: { imageName: imageName, imageType: imageType }, parserResp: parseVoterResp.data },
              })
            }
            else if (firstPage) {
              input.onChange({
                value: epic_number,
                type: "VoterID",

                valueInfo: { full_name, imageUrl: url, type: type ? type : 'voterBack', gender, dob, imageInfo: { imageName: imageName, imageType: imageType }, parserResp: parseVoterResp.data, },
              });
            } else if ((!PrevNumber && !epic_number) || (epic_number || !PrevNumber)) {
              input.onChange({
                value: '',
                type: "VoterID",
                valueInfo: { parserResp: parseVoterResp.data, full_name: '', imageUrl: url, type: type ? type : 'voterBack', gender: '', dob: '', imageInfo: { imageName: imageName, imageType: imageType } },
              });
            } else {
              message.warning('Upload valid voter id')
              setUploader("");
            }
          }
        } else {
          message.info(' Voter id already exists')
        }
      } else {
        if (parseVoterResp.data.message === 'Poor Image Quality! Please upload a clear picture of valid Voter ID again') {
          input.onChange({
            value: '',
            type: "VoterID",
            valueInfo: { parserResp: parseVoterResp.data, full_name: '', imageUrl: url, type: firstPage ? "voterid front" : 'voterBack', gender: '', dob: '', imageInfo: { imageName: imageName, imageType: imageType } },
          });
          setloading(false);
          return '';
        }
        message.warning('Upload valid voter id')
        setUploader("");
        input.onChange('')
        setUploaderFailure(true)
      }
      setloading(false);

    } catch (error) {
      setloading(false);
      console.log(error.message);
      setUploader("");
      input.onChange("");
      setUploaderFailure(true)
    }
  };

  // parse passPort
  const parsePassportVal = async (url: any, firstPage: any, PrevNumber: any, imageName: any, imageType: any) => {
    try {

      let parsePassportResp = await serviceApi.post(parsePassport, { url: url });
      if (parsePassportResp.data.status) {
        let {
          type,
          passport_number,
          passport_file_number,
          full_name,
          dob,
          date_of_issue,
        } = parsePassportResp.data.data;
        let passPortAddress = parsePassportResp.data.data;
        let isValidPassport = false;
        if (PrevNumber) {
          let { passport_file_number: fpFile } = frontPageDetails;
          let { passport_file_number } = parsePassportResp.data.data;
          if ((passport_file_number === fpFile) || (!passport_file_number || !fpFile) || (passport_number === PrevNumber) || (!passport_number || !PrevNumber)) isValidPassport = true;
        } else isValidPassport = true;
        if (!existingDocsValues.includes(passport_number)) {
          passport_number = passport_number.toString().length === 8 ? passport_number : '';

          if (uploaderSide === type) {
            message.info(`This ${uploaderSide} page is already exist please upload another side`)
          } else {
            if (!firstPage && !PrevNumber) { passportEmptyValueUpdate(url, firstPage, parsePassportResp, imageName, imageType) }
            else if (isValidPassport || (firstPage && passPortAddress.address_split)) {
              input.onChange({
                value: passport_number,
                type: "Passport",
                valueInfo: {
                  passport_file_number,
                  full_name,
                  dob,
                  date_of_issue,
                  imageUrl: url,
                  address: passPortAddress.address_split,
                  type,
                  parserResp: parsePassportResp.data,
                  imageInfo: { imageName: imageName, imageType: imageType }
                },
              });
            } else if (firstPage && isValidPassport) {
              input.onChange({
                value: passport_number,
                type: "Passport",
                valueInfo: {
                  passport_file_number,
                  full_name,
                  dob,
                  date_of_issue,
                  imageUrl: url,
                  type,
                  parserResp: parsePassportResp.data,
                  imageInfo: { imageName: imageName, imageType: imageType }
                },
              });
            } else {
              message.warning('Please upload valid passport')
              setUploader("");
            }
          }

        } else {
          message.info('Passport already exists')
          input.onChange()
        }
      } else {
        message.error(parsePassportResp.data.message);
        setUploader("");
        setUploaderFailure(true)

      }
      setloading(false);
    } catch (error) {
      setloading(false);
      message.info('Something went wrong please try again')
      console.log(error.message);

    }

  };


  function passportEmptyValueUpdate(url: any, firsPage: any, parsePassportResp: any, imageName: any, imageType: any) {
    input.onChange({
      value: '',
      type: "Passport",
      valueInfo: {
        passport_file_number: '',
        full_name: '',
        dob: '',
        date_of_issue: '',
        imageUrl: url,
        type: firsPage ? "passport front" : "passport back",
        parserResp: parsePassportResp.data,
        imageInfo: { imageName: imageName, imageType: imageType }
      },
    });
  }



  // pase dl value

  const paseDrivingLicence = async (url: any, PrevNumber: any, firstPage: any, imageName: any, imageType: any) => {

    try {
      let drivingLicenceResp = await serviceApi.post(parseDLValues, { url: url });
      if (drivingLicenceResp.data.status) {
        let { dl_no, dob, full_name, type } = drivingLicenceResp.data.data;
        if (!existingDocsValues.includes(dl_no)) {
          dl_no = dl_no.toString().length > 5 ? dl_no : ''
          if (uploaderSide === 'type') {
            message.info(`This ${uploaderSide} page is already exist please upload another side`)

          } else {
            if (!firstPage && (!PrevNumber || !dl_no)) {
              input.onChange({
                value: '',
                type: "driving licence",

                valueInfo: { parserResp: drivingLicenceResp.data, dob: '', full_name: '', imageUrl: url, imageInfo: { imageName: imageName, imageType: imageType } },

              });
            }
            else if (firstPage) {
              input.onChange({
                value: dl_no,
                type: "driving licence",
                valueInfo: { parserResp: drivingLicenceResp.data, dob, full_name, imageUrl: url, type, imageInfo: { imageName: imageName, imageType: imageType } },
              });
            } else if (!firstPage && PrevNumber === dl_no) {
              input.onChange({
                value: dl_no,
                type: "driving licence",

                valueInfo: { parserResp: drivingLicenceResp.data, dob, full_name, imageUrl: url, imageInfo: { imageName: imageName, imageType: imageType } },

              });
            }

          }

        } else message.info('Driving licence already exists')


      } else {
        if (!PrevNumber) {
          input.onChange({
            value: PrevNumber ? PrevNumber : '',
            type: "driving licence",
            valueInfo: { imageUrl: url, imageInfo: { imageName: imageName, imageType: imageType } }
          })

        } else {
          message.error(drivingLicenceResp.data.message);
          setUploader("");
          setUploaderFailure(true)
        }


      }
      setloading(false);
    } catch (error) {
      // if (PrevNumber ||1) {
      //   input.onChange({
      //     value: PrevNumber,
      //     type: "driving licence",
      //     valueInfo: { imageUrl: url, imageInfo: { imageName: imageName, imageType: imageType } }
      //   })

      // } else {
      console.log(error.message);
      setUploader("");
      setUploaderFailure(true)
    }
    setloading(false);
    // }
  };

  //close modal

  const modalClose = () => {
    return openModal ? setopenModal(false) : "";
  };

  let afterUploading = Uploader && input.value && input.value.valueInfo ? "afterUpload" : "";

  let mdCard = size === "md-box" ? "md-box" : "";

  useEffect(() => {

  }, [])


  const handler = useRef(null)



  // let isValidDocs = input.value && input.value.valueInfo &&input.value.valueInfo.imageInfo &&
  const isValidDocs = input.value && input.value.valueInfo && input.value.valueInfo.imageInfo;
  const isImage = isValidDocs && ((/\.(gif|jpe?g|png|webp|bmp)$/i).test(isValidDocs.imageName)) && input.value.valueInfo.imageUrl

  const url = `https://docs.google.com/viewer?url=${encodeURIComponent(Uploader)}&embedded=true`

  function overlayPdf() {
    return (

      <div className="overlay">
        <iframe className="frame" allowTransparency={true} src={url} title='pdf' ref={handler}></iframe>
        <div className="overlay1" onClick={(e) => handleOpenModal(e)}>
        </div>
      </div>

    )
  }
  function modalOverlay() {
    return (<div>
      <div className="overlay">

        <iframe scrolling="yes" className="Modalframe" allowTransparency={true} src={url} title='pdf' ref={handler}></iframe>
        <div className="overlay1" onClick={(e) => handleHideModal(e)}></div>
      </div>
    </div>)
  }

  return (
    <>
      {combinedLabel(labelOne, labelTwo)}
      <div className="uploader_wraper">
        <label className={`uploader ${mdCard} ${afterUploading}`}>
          <span>{(input.value && input.value.value) || input.value.valueInfo ? <img loading='lazy' src={pensilIcon} alt="" /> : captureType === 'environment' ?
            <img loading='lazy' className={'imageCaptureIcon'} src={CameraIcon} alt='camera' /> : "+"}</span>
          <input
            type="file"
            name="fileUploader"
            onChange={(e) => handChange(e)}
            accept={`image/*,.pdf,${captureType === "environment" ? '' : '.pdf'}`}
            className="uploader_input"
            capture={captureType === "environment" ? "environment" : ''}
          ></input>
          {
            isImage ? (
              <img loading='lazy' src={Uploader} onClick={(e) => handleOpenModal(e)} alt={""} />
            ) : (isValidDocs && (/\.(pdf)$/i).test(isValidDocs.imageName) && Uploader.startsWith('https:') ? /* renderPdf({ url: Uploader, height: 200, width: 300 }) */overlayPdf() : ""
            )}
          {`${clickhereToUpload}`}
        </label>

        <div
          style={{ visibility: input.value && input.value.valueInfo && Uploader && hideIcon ? "visible" : "hidden" }}
        >
          <SuccessTickMark />
        </div>
      </div>
      {openModal || loading || UploaderFailure ? (
        <ModalWindow spinner={loading ? <Spinner /> : ""} closeModal={() => modalClose()}>
          {!loading && !UploaderFailure ? (<>
            {isImage ? <img
              loading='lazy'
              className="modalWindowImage"
              src={Uploader}
              alt=""
              onClick={() => modalClose()}
            /> : modalOverlay()}
          </>
          ) : (UploaderFailure ? (<UploaderFailureComponent callBack={() => { modalClose(); setUploaderFailure(false) }} />) : '')}
        </ModalWindow>
      ) : (
        ""
      )}
    </>
  );
};

const mapStateToProps = (state: any) => {
  return {
    genInstanceId: state.loginReg,
  };
};
export default connect(mapStateToProps)(Uploader);


export function getImageDimensions(url: string): Promise<{ width: number, height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = function () {
      const width = img.naturalWidth;
      const height = img.naturalHeight;
      resolve({ width, height });
    };
    img.onerror = function (error) {
      reject(error);
    };
    img.src = url;
  });
}


