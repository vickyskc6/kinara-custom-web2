import { localStorageAuth } from '../Context/CoAppContext';
import { api, serviceApi } from './baseUrl';
import { IsJsonString } from '../store/actions/loanApprovalActionCreator';

const setAuthTokeHeaders = (token: any) => {

  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
  interceptor()
};
export const setAuthTokeHeadersAndExecutionID = async (token: any, executionId?: any, source = "Customer Mobile App", stage = '') => {
  if (token) {
    serviceApi.defaults.headers.common["Authorization"] = `Bearer ${token || localStorageAuth()}`;
    serviceApi.defaults.headers.common["executionid"] = executionId ? `${executionId}` : "";
    serviceApi.defaults.headers.common["activitysource"] = source;
    // serviceApi.defaults.headers.common["currentStage"] = stage ;

  } else {
    serviceApi.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    // delete api.defaults.headers.common["Authorization"];
  }
};
export function setCustomHeader(headerData: Array<{ key: string, value: string }>) {
  if (Array.isArray(headerData) && headerData.length) {
    headerData.forEach((item) => {
      serviceApi.defaults.headers.common[item.key] = item.value;

    })
  }
}

export default setAuthTokeHeaders;
function interceptor() {

  const deleteItem = [
    "TotalLoanAmount",
    "Tenure",
    "KinaraEMI",
    "InterestRate",
    "AccountNumber",
    "BankName",
    "BankAddress",
    "BranchName",
    "BankIFSCcode",
    "AccountHolderName",
    "AccountType"
  ]
  function deleteVariable(data: string | any) {
    const clone = data && IsJsonString(data) ? JSON.parse(JSON.stringify(JSON.parse(data))) : JSON.parse(JSON.stringify(data));
    if (!clone.modifications) return JSON.stringify(clone)
    deleteItem.forEach(v => clone.modifications && delete clone.modifications[v]);
    if (clone.modifications.businessRegistered && !['LC001', "LC002", "LC003"].includes(clone.modifications.businessRegistered.value)) delete clone.modifications.businessRegistered;
    return JSON.stringify(clone);
  }
  api.interceptors.request.use(
    function (config) {
      // Do something before request is sent
      const updateConfig = deleteVariable(config.data ? config.data : '');
      config.data = updateConfig
      return config;
    },
    function (error) {
      // Do something with request error
      return Promise.reject(error);
    }
  );
  serviceApi.interceptors.request.use(
    function (config) {
      // Do something before request is sent
      const updateConfig = deleteVariable(config.data ? config.data : '');
      config.data = updateConfig;
      return config;
    },
    function (error) {
      // Do something with request error
      return Promise.reject(error);
    }
  );
}


