import React from 'react'
import NavBar from './Components/NavBar'
import { Route, Routes } from 'react-router-dom'
import Home from './Components/Home'
import About from './Components/About'
import Navigation from './Components/Navigation'

const App = () => {
  return (
<>
<div>
  <header>
    <NavBar/>
  </header>
  <main>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/About' element={<About/>}/>
       <Route path='/Navigation'element={<Navigation/>}/>

    </Routes>
  </main>
</div>
  </>
  )
}

export default App