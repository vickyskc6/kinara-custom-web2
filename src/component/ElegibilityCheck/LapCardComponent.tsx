/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useLocation, useParams } from 'react-router-dom';
import { Field, getFormValues } from 'redux-form';
import { useCustomeButtonControls } from '../../customeHooks/buttonControls/buttonControls';
import useWebLastAccessScreen from '../../customeHooks/lastAccessScreen/useWebLastAccessScreen';
import { ownershipTypeMap, property_occupencyTypeMap, property_ownerRelationMap, yesNoData } from '../../mapingValue/mapingValue';
import { eligibilityProcessVarUpdate, mdmMapping } from '../../store/actions/EligibilityCheck';
import SelectCardItem from '../Helper/selectCardItem/SelectCardItem';
import { customeGet, rejectApplicationProcVar, yearFirstGivenDateChange } from '../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant';
import { propertyCount as propertyCountAction } from '../../store/actions/EligibilityCheck';
import { combinedLabel } from '../Helper/form/antdRf/antdRF';
import './indexEligibilityCheck.css';
import { mainApplicantProcessVarList } from '../../store/actions/mainApplicantActionCreator';
import { useCoApplicantLabels, useExistingCustomer, /* useMainApplicantMapingValues */ } from '../../customeHooks/getCurrentLanuage/useCurrentLanguage'
import { message } from 'antd';
import { formSubmitTastCompletionReq, getMdmDatas } from './PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection';
import { debounceMethod } from '../Helper/helperMethod';
import { useRouteMatch } from 'react-router-dom';
type Props = { callBackFunction?: any; propertyCount?: any, notAddCoApp?: any }
type paramObj = {
    id: any
}

const LapCardComponent = ({ callBackFunction, propertyCount, notAddCoApp }: Props) => {
    const [data, setdata] = useState<any>([]);
    const [labels, setlabels] = useState({
        name: '',
        labelOne: '',
        labelTwo: '',

    });
    let { coAppAlsoCoOwner } = useCoApplicantLabels();

    const { lapFlow: { propertyEligible, propertyIsGiftDeed, propGiftRegSixtyDaysBefore,
        doyouhaveOriginalPropertyDoc,
        currentLoanAgainstProperty,
        relationshipOftheProperty,
        collaterelProperty,
        propertyOccupancy, areAllPropertyOwnerListed,
        propertyCategory, coAppDetails: coAppDetailsName, propertyHasbeenReject } } = useExistingCustomer();


    const [sizeCard, setsizeCard] = useState("md-card")
    const location = useLocation();
    const params: any = useParams();
    let paramAdded = params && params.id ? coAppDetailsName.replace('1', `${params.id}`) : coAppDetailsName;
    const { pathname } = location;
    // let {chooseRelativeCoapp:{labelOne,labelTwo}} = useMainApplicantMapingValues();

    const dispatch = useDispatch();
    let { url: path } = useRouteMatch();
    path = '/' + path.split('/').filter(Boolean)[0]
    const history = useHistory();
    const formValue = useSelector((state: any) => getFormValues("eligibilityCheck")(state));
    const eligiblityExistCustVal = useSelector((state: any) => state.eligibilityContainer);
    const loginReg = useSelector((state: any) => state.loginReg);

    // const {existingCustomerValue} = eligiblityExistCustVal;
    let noAppPartner = customeGet(eligiblityExistCustVal, 'processVariableUpdateList.existCust_PresentInfo_Original.value', null) || customeGet(eligiblityExistCustVal, 'processVariableUpdateList.existCust_PresentInfo.value', null);
    useWebLastAccessScreen(pathname);
    const busineeName = customeGet(eligiblityExistCustVal, 'processVariableUpdateList.eligibile_BusinessName.value', 'null')
    const [centerAlignCard, setcenterAlignCard] = useState(false);

    const [backBtn, setBackBtn] = useState(true)
    const coAppDetailsPath = pathname.includes('/isThisCoAppAlsoCoOwner') ? true : false;
    // const machineNotHypoticateCnt = pathname.includes('/machineDetails/notHypothecated/') ? true : false;
    const urlParam: paramObj = useParams();
    let { belowAreYourCurrentDetails: { PanNumber, Dob, coAppName } } = useExistingCustomer();


    const is09FailureFlow = pathname.includes('/lapFailfor09Stage') ? true : false;
    useEffect(() => {
        setBackBtn(true)
        setsizeCard("md-card")
        setcenterAlignCard(false)

        let setStateDateBasedOnPathName = new Map();


        setStateDateBasedOnPathName.set(`${path}/property_category`, () => {
            debounceMethod(
                {
                    callBack: () => getMdmDatas({ name: 'a8collateralProperty', "query_type": "COLLATERAL PROPERTY", query_category: '"ACCOUNT" ' }).then(resp => {
                        console.log(resp, 'resp')
                        setdata(resp);
                    }).catch(e => setdata([])),
                    delay: 300
                }
            )
            setlabels({
                name: `property_collateralCategory_${propertyCount}`,
                labelOne: propertyCategory,
                labelTwo: '',
            });
            setsizeCard('lg-card')
            return;
        });
        setStateDateBasedOnPathName.set('coApp09FailurePage', () => {
            setBackBtn(false)
            setdata(yesNoData);
            setsizeCard('xs-card');
            setlabels({
                name: is09FailureFlow ? 'loanProductTypeChange' : `CoApp${urlParam.id}_coownerOfHouse`,
                labelOne: is09FailureFlow ? propertyHasbeenReject.labelOne : coAppAlsoCoOwner,
                labelTwo: is09FailureFlow ? propertyHasbeenReject.labelTwo : '',
            });
            return;
        }
        );
        setStateDateBasedOnPathName.set(`${path}/areAllPropertyOwnerListed/`, () => {


            setdata(yesNoData);
            setsizeCard('xs-card');
            setlabels({
                name: `property_allOwnerListed`,
                labelOne: '',
                labelTwo: areAllPropertyOwnerListed,
            });
            return;
        });
        setStateDateBasedOnPathName.set(`${path}/property_occupencyType`, () => {
            setdata(property_occupencyTypeMap);
            setlabels({
                name: `property_occupancyType_${propertyCount}`,
                labelOne: propertyOccupancy,
                labelTwo: '',
            });
        });
        setStateDateBasedOnPathName.set(`${path}/property_ownershipType`, () => {
            setdata(ownershipTypeMap);
            setlabels({
                name: `property_ownershipType_${propertyCount}`,
                labelOne: 'What is the ownership type?',
                labelTwo: '',
            });
        })
        setStateDateBasedOnPathName.set(`${path}/notHypothecated`, () => {
            setsizeCard('xs-card')
            setdata(yesNoData);
            setlabels({
                name: `hypothicateCnt`,
                labelOne: 'Are you willing to hypothecate machines which are free of hypothecation?',
                labelTwo: '',
            });

        });
        setStateDateBasedOnPathName.set(`${path}/property_isApplicantOwner`, () => {
            setsizeCard('xs-card')
            setdata(yesNoData);
            setlabels({
                name: `property_isApplicantOwner_${propertyCount}`,
                labelOne: '',
                labelTwo: collaterelProperty,
            });
        })
        setStateDateBasedOnPathName.set(`${path}/property_ownerRelation`, () => {
            setdata(property_ownerRelationMap);
            setlabels({
                name: `property_ownerApplicantRelation_${propertyCount}`,
                labelOne: relationshipOftheProperty,
                labelTwo: '',
            });
        });
        setStateDateBasedOnPathName.set(`${path}/property_currentLoanPresent`, () => {
            setsizeCard('xs-card')
            setdata(yesNoData);
            setlabels({
                name: `property_currentLoanPresent_${propertyCount}`,
                labelOne: currentLoanAgainstProperty,
                labelTwo: '',
            });
        })
        setStateDateBasedOnPathName.set(`${path}/property_originalDocsPresent`, () => {
            setsizeCard('xs-card')
            setdata(yesNoData);
            setlabels({
                name: `property_originalDocsPresent_${propertyCount}`,
                labelOne: doyouhaveOriginalPropertyDoc,
                labelTwo: '',
            });
        });
        setStateDateBasedOnPathName.set(`${path}/property_otherPropertyStatus`, () => {
            setsizeCard('xs-card')
            setdata(yesNoData);
            setcenterAlignCard(true)
            setlabels({
                name: `property_otherPropertyStatus`,
                labelOne: propertyEligible.labelOne,
                labelTwo: propertyEligible.labelTwo
            });
        })

        setStateDateBasedOnPathName.set(`${path}/isPropertyGiftDeed`, () => {
            setsizeCard('xs-card')
            setdata(yesNoData);
            setlabels({
                name: `property_isPropertyGiftDeed_${propertyCount}`,
                labelOne: '',
                labelTwo: propertyIsGiftDeed,
            });
        })
        setStateDateBasedOnPathName.set(`${path}/propGiftRegSixtyDaysBefore`, () => {
            setsizeCard('xs-card')
            setdata(yesNoData);
            setlabels({
                name: `property_propGiftRegSixtyDaysBefore_${propertyCount}`,
                labelOne: '',
                labelTwo: propGiftRegSixtyDaysBefore,
            });
        })

        if (pathname.includes('/chooseCoApplicant')) { }

        const coApp09FailurePage = coAppDetailsPath || is09FailureFlow ? 'coApp09FailurePage' : '';
        return coApp09FailurePage ? setStateDateBasedOnPathName.get(coApp09FailurePage)() : setStateDateBasedOnPathName.get(pathname)();




        // if (pathname.includes('/property_category')) 

        // if (coAppDetailsPath || is09FailureFlow) 
        // if (pathname.includes('/areAllPropertyOwnerListed')) 
        // if (pathname.includes('/property_occupencyType')) 
        // if (pathname.includes('/property_ownershipType')) 
        // if (machineNotHypoticateCnt) 
        // if (pathname.includes('/property_isApplicantOwner')) 
        // if (pathname.includes('/property_ownerRelation')) 

        // if (pathname.includes('/property_isApplicantOwner')) {
        //     setsizeCard('xs-card')
        //     setdata(yesNoData);
        //     setlabels({
        //         name: `property_isApplicantOwner_${propertyCount}`,
        //         labelOne: '',
        //         labelTwo: collaterelProperty,
        //     });
        // }
        // if (pathname.includes('/property_currentLoanPresent')) 
        // if (pathname.includes('/property_originalDocsPresent')) 
        // if (pathname.includes('/property_otherPropertyStatus')) 
    }, [pathname, propertyCount, coAppDetailsPath, urlParam, doyouhaveOriginalPropertyDoc, currentLoanAgainstProperty, relationshipOftheProperty, collaterelProperty, propertyOccupancy, propertyCategory,]);
    const isValid = customeGet(formValue, `eligibilityCheck.${labels.name}.valueInfo.value`, null);
    const callBackHandler = async (value: any) => {
        if (is09FailureFlow) {
            dispatch(eligibilityProcessVarUpdate(labels.name, value.value, 'String'));
            if (value.value === 'NO') {
                const submitForm = await formSubmitTastCompletionReq(loginReg?.data?.id, 'type', busineeName, 'eligibile_BusinessName');
                if (submitForm) {

                    history.push(`${path}/applicationRejectedByPropertyValuation`);
                    message.info('Application rejected');
                    return;
                } else {
                    if (!submitForm) { message.error('Sorry... Due to some technical issues we could not complete the form. Please try again after sometime.'); return; }
                }
            }
            const errorData = rejectApplicationProcVar('', {})

            dispatch(eligibilityProcessVarUpdate('', { ...errorData, productTypeChanged: { type: 'Boolean', value: true, valueInfo: {} } }));
            history.push(`${path}/chooseProductType`);
            return;
        }
        if (pathname.includes('/mainApplicant')) dispatch(mainApplicantProcessVarList(labels.name, value.value, 'String'))
        else dispatch(eligibilityProcessVarUpdate(labels.name, value.value, 'String'));

        const paramId = urlParam?.id ? parseInt(urlParam.id) : 1;;
        switch (pathname) {
            case `${path}/propGiftRegSixtyDaysBefore`:
                callBackFunction('lap', { [labels.name]: { value: value.value, type: 'string' } })
                break;
            case `${path}/isPropertyGiftDeed`:
                dispatch(eligibilityProcessVarUpdate(`${labels.name}`, value.value, 'String'));
                 value.value.toLowerCase() === 'yes' ? history.push(`${path}/propGiftRegSixtyDaysBefore`) : callBackFunction('lap', { [labels.name]: { value: value.value, type: 'string' } });
                break;
            case `${path}/property_category`:
                {
                    const categoryVar = labels.name.replace(`_${propertyCount}`, '');
                    dispatch(eligibilityProcessVarUpdate(`${categoryVar}Value`, value.label, 'String'))
                    dispatch(mdmMapping({ [categoryVar]: { value: value.label, code: value.value } }))
                    history.push(`${path}/property_occupencyType`);

                }
                break;
            case `${path}/property_occupencyType`:
                {
                    const nextPathStr = ['fully tenanted', 'partially self occupied'].includes(value.value) ? 'noOfTenants' : 'property_isApplicantOwner';
                    history.push(`${path}/${nextPathStr}`);
                }
                break;
            case `${path}/property_isApplicantOwner`:
                const nextPathStr = value.value === 'NO' ? `property_ownerRelation` : `property_coOwnersCount`
                history.push(`${path}/${nextPathStr}`);
                break;
            case `${path}/property_ownerRelation`:
                history.push(`${path}/property_coOwnersCount`);
                break;
            case `${path}/property_currentLoanPresent`:
                history.push(`${path}/lap-coOwnerAge`)
                break;
            case `${path}/property_originalDocsPresent`:
                callBackFunction('lap', value.value);
                break;
            case `${path}/property_otherPropertyStatus`:
                const otherPropStatusStr = value.value === 'NO' ? { path: '/preScreeningloanType', actions: () => { } } : { path: '/property_category', actions: () => dispatch(propertyCountAction(2)) };
                otherPropStatusStr.actions();
                history.push(`${path}${otherPropStatusStr.path}`)

                break;
            case `${path}/isThisCoAppAlsoCoOwner/${paramId}`:

                if (noAppPartner?.coApplicantDetails[paramId]) history.push(`/mainApplicant/isThisCoAppAlsoCoOwner/${paramId + 1}`)
                else history.push('/mainApplicant/areAllPropertyOwnerListed/')
                break;
            case `${path}/areAllPropertyOwnerListed/`:
                if (value.value === 'NO') history.push(`/mainApplicant/newCoAppCnt`)
                else { notAddCoApp('NO') };
                break
            default:
                history.push(`${path}/property_category`)
                break;
        }

        // if (pathname.includes('/property_currentLoanPresent')) history.push(`${path}/lap-coOwnerAge`) //property_value
        // if (pathname.includes('/property_originalDocsPresent')) {
        // callBackFunction('lap', value.value);
        // }
        // if (pathname.includes("/property_otherPropertyStatus")) {
        //     if (value.value === 'NO') history.push(`${path}/preScreeningloanType`);
        //     else { dispatch(propertyCountAction(2)); history.push(`${path}/property_category`); }
        // }

        // if (coAppDetailsPath) {
        //     const paramId = parseInt(urlParam.id);
        //     if (noAppPartner?.coApplicantDetails[paramId]) history.push(`/mainApplicant/isThisCoAppAlsoCoOwner/${paramId + 1}`)
        //     else history.push('/mainApplicant/areAllPropertyOwnerListed/')
        // }
        // if (pathname.includes('/areAllPropertyOwnerListed')) {
        //     if (value.value === 'NO') history.push(`/mainApplicant/newCoAppCnt`)
        //     else { notAddCoApp('NO') }

        // }

    };
    useCustomeButtonControls(backBtn, 80, isValid ? true : false);
    const singleLabel = {
        width: '331px'
    };
    const getCoAppDocs = () => {
        let coAppDetails: any = [];
        noAppPartner?.coApplicantDetails.map((item: any, index: number) => {
            if (item.hasOwnProperty('panNumber') && urlParam.id - 1 === index) {
                coAppDetails.push(
                    { label: PanNumber, value: item.panNumber || '-' },
                    { label: coAppName, value: item.customerName || '-' },
                    { label: Dob, value: yearFirstGivenDateChange(item.dob, true) || '-' },
                );
            }
            return null;
        })
        return coAppDetails;
    };
    return (
        <div className="md-height sm-mobileView">
            {
                coAppDetailsPath ? <div>
                    <div style={singleLabel}>
                        {combinedLabel(paramAdded, '')}
                    </div>
                    <div>
                        {getCoAppDocs().map((item: any, index: number) => {
                            return (<div key={item.value} className='coAppDetails_container'>
                                <p>{item.label}</p>
                                <p>{item.value}</p>

                            </div>)
                        })}
                    </div>
                    <div style={singleLabel}>
                    </div>
                </div> : null
            }
            <Field
                name={labels.name}
                type="text"
                component={SelectCardItem}
                data={data.length ? data : []}
                dataName={"label"}
                sizeCard={sizeCard}
                labelTwo={labels.labelTwo ? labels.labelTwo : ""}
                labelOne={labels.labelOne ? labels.labelOne : ""}
                callbackFun={callBackHandler}
                isEducationComponent={true}
                centerAlignCard={centerAlignCard || coAppDetailsPath ? 'centerAlign' : ''}
                spaceBetween={centerAlignCard ? true : ''}
            />
        </div>
    )
}

export default LapCardComponent;


