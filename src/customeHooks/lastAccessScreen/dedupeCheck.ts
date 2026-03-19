import { message } from 'antd';
import axios from 'axios';
import { serviceApi } from '../../baseUrl/baseUrl';
import { a8DedupeCheck, businessDedupe, indivitualApi, kinaraDedupeCheck, newPhoneNumberDedupe, urnDetails } from '../../constant/Api';
import { localStorageAuth } from '../../Context/CoAppContext';

export const a8DedupeCheckApi = async (variables: any) => {
    try {
        let a8DedupeCheckApiResp = axios({
            method: 'post',
            url: a8DedupeCheck,
            headers: {
                "Content-Type": "application/json",
                "Authorization":`Bearer ${localStorageAuth()}`,
                "applicationSource":variables[0].value === '9999999999'?'Field App':''
            },
            data: {
                variables: variables
            }
        })
        let a8DedupeResp = await a8DedupeCheckApiResp

        return a8DedupeResp.data.status ? a8DedupeResp.data.data : 'api failed';

    } catch (error) {
        return 'api failed'
    }

}

//kinara dedupe check 
export const kinaradupeCheckApi = async (variables: any) => {
    try {
        let kinaradupeCheckApiResp = await axios({
            method: 'post',
            url: `${kinaraDedupeCheck}`,
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorageAuth()}`
            },
            data: {
                "phoneNumber": variables[0].value
            }
        })

        let { data: { data } } = await kinaradupeCheckApiResp

        if ((kinaradupeCheckApiResp.status === 200 || kinaradupeCheckApiResp.status === 204) && kinaradupeCheckApiResp.data.status) {
            return data.matched
        } else {
            message.info(kinaradupeCheckApiResp.data.message)
            return 'apiFailed';
        }

    } catch (error) {
        console.log(error.message)
        return 'apiFailed'
    }

}


//mobile number dedupe api kinara
export async function mobileNumDedupe(payLoad: object,getRawData=false) {
    try {

        const resp: any = await axios({
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorageAuth()}`
            }, url: newPhoneNumberDedupe, data: { ...payLoad }
        })
        if (resp.data.status) return getRawData ?resp.data : resp.data.data.body;
        else { message.info(resp.data.message); return false };

    } catch (error) {
        return 'apiFailed'
    }
}

//individual  kyc dedupe check 
export async function individualKycCheck(payload: any | object) {
    try {
        const individualApiResp = await serviceApi.post(indivitualApi, payload);
        if (individualApiResp.data.status) return individualApiResp.data.data;
        else { message.info(individualApiResp.data.message); return false; }
    } catch (error) {
        return 'apiFailed'
    }
}

//url api call
export async function UrnNumberGetting(payload: any) {
    try {
        const urnResp = await serviceApi.post(urnDetails, payload);
        if (urnResp.data.status) return await urnResp.data.data;
        else { message.info(urnResp.data.message); return false };
    } catch (error) {
        return "apiFailed";

    }
}

// business kyc dedupe check
export async function businessDedupeCheck(params: any) {
    try {
        const businessKycResp = await serviceApi.post(businessDedupe, params);
        if (businessKycResp.data.status) return businessKycResp.data.data;
        else { throw new Error(businessKycResp.data.message) }
    } catch (error) {
        message.info(error.message ? error.message : error)
        return false;
    }
}