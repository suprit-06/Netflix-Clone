import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Pages/Home/Home';
import Login from './Pages/Login/Login';
import Player from './Pages/Player/Player';
import TvShows from './Pages/TvShows/TvShows';
import "./App.css"

const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/player/:id' element={<Player/>}/>
      <Route path='/tvshows' element={<TvShows/>}/>
    </Routes>
    </BrowserRouter>
  );
}

export default App;
