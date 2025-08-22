import React, { useEffect, useState } from 'react';
import "./Header.css";
import { FaFacebookF, FaYoutube, FaSearch, FaMapMarkerAlt } from "react-icons/fa";
import { IoPersonSharp } from "react-icons/io5"
import { Link, NavLink, Route, Routes } from 'react-router-dom';
import Home from '../Pages/Home';
import Categories from '../Pages/Categories';

function Header() {
    let [data, setData] = useState([])
    useEffect(() => {
        fetch(`https://bankingkhabar.com/wp-json/wp/v2/categories`).then(a => a.json()).then(b => setData(b))
    }, [])
    return (
        <>
            <div className="top">
                <div className="container">
                    <div className="row align-items-center pt-1">
                        {/* Left side: Social and language */}
                        <div className="col-lg-2">
                            <ul className="list-unstyled d-flex align-items-center gap1">
                                <li>
                                    <div className="fb">
                                        <a href="https://www.facebook.com/bankingkhabar.news" target="_blank" rel="noreferrer">
                                            <FaFacebookF />
                                        </a>
                                    </div>
                                </li>
                                <li>
                                    <div className="yt">
                                        <a href="https://www.youtube.com/channel/UCnnnPOH1g0KuO9zxGhX9Gaw/videos" target="_blank" rel="noreferrer">
                                            <FaYoutube />
                                        </a>
                                    </div>
                                </li>
                                <li className="en px-1">English</li>
                            </ul>
                        </div>

                        <div className="col-lg-2 offset-lg-8">
                            <ul className="list-unstyled d-flex align-items-center justify-content-end  ">
                                <li>
                                    <div className="mp">
                                        <FaMapMarkerAlt />
                                    </div>
                                </li>
                                <li>
                                    <div className="pe">
                                        <IoPersonSharp />
                                    </div>
                                </li>
                                <li>
                                    <div className="se">
                                        <FaSearch />
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Logo*/}
            <div className="logo">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-4">
                            <img className='w-100' src="https://bankingkhabar.com/wp-content/uploads/2022/11/banking-logo.jpg" alt="" />
                        </div>
                        <div className="col-lg-8 text-end">
                            <img className='w-100' src="https://www.onlinekhabar.com/wp-content/uploads/2025/06/V13_BHPS_750x85_Desktop-Ear-Panel.gif" alt="" />
                        </div>
                    </div>
                </div>
            </div>

            {/*Navbar*/}
            <div className="nav mt-3">
                <div className="container bg-danger text-white ">
                    <ul className='list-unstyled d-flex justify-content-between fw-bold'>
                        {data.map(a => (
                            <li className='py-3 px-1' key={a.id}>
                                <NavLink to={`/category/${a.id}`}
                                    className={({ isActive }) => isActive ? "active-category" : ""} >{a.name} </NavLink>
                            </li>
                        ))}
                    </ul>

                </div>
            </div>


            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/category/:cid' element={<Categories />} />
            </Routes>
        </>
    )
}

export default Header;
