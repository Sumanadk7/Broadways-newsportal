import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import "./Cat.css";

function Categories() {
    let { cid } = useParams();
    let [cat, setCat] = useState([])
    useEffect(() => {
        fetch(`https://bankingkhabar.com/wp-json/wp/v2/posts?categories=${cid}`).then(a => a.json()).then(b => setCat(b))
    }, [cid])
    return (
        <div>
            <div className="container">
                <section className='py-5 cc'>
                    {cat.map(a => (
                        <div className="ccc border shadow p-4 mt-2 text-center" key={a.id}>
                            <h5>{a.title.rendered}</h5>
                            <img className='w-100 ' src={a.featured_image_src} alt="" />
                            <div className="btnn">Read more</div>
                        </div>
                    ))}
                </section>
            </div>
        </div>
    )
}

export default Categories
