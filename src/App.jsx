import React from 'react'
import Navbar from './components/Navbar'
import Sections from './components/Sections'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className='text-zinc-200'>
      <Navbar />
      <Sections />
      <Footer />
    </div>
  )
}

export default App
