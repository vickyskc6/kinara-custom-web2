
import { perdixStransaction } from '../../../constant/Api';
import { serviceApi } from '../../../baseUrl/baseUrl';
// import { checkEligibilityExisting } from '../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection'
export async function perdixStatusCall(foreclose_data) {
    try {
        // let checkEligibilityExist = await checkEligibilityExisting(panNumber, appId);
        // if (!checkEligibilityExist.status || !checkEligibilityExist.data.eligible) return 'apiFailed'   //gowtham bro said no need to call this api you can get foreclose_data value from variable 
        const foreCloseData = JSON.parse(foreclose_data.value);
        const appIdResp = foreCloseData.map(value => value.account_number && value.account_number);
        if (!appIdResp) return false
        const promise = appIdResp.map(async id => await serviceApi.post(perdixStransaction, { 'loanAccountId': id }))
        const promiseResp = await Promise.all(promise);
        const isPending = await promiseResp.map((val) => val.data.status && val.data.data && val.data.data.loanProcessStatus && val.data.data.loanProcessStatus.length ? true : false)
        return isPending.includes(true) ? true : false;
    } catch (error) {
        return 'apiFailed';
    }

}
