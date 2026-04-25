import { useContext, useEffect } from 'react';
import './App.css';
import { Context } from './Context/context';
import { Route, Routes, useLocation } from 'react-router-dom';
import MainHeader from './Pages/MainHeader';
import Blog from './Pages/Blog';
import Category from './Pages/Category';
import Tag from './Pages/Tag';
import Home from './Pages/Home';

function App() {

  const{fetchBlog}=useContext(Context);

  const loc = useLocation();

  useEffect(() => {
    const searchParams = new URLSearchParams(loc.search);
    const p = searchParams.get("page") ?? 1;
    if (loc.pathname.includes('/tags/')) {
      const tag = loc.pathname.split("/").at(-1).replaceAll("-", " ");
      fetchBlog(p, tag);
    }
    else if (loc.pathname.includes("/categories/")) {
      const category = loc.pathname.split("/").at(-1).replaceAll("-", " ");
      fetchBlog(p, null, category);
    }
    else {
      fetchBlog(p);
    }

  },[loc.pathname, loc.search, fetchBlog])

  return (
    <div>


      <Routes>
        <Route path='/' element={<MainHeader></MainHeader>}>
          <Route index element={<Home></Home>}></Route>
          <Route path='/blog/:blogId' element={<Blog></Blog>}></Route>
          <Route path='/categories/:category' element={<Category></Category>}></Route>
          <Route path='/tags/:tag' element={<Tag/>}></Route>
        </Route>

      </Routes>
    </div>

    
  );

}

export default App;
