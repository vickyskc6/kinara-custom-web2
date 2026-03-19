import React from 'react'
import { Field } from 'redux-form'
import SelectCardItem from '../selectCardItem/SelectCardItem'

interface Props {
    labels?:{labelOne:'',labelTwo:''},
    name:string;
    size:string;
    align?:Boolean
    callBack?:any;
    data?:any
}

const DoNotHave = ({labels,name,size,align=false,callBack,data=null}: Props) => {
    return (
        <>
            <Field
                name={name}
                type="text"
                component={SelectCardItem}
                data={[{status:data??'Do Not Have'}]}
                dataName={"status"}
                sizeCard={size}
                labelOne={labels ? labels.labelOne : ""}
                labelTwo={labels ? labels.labelTwo : ""}
                centerAlignCard={align?"centerAlign":''}
                callbackFun={callBack}
                isEducationComponent={false}
            />
        </>
    )
}

export default DoNotHave

