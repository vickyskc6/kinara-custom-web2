/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useLocation } from 'react-router-dom';
import { Field, getFormValues } from 'redux-form';
import { useCustomeButtonControls } from '../../../customeHooks/buttonControls/buttonControls';
import { useCoApplicantLabels, useExistingCustomer } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage';
import useWebLastAccessScreen from '../../../customeHooks/lastAccessScreen/useWebLastAccessScreen';
import { isYourCurrentAddress } from '../../../mapingValue/mapingValue';
import { mainApplicantProcessVarList as mainAppAction, totalDeletionCnt } from '../../../store/actions/mainApplicantActionCreator';
import { combinedLabel } from '../../Helper/form/antdRf/antdRF';
import SelectCardItem from '../../Helper/selectCardItem/SelectCardItem';
import ButtonControlsForPartnerCount from '../../MainApplicant/howManyPartnersYouHave/buttonControls';
import { customeGet } from '../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant';
import './CoAppAddDeletion.css'

interface Props {
    notAddCoApp?: any
}

const CoAppAddDeletion = ({ notAddCoApp }: Props) => {

    const mainApplicantFormValues: any = useSelector((state) => getFormValues("mainApplicant")(state));
    const coAppFormVal: any = useSelector((state) => getFormValues("coApplicant")(state));
    let coAppAvail = customeGet(coAppFormVal, 'coApplicant', null);
    coAppAvail = coAppAvail && Object.keys(coAppAvail).length ? true : false;
    const { lapFlow:{howManyCoOwners} } = useExistingCustomer();
    const { processVariableUpdateList }: any = useSelector((state: any) => state.eligibilityContainer);
    const { coAppDelList, mainApplicantProcessVarList } = useSelector((state: any) => state.mainApplicant);
    const { coAppDeletion: { pleaseProceed, deletionYesNo, selectWhichCoApp, multipleChoice, addNewPartner, addNewCoApp, howManyNewPartner, howManyDirector } } = useCoApplicantLabels()

    const productType = customeGet(processVariableUpdateList, 'customer_productType.value', null);

    let businessType = mainApplicantFormValues["mainApplicant"]["businessRegistered"]["value"];
    if (businessType === "LC001") businessType = 'propertier';
    if (businessType === "LC002") businessType = 'Partnership';
    if (businessType === "LC003") businessType = 'Private';
    const newCoAppCnt = customeGet(mainApplicantFormValues, `mainApplicant.existCust_newCoAppCount.value`, null);




    const [basicData, setbasicData] = useState<any>({
        name: 'existCust_coAppDelete',
        labelOne: deletionYesNo,
        labelTwo: '',
        size: "xxs-card",
        dataName: 'select'
    });
    let location = useLocation();
    let currenPath = location.pathname;
    useWebLastAccessScreen(currenPath);
    const history = useHistory();
    const dispatch = useDispatch()
    const [buttonData, setbuttonData] = useState({ percentage: 50, isValid: false })
    const [selectedList, setselectedList] = useState<any>([])

    useEffect(() => {
        if (currenPath.includes('doYouWantAddCoApp')) {
            setbuttonData({ ...buttonData, percentage: 60 })
            setbasicData({
                name: 'existCust_coAppNewAdd',
                labelTwo: businessType === 'Partnership' ? addNewPartner : addNewCoApp,
                labelOne: '', size: "xxs-card",
                dataName: 'select'
            })
        } else if (currenPath.includes('selectRmList') || currenPath.includes('proceedToAddNxtCoApp') || currenPath.includes('newCoAppCnt')) {
            setbasicData({});
            if (currenPath.includes('selectRmList') && coAppDelList) setselectedList(coAppDelList)

        }
        if (currenPath.includes('wantDoDeleteCoApp')) {
            setbasicData({
                name: 'existCust_coAppDelete',
                labelOne: deletionYesNo,
                labelTwo: '',
                size: "xxs-card",
                dataName: 'select'
            })
        }
    }, [currenPath]);

    useEffect(() => {
        if (newCoAppCnt && currenPath.includes('newCoAppCnt')) setbuttonData({ ...buttonData, isValid: true });
        else if (selectedList.length || (currenPath.includes('proceedToAddNxtCoApp'))) setbuttonData({ ...buttonData, isValid: true })
        else setbuttonData({ ...buttonData, isValid: false })
    }, [selectedList.length, currenPath, newCoAppCnt])


    //update co applicant remove list 
    function selectRemoveList(e: any) {
        if (coAppAvail) return;
        let newData: any = [e];
        if (selectedList.indexOf(newData[0]) === -1) {
            const updatedData = selectedList.concat(newData).sort();
            setselectedList(updatedData)
            dispatch(totalDeletionCnt(updatedData))

        } else {
            const getCopy = [...selectedList].filter((value: any) => value !== e).sort();
            setselectedList(getCopy)
            dispatch(totalDeletionCnt(getCopy))
        }

    }
    let ttlCount = customeGet(processVariableUpdateList, 'existCust_PresentInfo_Original.value', null) || customeGet(processVariableUpdateList, 'existCust_PresentInfo.value', null);
    ttlCount = ttlCount?.coApplicantDetails?.length;

    //render co applicant list based on co app count 
    function selectRmList(name: string) {
        return <div onClick={() => selectRemoveList(name)} key={name} className={`selectRmList ${selectedList.includes(name) ? 'selectRmListBg' : ''}`}>{`Co-applicant ${name}`}</div>

    }
    const totalCnt = new Array(ttlCount).fill('null');
    //yes or no call back handler
    function callBackHandler(e: any) {
        if (coAppAvail) return;
        dispatch(mainAppAction([basicData.name], e.id.toUpperCase(), 'String'));

        if (e.id === 'yes') {
            if (currenPath.includes('wantDoDeleteCoApp')) history.push('/mainApplicant/selectRmList')
            else if (currenPath.includes('doYouWantAddCoApp')) { history.push('/mainApplicant/proceedToAddNxtCoApp') }
        } else {
            if (productType === 'lap' && currenPath.includes('/wantDoDeleteCoApp')) {
                notAddCoApp('NO');
                deleteCoAppList();
            }
            else addNewCoAppHandler();
        }
    }
    //add ew co applicant yes or no screen
    function addNewCoAppHandler() {
        const isPartnerDirector = ['Partnership','Private'].includes(businessType);
        if (isPartnerDirector && currenPath.includes('doYouWantAddCoApp')) { notAddCoApp('NO') }
        else if (isPartnerDirector) {
            deleteCoAppList();
            history.push('/mainApplicant/doYouWantAddCoApp');

        }
        else if (businessType === 'propertier') {
            notAddCoApp('NO');
            deleteCoAppList();
        }
    }

    //update delete co applicant list
    function deleteCoAppList() {
        setselectedList([])
        dispatch(totalDeletionCnt([]))
    }

    useCustomeButtonControls(true, buttonData.percentage, buttonData.isValid);
    const coAppMaxCnt = 10 || (productType && productType === 'lap' ? customeGet(processVariableUpdateList,'property_coownerCount.value',null) : 7)
    return (
        <div className="md-height sm-mobileView">
            {basicData.name && <Field
                name={basicData.name}
                labelOne={basicData && basicData.labelOne}
                labelTwo={basicData && basicData.labelTwo}
                component={SelectCardItem}
                sizeCard={basicData.size}
                dataName={basicData.dataName}
                centerAlignCard={"centerAlign"}
                data={isYourCurrentAddress}
                disabledField={coAppAvail ? true : false}
                callbackFun={callBackHandler}
            />}
            {currenPath.includes('selectRmList') &&
                <>
                    <p className='selectLblOne'>{selectWhichCoApp}</p>
                    <p className='selectLblTwo'>{multipleChoice}</p>
                    {totalCnt.map((value: any, index: any) => {
                        const getOwnerName = customeGet(mainApplicantProcessVarList, `CoApp${index + 1}_coownerOfHouse.value`, null)
                        return productType === 'lap' ? getOwnerName === 'NO' ? selectRmList(index + 1) : null : selectRmList(index + 1)
                    })}
                </>
            }
            {currenPath.includes('proceedToAddNxtCoApp') && <p className='proceedNext'>{pleaseProceed}</p>}
            {currenPath.includes('newCoAppCnt') && <><div style={{ marginBottom: "20px" }}>
                { combinedLabel('',productType ==='lap'?howManyCoOwners: businessType === 'Private' ? howManyDirector : howManyNewPartner)}
            </div>
                <Field name="existCust_newCoAppCount" component={ButtonControlsForPartnerCount} disabledField={false}  maxVal ={coAppMaxCnt}/>
            </>}
        </div >
    )
}

export default CoAppAddDeletion;
