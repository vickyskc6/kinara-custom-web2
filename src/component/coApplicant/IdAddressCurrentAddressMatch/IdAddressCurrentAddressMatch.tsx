import React from 'react'
import { useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { Field, getFormValues } from 'redux-form'
import { useCustomeButtonControls } from '../../../customeHooks/buttonControls/buttonControls'
import { useCoApplicantLabels } from '../../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import useWebLastAccessScreen from '../../../customeHooks/lastAccessScreen/useWebLastAccessScreen'
import { isYourCurrentAddress } from '../../../mapingValue/mapingValue'
import SelectCardItem from '../../Helper/selectCardItem/SelectCardItem';


interface Props {
    currentCoAppCount:any;
}

const IdAddressCurrentAddressMatch = ({currentCoAppCount}: Props) => {

    const formValues: any = useSelector((state: any) => getFormValues("coApplicant")(state))

    let location = useLocation();
    let currenPath = location.pathname;
    useWebLastAccessScreen(currenPath,currentCoAppCount);
    

    let isValidPage = formValues.coApplicant && formValues.coApplicant[`${currentCoAppCount}_IdAddrCurrentMatch`] ? true : false;

    useCustomeButtonControls(true, 58, isValidPage);
    const {idProof:{currentAddressMatch}}= useCoApplicantLabels()

    return (
        <>
            <div className="md-height sm-mobileView" style={{display:'flex',flexDirection:'column',alignItems:'center'}}> 
                <Field
                    labelOne={currentAddressMatch.labelOne}
                    labelTwo={currentAddressMatch.labelTwo}
                    name={`${currentCoAppCount}_IdAddrCurrentMatch`}
                    sizeCard={"xs-card"}
                    data={isYourCurrentAddress}
                    dataName={"select"}
                    component={SelectCardItem}
                    leftAlign={"leftAlign"}
                />
            </div>
        </>
    )
}

export default IdAddressCurrentAddressMatch
