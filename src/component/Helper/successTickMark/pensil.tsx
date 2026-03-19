import React from 'react';
import pensilIcon from "../../../assets/images/pensil.svg";


interface Props {
    callBackFun?:any
}

const Pensil = ({ callBackFun }: Props) => {

    return (
        <span onClick={callBackFun} className={'pensileIcon'}> <img loading='lazy' src={pensilIcon} alt="" /></span>
    )
}

export default Pensil
