import React from 'react'
import { Routes, Route } from 'react-router-dom'
import FetchDatas from './components/FetchDatas'
import Home from './components/Home'

const App = () => {
  return (
    <>
    

    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/assignment1' element={<FetchDatas />} />
      <Route path='/assignment2' element={<h1>Assignment 2</h1>} />
    </Routes>
    </>
  )
}

export default App