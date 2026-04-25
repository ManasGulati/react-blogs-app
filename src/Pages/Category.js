import React from 'react'
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import { useNavigate, useParams } from 'react-router-dom';
import Blogs from '../Components/Blogs';

function Category() {

    const navigation = useNavigate();
    const { category } = useParams();

    return (
        <div>
            <Header></Header>
            <div className='w-11/12 max-w-2xl mx-auto mt-[80px] mb-4'>
                <button onClick={() => navigation(-1)} className='border-2 border-gray-300 py-1 px-4 rounded-md mb-3'>Back</button>
                <h2 className='text-xl font-bold'>
                    Blogs on <span className='text-blue-600'>{category?.replaceAll("-", " ")}</span>
                </h2>
            </div>
            <Blogs></Blogs>
            <Footer></Footer>
        </div>
    )
}

export default Category

