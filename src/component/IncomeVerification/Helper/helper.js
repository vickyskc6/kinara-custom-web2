
export function a8GetFunction(params) {
  // Start of editable area

  const { object, path, defValue } = params;
  const isJsonStringyfy = (obj) => {
    try { JSON.parse(obj); return true } catch (e) { return false }
  }
  const getObj = isJsonStringyfy(object) ? JSON.parse(object) : object;
  return path.split('.').reduce((acc, current) => {
    try {
      return acc[current] || defValue;
    } catch (e) { return defValue }
  }, getObj)
  // End of editable area
}

export function checkSyncError({ fieldName, syncError, }) {
  try {
    if ((!syncError && fieldName.length)) return true;
    return !fieldName.some(item => syncError[item])

  } catch (error) {
    return false;
  }
}

export function checkFormValue(formValue, fields = []) {
  try {
    return fields.every(v => formValue[v])
  } catch (error) {
    return false;
  }
}

export const isLocationEnable = (success, error) => {
  // return new Promise((res, rj) => {

  let id = navigator.geolocation.watchPosition(clearWatchPosition, (e) => { typeof error === 'function' && error(e); sendPostMessage(); }, { timeout: 60000 })
  function clearWatchPosition() {
    typeof success === 'function' && success();
    navigator.geolocation.clearWatch(id)
  }


  // })
};

export function sendPostMessage() {
  window.parent.postMessage({
    action: 'needLocation',
    data: {
      isLocationEnable: false
    },
  }, '*')

}
//store value from window
export function storeItem({ name, item }) {
  window[name] = item
}
export function retrieveItem(name) {
  return window[name]
}

export function isObjectHasProperty(obj) {
  try {
    const getKey = Object.keys(obj);
    return getKey.length ? getKey : '';
  } catch (error) {
    console.log(error);
    return false;
  }
}