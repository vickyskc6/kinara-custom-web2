import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { Field, getFormValues, } from 'redux-form'
import { useCustomeButtonControls } from '../../../customeHooks/buttonControls/buttonControls'
import useWebLastAccessScreen from '../../../customeHooks/lastAccessScreen/useWebLastAccessScreen'
import { existCust_CoAppChangeMap } from '../../../mapingValue/mapingValue'
import { BusinessTypeHandler } from '../../Helper/form/antdRf/antdRF'
import { required } from '../../Helper/form/Validation/Validate'
import { customeGet } from '../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant';
import { mainApplicantProcessVarList as mainAppAction } from '../../../store/actions/mainApplicantActionCreator';
import { useCoApplicantLabels } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage'

interface Props {

}

const RemovalReason = (props: Props) => {
    const eligibilityStoreVal: any = useSelector((state: any) => state.eligibilityContainer);
    const getloanType = customeGet(eligibilityStoreVal, 'processVariableUpdateList.customer_productType.value', null);
    const { coAppDelList, coAppCurrentList, mainApplicantProcessVarList } = useSelector((state: any) => state.mainApplicant);
    const businessName = customeGet(mainApplicantProcessVarList, `businessRegistered.value`, null);
    const findFamily = businessName && (businessName.includes('Partnership') || businessName.includes('Private')) ? true : false;
    const getCurrCnt = findFamily || getloanType === 'lap'? coAppDelList[coAppCurrentList] : '_Family'
    const custType = `CoApp${getCurrCnt}`;
    let location = useLocation();
    const dispatch = useDispatch()
    let currenPath = location.pathname;
    useWebLastAccessScreen(currenPath);
    const [dropdownList, setdropdownList] = useState(existCust_CoAppChangeMap);
    const mainAppFormVal: any = useSelector((state) => getFormValues("mainApplicant")(state));
    const isValid = customeGet(mainAppFormVal, `mainApplicant.${custType}_coAppChangeReason.value`, null);
    const coAppFormVal: any = useSelector((state) => getFormValues("coApplicant")(state));
    let coAppAvail = customeGet(coAppFormVal, 'coApplicant1', null);
    coAppAvail = coAppAvail && Object.keys(coAppAvail).length ? true : false;

    useEffect(() => {

        function getFilterValue(data: any, type: any = 'notEq') {

            const filterdData = existCust_CoAppChangeMap.filter((value, ind) => value.docType !== data);
            setdropdownList(filterdData)
        }
        if (businessName && businessName.includes('Partnership')) getFilterValue('pvt')
        else if (businessName && businessName.includes('Private')) getFilterValue('partner');
        else {
            const filterdData = existCust_CoAppChangeMap.filter((value, ind) => value.docType === 'common');
            setdropdownList(filterdData)
        }
    }, [currenPath, mainApplicantProcessVarList, businessName]);

    useEffect(() => {
        if (isValid) dispatch(mainAppAction(`${custType}_coAppChangeReason`, isValid, 'String'))

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isValid, custType])

    useCustomeButtonControls(true, 25, isValid ? true : false)
    const { coAppDeletion: { removalReason } } = useCoApplicantLabels()

    return (
        <div className="md-height sm-mobileView">
            <Field
                name={`${custType}_coAppChangeReason`}
                component={BusinessTypeHandler}
                labelOne={getCurrCnt && getCurrCnt.toString().includes('Family') ? removalReason : removalReason.replace('1', getCurrCnt)}
                labelTwo={''}
                validate={[required]}
                businessData={dropdownList}
                typeOfData={""}
                disabledField={coAppAvail ? true : false}

            />
        </div>
    )
}

export default RemovalReason
