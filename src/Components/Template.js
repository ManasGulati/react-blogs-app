import React, { useContext } from 'react'
import { Context } from '../Context/context'
import BlogDetails from './BlogDetails';



function Template() {

    const {posts}=useContext(Context);
    return (
        <div className="max-w-[620px] w-11/12 py-3 flex flex-col gap-y-7 my-[100px] items-center">
            {
             posts.map((post) => (
                <BlogDetails key={post.id} post={post} />
        ))
            }
        </div>
    )
}

export default Template
