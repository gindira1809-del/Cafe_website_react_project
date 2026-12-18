


import React from 'react'
import {Link} from 'react-router-dom'
import hero from '../assets/hero.jpg'


function Home() {
  return (
    <div className="home">

      <div className="home-text">
        <h1>Every Cup Has A Story</h1>

        <p>
          Fresh coffee, delicious cakes and beautiful
          moments. Welcome to Crème & Crumb.
        </p>

        <Link to="/products" className="home-btn">
          Explore Menu
        </Link>
      </div>

      <div className="home-image">
        <img src={hero} alt="Coffee cup"/>
      </div>

    </div>
  )
}

export default Home;
