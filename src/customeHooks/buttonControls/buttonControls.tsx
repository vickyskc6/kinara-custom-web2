/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { containerStatus, removeBackgroundImage } from '../../store/actions/EligibilityCheck';
import { getFormSyncErrors } from 'redux-form';
import { updateAdjustEvent } from '../../component/Helper/helperMethod';





export const useCustomeButtonControls = (backBtn: boolean | any, statusRng: boolean | any, nextBtn: boolean | any,) => {

  const dispatch = useDispatch()

  useEffect(() => {

    dispatch(containerStatus(backBtn, statusRng, nextBtn))

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [backBtn, statusRng, nextBtn])

  return;

}
export const useRemoveBackgroundImga = (status: boolean | any) => {

  const dispatch = useDispatch()

  useEffect(() => {

    dispatch(removeBackgroundImage(status))

    return () => {
      dispatch(removeBackgroundImage(false))
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status])

  return;

}






export const useCustomErrorGet = (formName: any) => {

  const formSyncError = useSelector((state: any) => getFormSyncErrors(formName)(state));
  return formSyncError

}


export function checkDuplicateValuesForPanAndAdhar(panName: string, aadharName: string, uniqueValues: any, formValue: any, isValidPage: any) {
  //  
  let isValidDocs: any = [];

  let getKeys = Object.values(uniqueValues)
  // console.log(getKeys)
  //  

  // let dynamicPanCardVal = `${currentCoAppCount}_panCardVar`;
  if (isValidPage && getKeys.includes(formValue[panName]['value']) && !uniqueValues[`${panName}_panCardNumber`]) {
    isValidDocs.push(false)
    //  message.warn('Please uploade different pancard')
  } else if (isValidPage && formValue[panName]['value']) {
    isValidDocs.push(true)
    // duplicateValActionCreator(coApplicantStateVal["coApplicant"][dynamicPanCardVal]['value'],`${currentCoAppCount}_panCardNumber`)
  }
  //  let aadharDynamicVal =  `${currentCoAppCount}_aadharVar`;
  if (isValidPage && formValue[aadharName] && getKeys.includes(formValue[aadharName]['value']) && !uniqueValues[`${aadharName}_aadharNumber`]) {
    isValidDocs.push(false);
    // message.warn('Please uploade different aadharcard')
  } else if (isValidPage && formValue[aadharName] && formValue[aadharName]['value']) {
    // duplicateValActionCreator(coApplicantStateVal["coApplicant"][dynamicPanCardVal]['value'],`${currentCoAppCount}_aadharNumber`)
    isValidDocs.push(true)
  }
  return isValidDocs.includes(false) ? false : true;
}


//address proof docs duplicate check

export function otherProofDocsDuplicateCheck(isValid: any, existingValues: any, processVarName: any, formValues: any) {
  let isValidDocs: any;
  let getValues: any = Object.values(existingValues);
  // let getKeys:any = Object.keys(existingValues);


  // console.log(formValues[processVarName]['value'] === existingValues[processVarName])
  // 
  if (
    isValid &&
    getValues.includes(formValues[processVarName]['value']) &&
    !existingValues[`${processVarName}`]
  ) {
    isValidDocs = false;
  } else if (isValid) {
    isValidDocs = true
    // duplicateValActionCreator(formValues.mainApplicant[addressProofDocState["name"]].value);
  }
  return isValidDocs;
}

//update adjust sdk 
interface sdktype {
  mount: String,
  unmount: string
}
export function useUpdateAdjustSDK({ mount, unmount }: sdktype) {
  const dispatch = useDispatch();
  
  useEffect(() => {
    let time = setTimeout(() => {

     mount&& updateAdjustEvent(mount,'Screen view',dispatch)
    }, 505);
    return () => {
      clearTimeout(time);
    }
  }, [mount])
  useEffect(() => {

    return () => {
      unmount&& updateAdjustEvent(unmount,'Click',dispatch)
    }
  }, [unmount])

}