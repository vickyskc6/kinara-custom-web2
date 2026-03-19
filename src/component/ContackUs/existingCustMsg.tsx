import React from 'react'
import Header from '../Helper/header/Header';
import callWomen from '../../assets/images/Call Center_Woman.png'
import Button from '../Helper/Button/Button';
import { useContackUsTranslation, useEligibilityCheck, useEligibilityCheckSectionString, useExistingCustomer } from '../../customeHooks/getCurrentLanuage/useCurrentLanguage';
import { useHistory, useLocation } from 'react-router-dom';
import useWebLastAccessScreen from '../../customeHooks/lastAccessScreen/useWebLastAccessScreen';

interface Props {

}

const ExistingCustMsg = (props: Props) => {
    const { nextBtn, } = useEligibilityCheck();
    let {  tollFreeLabel, monToFriLabel } = useContackUsTranslation();
    const { languageValues } = useEligibilityCheckSectionString();
    const {newFlowToExisting:{messageOne,messageTwo,title}} = useExistingCustomer()
    let isTamilLang = languageValues === "Tamil" ? true : false;
    const  history  = useHistory();
    let location = useLocation();
    let currenPath = location.pathname;
    useWebLastAccessScreen(currenPath);
    const msgOne = messageOne;
    const msgTwo = messageTwo

    return (
        <div>
            <Header title={title} phoneICon={true} closeBtn={true}/>
            <div className="contactUs_wraper sm-mobileView">
                <p className={`cotactUsTopLabel mobileView existCust `}>
                    <p className={`existCUstMobile ${isTamilLang?'tamilLangExist':''}`}>{msgOne}</p>
                    <p className={`existCUstMobile ${isTamilLang?'tamilLangExist':''}`}>{msgTwo}</p>
                </p>
                <div>
                    <img  loading='lazy' src={callWomen} alt="contact us" />
                </div>
                <>
                    <div className="contactUslabelName_wraper existing_LabelName">
                        <p className="cotactUsTopLabel existCust">
                            <p>{msgOne}</p>
                            <p>{msgTwo}</p>
                        </p>
                        <p className="cotactUs_Number">
                            <a href="tel:1-800-103-2683">{"1-800-103-2683"}</a>
                        </p>
                        <div className="contactUs_small_text">
                            <p>{tollFreeLabel}</p>
                            <p>{monToFriLabel}</p>
                        </div>
                       {/* <p className="contactUs_emailLabel" id={isTamilLang ? "tamilLangContactUs" : ""}>
                            {emailUsAnyTimeLabel}
                        </p>
                         <a className="contactUs_emailLabel email" href="mailTo:help@kinaracapital.com">
                            help@kinaracapital.com
                        </a> */}
                        <div className="nextArrowBtn" style={{ marginTop: '2%' }} >
                            <Button name={nextBtn} forawardArr={true} smallText={isTamilLang ? true : false}  appStart={()=>history.push('/eligibilityCheck/welcomeExistingCustomer')}/>
                        </div>
                    </div>
                </>
            </div>
        </div>
    )
}

export default ExistingCustMsg;
