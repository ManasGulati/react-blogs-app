import React, { useCallback, useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Context } from "../Context/context";
import Header from "../Components/Header";
import BlogDetails from "../Components/BlogDetails";
import Spinner from "../Components/Spinner";
import axios from "axios";
import { SINGLE_BLOG_ENDPOINT } from "../config/api";

const Blog = () => {
  const [blog, setBlog] = useState(null);
  const [relatedblog, setRelatedblog] = useState([]);
  const location = useLocation();
  const navigation = useNavigate();
  const { loading, setLoading } = useContext(Context);
  const blogId = location.pathname.split("/").at(-1);

  const fetchRelated = useCallback(async () => {
    setLoading(true);
    let Url = `${SINGLE_BLOG_ENDPOINT}?blogId=${blogId}`;
    const { data } = await axios.get(Url);
    setBlog(data.blog);
    setRelatedblog(data.relatedBlogs);
    setLoading(false);
  }, [blogId, setLoading]);

  useEffect(() => {
    if (blogId) {
      fetchRelated();
    }
  }, [blogId, fetchRelated]);

  return (
    <div>
      <Header />
      <div className='w-11/12 max-w-2xl mx-auto mt-[80px]'>
        <button onClick={() => navigation(-1)} className='border-2 border-gray-300 py-1 px-4 rounded-md mt-4 mb-3'>Back</button>
      </div>
      <div className='flex justify-center'>
        {loading ? (
          <Spinner />
        ) : (
          blog && (
            <div className="max-w-[620px] w-11/12 py-3 flex flex-col gap-y-7 mb-[60px] items-center">
              <BlogDetails post={blog} />
              <h2 className='text-xl font-bold self-start'>Related Blogs</h2>
              {relatedblog.map((post) => (
                <BlogDetails key={post.id} post={post} />
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default Blog;

