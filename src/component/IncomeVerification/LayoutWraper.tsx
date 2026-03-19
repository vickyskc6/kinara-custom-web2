import React, { ReactNode } from 'react'
import Header from '../Helper/header/Header'
import SliderStatus from '../Helper/statusBar/Slider'
import { FormSection } from 'redux-form'
import BackButton from '../Helper/BackButton/BackButton'
import Button from '../Helper/Button/Button'

type Props = {
    title: string,
    phoneIcon?: boolean,
    stepVal: number,
    formSectionName: string,
    backBtnHandler?: any;
    nextBtnHandler?: any;
    nextButtonName: string,
    enableNextButton?: boolean
    children: ReactNode,loadingNextBtn?:boolean
}

export default function LayoutWraper(props: Props) {
    const {
        title,
        phoneIcon,
        stepVal,
        formSectionName,
        backBtnHandler,
        nextBtnHandler,
        nextButtonName,
        enableNextButton,loadingNextBtn
    } = props;
    return (<>
        <Header title={title} phoneICon={phoneIcon} />
        <div>
            <div className={`document_container isSliderTopTrue `}>

                <div className="status_slider_top" >
                    <SliderStatus step={5} value={stepVal} />
                </div>
                <form>

                    <FormSection name={formSectionName}>
                    <div className="md-height welcom_wraper sm-mobileView fitMblView">

                        {props.children}
                    </div>
                    </FormSection>
                </form>
            </div>
            <div className={`button_control_wraper`}>
                <div className={`back_button_wraper`}>
                    {" "}
                    <BackButton text={false} back={backBtnHandler} />
                </div>
                <div className={`status_slider status_slider_bottom_responsive `}>
                    <SliderStatus step={5} value={stepVal} />
                </div>
                <div className={`nextArrowBtn `} tabIndex={1}>
                    <Button
                        name={nextButtonName}
                        color={!enableNextButton}
                        forawardArr={true}
                        appStart={nextBtnHandler}
                        loadingNextBtn={loadingNextBtn}
                    />
                </div>

                <div></div>
            </div>
        </div >

    </>)
}