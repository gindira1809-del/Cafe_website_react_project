
import React from 'react'
import './Navbar.css'

import cap from '../assets/cap.jpg'

function About() {
  return (
    <div className="about">

      <div className="about-image">
        <img src={cap} alt="Our Cafe"/>
      </div>

      <div className="about-text">

        <h1>About Crème & Crumb</h1>

        <h3>A Little Coffee, A Lot of Happiness</h3>

        <p>
          Welcome to Crème & Crumb, a place where coffee
          and sweetness come together.

          We love serving freshly brewed coffee and
          delicious cakes made to bring a smile to your face.

          Whether you enjoy a strong espresso or a creamy
          latte, we have something special for you.
        </p>

      </div>

    </div>
  )
}

export default About
