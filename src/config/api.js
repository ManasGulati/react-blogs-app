const DEFAULT_API_BASE_URL = "https://codehelp-apis.vercel.app/api";

export const API_BASE_URL = (process.env.REACT_APP_API_BASE_URL || DEFAULT_API_BASE_URL).replace(/\/+$/, "");
export const BLOGS_ENDPOINT = `${API_BASE_URL}/get-blogs`;
export const SINGLE_BLOG_ENDPOINT = `${API_BASE_URL}/get-blog`;
