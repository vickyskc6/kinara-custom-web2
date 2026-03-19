import React from 'react'
import { useHistory } from 'react-router-dom';
import { useContackUsTranslation, useEligibilityCheckSectionString } from '../../customeHooks/getCurrentLanuage/useCurrentLanguage';
import BackButton from '../Helper/BackButton/BackButton';
import Button from '../Helper/Button/Button';
import Header from '../Helper/header/Header'
import SliderStatus from '../Helper/statusBar/Slider';
import "./contactUs.css";

interface Props {

}

// history.push('/assingedToFieldAgent');
// window.addEventListener("popstate", () => { history.go(1); });
// window.history.pushState(null, '', window.location.href);
// window.history.pushState(null, '', window.location.href);

const PerdixStatus = (props: Props) => {
    let { tollFreeLabel, monToFriLabel, callUsLabel } = useContackUsTranslation();
    const { languageValues } = useEligibilityCheckSectionString();
    let isTamilLang = languageValues === "Tamil" ? true : false;
    const history = useHistory()

    return (
        <div>
            <Header title={'Pending Transaction'} phoneICon={true} closeBtn={true} />
            <div className="status_slider_top perdixStatus">

                <SliderStatus step={5} value={50} />

            </div>
            <div className="contactUs_wraper sm-mobileView perdixContact">
                <div style={{ maxWidth: '45vh' }}>
                    <h2 className='perdixBold'>You have Pending transaction on your foreclosable loan accounts</h2>
                    <p  className='perdixInfo'>
                        To proceed with the loan, please clear your pending transaction.for any queries please give us a call
                    </p>
                </div>
                <>
                    <div className="contactUslabelName_wraper existing_LabelName" style={{}} >
                        {/* <p className="cotactUsTopLabel existCust">
                            <p>{msgOne}</p>
                            <p>{msgTwo}</p>
                        </p> */}
                        <p className="cotactUs_Number" >
                            <a href="tel:1-800-103-2683" style={{ fontSize: '1em', fontWeight: 'bolder', color: 'black' }}>{"1-800-103-2683"}</a>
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
                        <div className="callBtn_mobileView" style={{ marginTop: '2%' }} >
                            <Button name={callUsLabel} smallText={isTamilLang ? true : false} callUs={true} />
                        </div>
                    </div>
                </>
            </div>
            <div className="nextArrowBtn" style={{ marginTop: '2%', position: 'fixed', bottom: '7vh', left: '12vh' }} >
                <BackButton text={false} back={() => history.goBack()} />

            </div>
        </div>
    )
}

export default PerdixStatus
