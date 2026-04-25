import React, { useContext } from 'react'
import { Context } from '../Context/context';
import Spinner from './Spinner';
import Template from './Template';

function Blogs() {

    const{loading}=useContext(Context);

    return (
        <div className='flex justify-center'>
            {
                loading ? <Spinner></Spinner> : <Template></Template>
            }
        </div>
    )
}

export default Blogs
