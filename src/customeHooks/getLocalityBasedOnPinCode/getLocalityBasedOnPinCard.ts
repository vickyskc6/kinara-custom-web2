import { message } from "antd";
import { serviceApi } from "../../baseUrl/baseUrl";
import { getStateCity } from "../../constant/Api";
import { retrieveItem, storeItem } from "../../component/IncomeVerification/Helper/helper";

export const getLocalityHandler = async (pincode: any) => {
    try {
        let getItem: any = retrieveItem(`_${pincode}`);
        if(getItem) return JSON.parse(getItem);
        let response = await serviceApi.post(getStateCity, { pincode });
        if (response.data.status) { 
            const inputData = response.data.data;
            storeItem({ item: JSON.stringify(inputData), name: `_${pincode}` })
            return inputData
         }
        else {
            message.warning(response.data.message.length ? response.data.message : '')
            return false
        }

    } catch (error) {
        console.log(error.message)
        message.info(error.message)
        return false;
    }

}
