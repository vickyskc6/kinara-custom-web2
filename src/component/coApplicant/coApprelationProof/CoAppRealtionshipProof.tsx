import React, { useEffect, useRef, useState } from 'react'
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { Field, getFormValues } from 'redux-form'
import { useCustomeButtonControls } from '../../../customeHooks/buttonControls/buttonControls';
import { useBusinessDetailsLabels, useCoApplicantLabels } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage';
import useWebLastAccessScreen from '../../../customeHooks/lastAccessScreen/useWebLastAccessScreen';
import { isYourCurrentAddress, relationshipProof } from '../../../mapingValue/mapingValue';
import SelectCardItem from '../../Helper/selectCardItem/SelectCardItem';
import { getMdmDatas } from '../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection';
interface Props {
    currentCoAppCount: string | any
    parentProps?: any;
    dynamicName: any;
}
interface formValue {
    coApplicant: Object,
}

const CoAppRealtionshipProof = ({ currentCoAppCount, parentProps, dynamicName }: Props) => {


    //form values
    const coAppFormValues: any = useSelector((state: object) => getFormValues('coApplicant')(state));
    // const appReduxVal: any = useSelector((state: any) => state.mainApplicant);

    //set current path in redux store
    let location = useLocation();
    let currenPath = location.pathname;
    useWebLastAccessScreen(currenPath, dynamicName);
    const currentReg = useRef<any>(null)
    const [listData, setlistData] = useState<any>([])
    const [pageLabel, setpageLabel] = useState<any>('');
    const [dataName,setDataName] = useState<string>()
    const [boxSize, setboxSize] = useState("md-card");
    const { idProof: { currentAddressMatch } } = useCoApplicantLabels()
    const [commonData, setCommonData] = useState<any>({
        name: currentCoAppCount,
        labelOne: currentAddressMatch.labelOne,
        labelTwo: currentAddressMatch.labelTwo,

    });
    const isIdProofPage = currenPath === "/coApplicant/coAppIdProofMatch" ? true : false;



    useEffect(() => {
        setlistData('');
        setpageLabel('');
        setDataName('')
        // setDefaultValue('')
        setboxSize('md-card');
    }, [])

    const { relTypeProof,
        relType,
        resideWithCoApp,
        areRelatedCoApp } = useBusinessDetailsLabels()

    useEffect(() => {
        if (currenPath === '/coApplicant/relationship-details') {
            getMdmDatas({ name: 'a8Relationhip', query_type: 'RELATIONSHIP' }).then(resp => {
                // setChooseCoApp(resp)
                setlistData(resp);
                setDataName('label')
            }).catch(e => console.log(e))

            setpageLabel(relType)
            setboxSize('md-card');

        }
        else if (currenPath === '/coApplicant/relationship-proof') {
            setpageLabel(relTypeProof)
            setlistData(relationshipProof);
            setboxSize('md-card');
            // setDefaultValue('')
            // return;
        }
        else if (currenPath === '/coApplicant/residing-with-applicant') {

            setpageLabel(resideWithCoApp)
            setlistData([{ data: 'YES' }, { data: 'NO' }]);
            setboxSize("xxs-card");

        }
        else if (currenPath === '/coApplicant/AreYouRelatedToCoApp') {
            setpageLabel(areRelatedCoApp)
            setlistData([{ data: 'YES' }, { data: 'NO' }]);
            setboxSize("xxs-card");

        } else if (isIdProofPage) {
            //need to complete this changes 
            setCommonData({ name: `${currentCoAppCount}_IdAddrCurrentMatch` })
            setboxSize("xs-card");
            setlistData(isYourCurrentAddress);
            console.log(commonData)
        }
        return () => {
            setlistData('');
            setpageLabel('');
            // setDefaultValue('')
            setboxSize('md-card');
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currenPath, currentCoAppCount,]);
    const [isValidPage, setisValidPage] = useState(false);

    useEffect(() => {

        if (coAppFormValues && coAppFormValues.coApplicant) {
            const formValues = coAppFormValues.coApplicant;

            if (formValues[currentCoAppCount] && formValues[currentCoAppCount].value) setisValidPage(true)

        }

        return () => {
            setisValidPage(false)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [coAppFormValues, currentCoAppCount]);

    useCustomeButtonControls(true, 54, isValidPage);
    let defVal;


    return (
        <div className="md-height sm-mobileView mobileViewCenter">
            <Field
                ref={currentReg}
                name={currentCoAppCount}
                type="text"
                component={SelectCardItem}
                dataName={dataName || "data"}
                data={listData}
                sizeCard={boxSize}
                labelOne={""}
                labelTwo={pageLabel}
                centerAlignCard={boxSize === 'xxs-card' && 'centerAlign'}
                callbackFun={() => { }}
                isEducationComponent={currenPath === '/coApplicant/relationship-proof' ? null : false}
                defaultValues={defVal}
            />
        </div>
    )
}

export default CoAppRealtionshipProof;
