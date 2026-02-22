import React from 'react'
import Navbar from './components/Navbar'
import Section from './components/Section'
import Blueprints from './components/Blueprints'
import Facts from './components/Facts'
import Materials from './components/Materials'

const App = () => {
  return (
    <div className='main'>
      <Navbar />
      <Section />
      <Blueprints />
      <Facts />
      <Materials />
    </div>
  )
}

export default App
