import React, { useContext } from 'react'
import { useNavigate, useLocation } from 'react-router-dom';
import { Context } from '../Context/context';

function Footer() {

    const { currentPage, length } = useContext(Context);
    const navigate = useNavigate();
    const location = useLocation();

    function goToPage(page) {
        const params = new URLSearchParams(location.search);
        params.set('page', page);
        navigate(`${location.pathname}?${params.toString()}`);
    }

    return (
        <div className='fixed bottom-0 inset-x-0 bg-white py-2 border-t-2 border-t-gray-300 w-full'>
            <div className='flex items-center gap-x-3 w-11/12 max-w-2xl mx-auto'>
                {currentPage > 1 && (
                    <button onClick={() => goToPage(currentPage - 1)} className='border-2 border-gray-300 py-1 px-4 rounded-md'>Previous</button>
                )}
                {currentPage < length && (
                    <button onClick={() => goToPage(currentPage + 1)} className='border-2 border-gray-300 py-1 px-4 rounded-md'>Next</button>
                )}
                <p className='text-sm font-semibold ml-auto'>page {currentPage} of {length}</p>
            </div>
        </div>
    )
}

export default Footer
