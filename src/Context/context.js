import axios from 'axios';
import React, { createContext, useCallback, useState } from 'react'
import { BLOGS_ENDPOINT } from '../config/api';

export const Context=createContext();


export default function ContextProvider(props){
    const [loading, setLoading] = useState(false);
    const [posts, setPosts] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [length, setLength] = useState(null);

    const fetchBlog = useCallback(async (page=1, tag, category) => {
        let burl = `${BLOGS_ENDPOINT}?page=${page}`;
        if(tag){
            burl += `&tag=${tag}`;
        }
        if (category){
            burl += `&category=${category}`;
        }
        setLoading(true);
        const {data} = await axios.get(burl);
        setPosts(data.posts);
        setLength(data.totalPages);
        setCurrentPage(data.page);
        setLoading(false);
    }, []);

    const value = {
        loading, setLoading, posts, setPosts, currentPage, setCurrentPage, length, setLength, fetchBlog
    }

    return <Context.Provider value={value}>
        {props.children}
    </Context.Provider>
}
