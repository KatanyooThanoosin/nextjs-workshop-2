'use client'

import { useEffect, useState } from "react";

async function getBlog(){
  const response = await fetch("http://jsonplaceholder.typicode.com/posts");
  return response.json()
}

export default function Post() {
  const [blog, setBlog] = useState([]);
  
  const initBlog = async () => {
    const blogs = await getBlog();
    setBlog(blogs)
  }
  
  useEffect(() => {
    initBlog()
  }, [])
  
  return (
    <>
      <div>Hello post</div>
      <ul>
        {
          blog.map((b)=>{
            return <li key={b.id}>{b.id} {b.title}</li>
          })
        }
      </ul>
    </>
  );
}