import React, { useEffect, useState } from 'react'
import "./Cat.css"

function Home() {
    let [cat,setCat]=useState([])
    useEffect(()=>{
        fetch(`https://bankingkhabar.com/wp-json/wp/v2/posts/`).then(a=>a.json()).then(b=>setCat(b))
    },[])
  return (
    <div>
      <div className="container">
      <section className='py-5 cc'>
        {cat.map(a=>(
            <div className="ccc border shadow p-4 mt-2 text-center" key={a.id}>
                <h2>{a.title.rendered}</h2>
                <img className='w-100' src={a.featured_image_src} alt="" />
            </div>
        ))}
      </section>
      </div>
    </div>
  )
}

export default Home
