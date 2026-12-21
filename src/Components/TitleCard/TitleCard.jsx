import React from 'react'

import card1 from '../../assets/cards/card1.jpg'
import card2 from '../../assets/cards/card2.jpg'
import card3 from '../../assets/cards/card3.jpg'
import card4 from '../../assets/cards/card4.jpg'
import card5 from '../../assets/cards/card5.jpg'
import card6 from '../../assets/cards/card6.jpg'
import card7 from '../../assets/cards/card7.jpg'
import card8 from '../../assets/cards/card8.jpg'
import card9 from '../../assets/cards/card9.jpg'
import card10 from '../../assets/cards/card10.jpg'
import card11 from '../../assets/cards/card11.jpg'
import card12 from '../../assets/cards/card12.jpg'
import card13 from '../../assets/cards/card13.jpg'
import card14 from '../../assets/cards/card14.jpg'

// Hero image and icons
import hero_title from '../../assets/hero_title.png'
import play_icon from '../../assets/play_icon.png'
import info_icon from '../../assets/info_icon.png'

import './Titlecard.css'

const TitleCard = () => {
  return (
    <div className="hero">

      {/* Hero Content */}

      <div className="hero-caption">

        <img
          src={hero_title}
          alt="The Protector"
          className="caption-img"
        />

        <p>
          Discovering his ties to a secret ancient order,
          a young man living in modern Istanbul embarks
          on a quest to save the city from an immortal enemy.
        </p>

        <div className="hero-btns">

          <button className="play-btn">
            <img src={play_icon} alt="" />
            Play
          </button>

          <button className="info-btn">
            <img src={info_icon} alt="" />
            More Info
          </button>

        </div>

      </div>

      {/* Movie Section Heading */}

      <h2 className="title-card-heading">
        Popular on Netflix
      </h2>

      {/* Existing Movie Cards */}

      <div className="title-card">

        <a href=""><img src={card1} alt="Kung Fu Panda" /></a>

        <a href=""><img src={card2} alt="Squid Game" /></a>

        <a href=""><img src={card3} alt="Squid Challenge" /></a>

        <a href=""><img src={card4} alt="Jawan" /></a>

        <a href=""><img src={card5} alt="The Ghost" /></a>

        <a href=""><img src={card6} alt="Lucifer" /></a>

        <a href=""><img src={card7} alt="The Railway Men" /></a>

        <a href=""><img src={card8} alt="Young Sheldon" /></a>

        <a href=""><img src={card9} alt="Sacred Games" /></a>

        <a href=""><img src={card10} alt="Adipurush" /></a>

        <a href=""><img src={card11} alt="Sukhee" /></a>

        <a href=""><img src={card12} alt="Mission Raniganj" /></a>

        <a href=""><img src={card13} alt="Leo" /></a>

        <a href=""><img src={card14} alt="All of Us Are Dead" /></a>

      </div>

    </div>
  )
}

export default TitleCard