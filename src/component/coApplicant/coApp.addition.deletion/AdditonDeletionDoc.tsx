import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { Field, getFormValues } from 'redux-form'
import { useCustomeButtonControls } from '../../../customeHooks/buttonControls/buttonControls'
import { useCoApplicantLabels } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import useWebLastAccessScreen from '../../../customeHooks/lastAccessScreen/useWebLastAccessScreen'
// import { existCust_CoAppChangeMap } from '../../../mapingValue/mapingValue'
import { mainApplicantProcessVarList } from '../../../store/actions/mainApplicantActionCreator'
import { imageUpdateFormateHandler } from '../../BusinessDetails/businessDetailsServices/BusinessDetailsServices'
import { required } from '../../Helper/form/Validation/Validate'
import SuccessTIckMark from '../../Helper/successTickMark/SuccessTIckMark'
import Uploader from '../../Helper/Uploader/Uploader'
import { customeGet } from '../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant'

interface Props {
}

const AdditonDeletionDoc = (props: Props) => {
    let location = useLocation();
    let currenPath = location.pathname;
    useWebLastAccessScreen(currenPath);
    const dispatch = useDispatch()
    const mainAppFormVal: any = useSelector((state) => getFormValues("mainApplicant")(state));
    const eligibityStoreVal: any = useSelector((state: any) => state.eligibilityContainer);

    const { coAppDeletion: { additionDeletionDocs } } = useCoApplicantLabels()
    let businessType = mainAppFormVal["mainApplicant"]["businessRegistered"]["value"];
    if (businessType === "LC001") businessType = 'propertier';
    if (businessType === "LC002") businessType = 'Partnership';
    if (businessType === "LC003") businessType = 'Private';
    const { coAppDelList, coAppCurrentList, newCoAppAddCnt } = useSelector((state: any) => state.mainApplicant);
    const getloanType = customeGet(eligibityStoreVal, 'processVariableUpdateList.customer_productType.value', null);
    const getCurrCnt = coAppDelList[coAppCurrentList]
    const custType = businessType === 'propertier' && getloanType !== 'lap' ? 'CoApp_Family' : `CoApp${getCurrCnt}`;
    const reason = customeGet(mainAppFormVal, `mainApplicant.${custType}_coAppChangeReason.value`, null);
    const [commonData, setcommonData] = useState({
        name: `${custType}_coAppChangeProof_Img`,
        labels: additionDeletionDocs[reason]
    });

    const isValid = customeGet(mainAppFormVal, `mainApplicant.${commonData.name}.type`, null);

    useEffect(() => {
        if (currenPath.includes('/addtionProofDoc')) {
            if (businessType === 'Private') setcommonData({ name: `newCoApp${newCoAppAddCnt}_form32_Img`, labels: additionDeletionDocs.ChangeInDirectors })
            else setcommonData({ name: `newCoApp${newCoAppAddCnt}_reconstitutionDeed_Img`, labels: additionDeletionDocs.ChangeInPartners })
        }
    }, [currenPath, newCoAppAddCnt, businessType, additionDeletionDocs]);
    useEffect(() => {
        if (isValid) dispatch(mainApplicantProcessVarList([commonData.name], imageUpdateFormateHandler(mainAppFormVal.mainApplicant[commonData.name]), 'String'))
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isValid, newCoAppAddCnt, commonData.name])
    useCustomeButtonControls(true, 25, isValid ? true : false);
    return (
        <div className='md-height sm-mobileView'>
            <Field
                name={commonData.name}
                labelOne={commonData.labels && commonData.labels.labelOne ? commonData.labels.labelOne : ''}
                labelTwo={commonData.labels && commonData.labels.labelTwo ? commonData.labels.labelTwo : ''}
                component={Uploader}
                type={'withoutParser'}
                hideIcon={false}
                validate={[required]}
                size={"lg-box"}
                specificType={``}
            />
            <div className="uploader_labelIconWraper">
                <p className={isValid ? "showIcon_addressDocs" : "HideIcon_addressDocs"}>
                    {<SuccessTIckMark />}
                </p>
            </div>

        </div>
    )
}

export default AdditonDeletionDoc


