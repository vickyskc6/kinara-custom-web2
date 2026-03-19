import React from 'react';
import { Field } from 'redux-form';
import SelectCardItem from '../Helper/selectCardItem/SelectCardItem';


export type cardProps = {
    name: string,
    dataName?: string,
    labelOne: string,
    labelTwo: string,
    data: Array<{
        id: string, label: string,value?:string
    }>,
    callbackFun: (data: any) => void,
    sizeCard?: string,
    centerAlignCard?: string,
    spaceBetween?: boolean,
    className?: boolean
    smallText?: boolean
    validate?: any,
    disabledField?:boolean
    showLabel?:boolean
}

function CardComponent({
    dataName = 'label',
    sizeCard = 'sm-card',
    centerAlignCard = "centerAlign",
    spaceBetween = false,
    className = true,
    smallText = false,
    ...rest
}: cardProps) {
    return (<div className={className ? "md-height sm-mobileView" : ''}>
        <Field
            component={SelectCardItem}
            dataName={dataName}
            sizeCard={sizeCard}
            centerAlignCard={centerAlignCard}
            spaceBetween={spaceBetween}
            smallText={smallText}
            {...rest}
        />
    </div>);
}

export default CardComponent;