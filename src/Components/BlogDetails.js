import React from "react";
import { NavLink } from "react-router-dom";

const BlogDetails = ({post}) => {
  return (
    <div className="w-full border-b-2 border-b-gray-200 pb-6">
      <NavLink to={`/blog/${post.id}`}>
        <h2 className="text-xl font-bold text-gray-800 hover:text-blue-600 transition-colors mb-1">
          {post.title}
        </h2>
      </NavLink>
      <p className="text-sm text-gray-500 mb-2">
        By <span className="font-semibold text-gray-700">{post.author}</span>
        {" "}on{" "}
        <NavLink to={`/categories/${post.category.replaceAll(" ", "-")}`}>
          <span className="text-blue-500 hover:underline">{post.category}</span>
        </NavLink>
      </p>
      <p className="text-xs text-gray-400 mb-3">Posted on {post.date}</p>
      <p className="text-gray-700 text-sm leading-relaxed mb-4">{post.content}</p>
      <div className="flex flex-wrap gap-2">
        {post.tags.map((tag, index) => (
          <NavLink key={index} to={`/tags/${tag.replaceAll(" ", "-")}`}>
            <span className="text-xs bg-gray-100 text-blue-600 hover:bg-blue-100 px-2 py-1 rounded-full transition-colors">
              {`#${tag}`}
            </span>
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default BlogDetails;