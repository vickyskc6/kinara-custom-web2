import React from 'react'
import './Spinner.css'
import spinner from '../../../assets/images/loading.gif'
interface Props {
    
}

const Spinner = (props: Props) => {
    return (
        <div className='spinner'>
            <img loading='lazy' src={spinner} alt={'Loading ...'} />
        </div>
    )
}

export default Spinner
