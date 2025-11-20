import Image from "next/image";

export default async function Daily() {

  const response = await fetch("http://jsonplaceholder.typicode.com/posts")
  const posts = await response.json();
  
  return (
    <>
      <div>Hello Daily</div>
      <ul>
        {
          posts.map((post)=>(
            <li key={post.id}>{post.id} {post.title}</li>
          ))
        }
      </ul>
      <img src="/file.svg" alt="file logo" />
      <Image src="/globe.svg" alt="globe logo" width="900" height="900"/>
    </>
  );
}