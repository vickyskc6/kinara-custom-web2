import React, { useEffect, useState } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import { Field } from 'redux-form';
import { useCustomeButtonControls } from '../../customeHooks/buttonControls/buttonControls';
import useWebLastAccessScreen from '../../customeHooks/lastAccessScreen/useWebLastAccessScreen';
import { combinedLabel } from '../Helper/form/antdRf/antdRF';
import ButtonControlsForPartnerCount from '../MainApplicant/howManyPartnersYouHave/buttonControls';
import { customeGet } from '../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant';
import { Button } from 'antd';
import { useBusinessDetailsLabels, useExistingCustomer } from '../../customeHooks/getCurrentLanuage/useCurrentLanguage';
import { eligibilityProcessVarUpdate } from '../../store/actions/EligibilityCheck';
import { useDispatch } from 'react-redux';
import './indexEligibilityCheck.css';

type Props = {
    formValue: any,
    count?: number,
    dontHaveBtn?: boolean

}

const CountIncreaseBtn = ({ formValue, count = 1 }: Props) => {

  const {lapFlow:{  propertyCoOwnerCnt, } } = useExistingCustomer();

    let { pathname } = useLocation();
    const history = useHistory()
    useWebLastAccessScreen(pathname);
    const { doNotHave } = useBusinessDetailsLabels();
    const [state, setState] = useState({
        labelOne: '', labelTwo: '', name: '',

    });
    const dispatch = useDispatch()

    useEffect(() => {
        if (pathname.includes('/property_coOwnersCount')) {
            setState({
                labelOne:propertyCoOwnerCnt,
                labelTwo: '',
                name: `property_coownerCount_${count}`,
            });
        };

    }, [pathname, count,propertyCoOwnerCnt]);
    const isValid = customeGet(formValue, `${state.name}.value`, null)
    useCustomeButtonControls(true, 80, isValid ? true : false);

    const handleButtonHandler = () => {
        if (pathname.includes('/property_coOwnersCount')) {
            dispatch(eligibilityProcessVarUpdate(state.name, '0', 'String'));
            history.push('/eligibilityCheck/property_youngestCoOwnerAge');
        }
    }
    const styles: any = {
        width: '100%',
        textAlign: 'center',
        marginTop: '13vh',
    }

    return (
        <div className="md-height sm-mobileView">
            <div style={{ marginBottom: "20px" }}>
                {combinedLabel(state.labelOne, state.labelTwo)}
            </div>
            <Field name={state.name} component={ButtonControlsForPartnerCount} />
            {1 > 2 && <div style={styles}>
                <Button className='antBtn' onClick={handleButtonHandler} shape={"round"} size={'large'}  >
                    {doNotHave}</Button>
            </div>
            }
        </div>
    )
}

export default CountIncreaseBtn