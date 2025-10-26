import React from 'react'
import Navbar from './component/NavBar';
import Hero from './component/Hero';
import About from './component/About';
import Footer from './component/Footer';

const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <About/>
      <Footer/>
    </div>
  )
}

export default App;
