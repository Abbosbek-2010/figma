import React from 'react'
import "./Header.css"
import Group from "../assets/Group 6.png"
import { IoSearchSharp } from "react-icons/io5";
import { FiShoppingCart } from "react-icons/fi";
import { FaRegUser } from "react-icons/fa6";
import Skate from "../assets/skate.png"
import gr from "../assets/Group 9.png"
import gr2 from "../assets/Group 8.png"
import gr3 from "../assets/Group 7.png"
import vect from "../assets/Vector.png"
import disney from "../assets/Group 22.png"
import pol from "../assets/Group 20.png"
import etos from "../assets/Group 24.png"

const Header = () => {
  return (
    <div>



        <div>

          <div className="boss">
            <div className='spa'>
            <img src={Group} alt="" className='skate'/>
          </div>

          <div className='nav'>
            <ul>
              <li><a>Home</a></li>
              <li><a>Collections</a></li>
              <li><a>Accessories</a></li>
              <li><a>Lookbook</a></li>
            </ul>
          </div>

          <div className='icon'>
            <IoSearchSharp />
            <FiShoppingCart />
            <FaRegUser />
          </div>
          </div>

          <hr className='hr'/>
        </div>


        <div className='big2'>

          <div className='text'>
            <div>
              <h3>Learn to fall & flying high</h3>
              <h1 className='h1'>GO <span>F</span> <span>L</span> <span>Y</span> <span>I</span> <span>N</span> <span>G</span></h1>
              <h1>Skateboarding</h1>
              <h1>For Everyone</h1>
              <p className='p'>It slow and practicing these basic steps, you’ll be well on <br /> your way to mastering the board.</p>
              <button className='bug'>Contact us</button>
              <button className='bug bugs'>Start buying →</button>
            </div>

            <div className='color'>
              <div>
                <img src={gr} alt="" />
                <h4>Color</h4>
                <p>red</p>
              </div>
              <div>
                <img src={gr2} alt="" />
                <h4>Weight</h4>
                <p>10 kg</p>
              </div>
              <div>
                <img src={gr3} alt="" />
                <h4>Demesiom</h4>
                <p>7.75 X 42.52</p>
              </div>
            </div>

          </div>
          

          <div className='skatee oval'>
            <div className='ova'>
              <img src={Skate} alt="" />
            </div>
          </div>

        </div>



        <div className="big3">
          <div className='gir'>
            <img src={vect} alt="" />
          <img src={disney} alt="" />
          <img src={pol} alt="" />
          <img src={etos} alt="" />
          </div>
          <div>
            <h2>BRANDS AVAILABLE</h2>
          <p>We have available stock for all <br /> famous brands you can order from <br /> our website.</p>
          </div>
        </div>



    </div>
  )
}

export default Header