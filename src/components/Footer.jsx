import React from 'react'
import { FaRegNewspaper } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa6";
import "./Footer.css"

function Footer() {
  return (
    <div className='footer bg-black py-5 text-white'>
      <div className="container">
        <div className="row">
            <div className="col-lg-6 ">
                <img className='w-100' src="https://bankingkhabar.com/wp-content/uploads/2022/08/logo1-1.jpg" alt="" />
                <br />
                <br />
                <p > <FaRegNewspaper /> सूचना विभाग दर्ता नं : २९१/०७३-७४66</p><br />
                <ul className='list-unstyled'>
                    <li className='ff'><FaPhoneAlt className='text-white' /> फोन नं : 9851018466, 9851215418</li>
                    <li className='ff'><FaEnvelope className='text-white' /> समाचार : bankingkhabar72@gmail.com</li>
                    <li className='ff'><FaEnvelope className='text-white'/> विज्ञापन : bankingkhabaradv@gmail.com</li>
                </ul>
            </div>
            <div className="col-lg-3 offset-lg-3">
                <h4>Chief Editor</h4>
                <p>Madhav Nirdosh</p>
                <br />
                <h4>Coordinator</h4>
                <p>Narayan Kc</p>


            </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
