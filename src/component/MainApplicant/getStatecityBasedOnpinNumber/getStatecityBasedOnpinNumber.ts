import { serviceApi } from "../../../baseUrl/baseUrl";
import { getStateCity } from "../../../constant/Api";


export const GetcityStateNameBasedOnPinNumber = async (pin: any) => {
  if (pin) {
    let response = await serviceApi.post(getStateCity, { pincode: pin })
    if (response.data.status) {
      let {
        division,
        region,
        taluk,
        district,
        state,
      } = response.data.data[0];
      return { division, region, taluk, district, state }

    }else return response.data.message
  }
}
