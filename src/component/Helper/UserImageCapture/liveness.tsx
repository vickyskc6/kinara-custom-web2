// import React, { useState } from 'react'
// import Button from "../../Helper/Button/Button";
import { liveliness } from '../../../constant/Api';
import { api, APP_BASEURL } from '../../../baseUrl/baseUrl'
import { localStorageAuth } from '../../../Context/CoAppContext';
// import { useSelector } from 'react-redux';
// import Mobile from '../mobile/Mobile';



// interface Props {

// }


// const Liveness = (props: Props) => {
//     const [EnableGetOptButton, setEnableGetOptButton] = useState(true)
//     const loginReg = useSelector((state: any) => state.loginReg)
//     const sendLinkHandler = async () => {
//         let authToken = `Bearer ${localStorage.getItem('token')}`;
//         let instanseId = loginReg.instanceID;
//         let imageVar = 'coApplicantImage';
//         let url: any = 'https://dev-server.autonom8.com/kinara-full/?#/';
//         let a8FlowInfo = {
//             url,
//             processInstanceId:instanseId,
//             authToken,
//             imageVar
//         }
//         const baseOBj:any = JSON.stringify({ docType:"IMG", a8FlowInfo:a8FlowInfo });
//         const base64Val = btoa(baseOBj)
//         // let base64Val= Buffer.from(baseOBj).toString("base64");
//         // if(base64Val.slice(-2) === '==') base64Val = base64Val.substring(0,base64Val.length-1)
//         let livelinessResp = await api.post(liveliness, { 'mobileNo': '9894982704', 'payload': { 'data': base64Val } ,redirectUrl:'https://dev-server.autonom8.com/kinara-full/?#/'})
//         console.log(livelinessResp)
//     }
//     function EnableButtonHandler(num:any) {
//         if (num === "notcomplete") {
//             setEnableGetOptButton(true);
//             window.scroll({
//               top: 0,
//               left: 0,
//               behavior: "smooth",
//             });
//           } else {
//             // setmobileNumber(num);
//             setEnableGetOptButton(false);
//           }

//     }
//     return (
//         <div>

//             <Mobile enableBtn={EnableButtonHandler} />
//             <Button
//               name={'Send link'}
//               color={EnableGetOptButton}
//               loadingNextBtn={''}
//               appStart={sendLinkHandler}
//               smallText={''}
//             />
//         </div>
//     )
// }

// export default Liveness


export const sendLinkHandler = async (variableName: any, instanceID: any, mobileNumber: any) => {

    let authToken = `Bearer ${localStorageAuth()}`;
    let instanseId = instanceID;
    let imageVar = variableName;
    let url: any = `${APP_BASEURL}engine-rest/`;
    let a8FlowInfo = {
        url,
        processInstanceId: instanseId,
        authToken,
        imageVar
    }
    const baseOBj: any = JSON.stringify({ docType: "IMG", a8FlowInfo: a8FlowInfo });
    const base64Val = btoa(baseOBj)
    // let base64Val= Buffer.from(baseOBj).toString("base64");
    // if(base64Val.slice(-2) === '==') base64Val = base64Val.substring(0,base64Val.length-1)
    let livelinessResp = await api.post(liveliness, { 'mobileNo': mobileNumber, 'payload': { 'data': base64Val }, redirectUrl: `${APP_BASEURL}#/webscanner` });
    if (livelinessResp.status === 200 || livelinessResp.status === 204) return 'Scanner information sent to your Android phone.'
    else return 'Something went wrong';  
}