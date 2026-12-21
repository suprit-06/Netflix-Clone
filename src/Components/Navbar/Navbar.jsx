import React from 'react';
import logo from '../../assets/logo.png'
import search from '../../assets/search_icon.svg'
import notification from '../../assets/bell_icon.svg'
import profile from '../../assets/profile_img.png'
import drop from '../../assets/caret_icon.svg'
import { NavLink } from 'react-router-dom';
import './Navbar.css'

const Navbar = () => {
  return (
    <nav>
      <img src={logo} alt="" />
      <div>
        <NavLink>Home</NavLink>
        <NavLink>Tv Shows</NavLink>
        <NavLink>Movies</NavLink>
        <NavLink>New & Popular</NavLink>
        <NavLink> My List</NavLink>
        <NavLink>Browse By Language</NavLink>
      </div>

      <div>
        <NavLink><img src={search} alt="" /></NavLink>
        <NavLink>children</NavLink>
        <NavLink><img src={notification} alt="" /></NavLink>
        <NavLink><img src={profile} alt="" /><img src={drop} alt="" /></NavLink>
      </div>
      
    </nav>
  );
}

export default Navbar;
