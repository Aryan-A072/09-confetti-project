import React from 'react'
import Card from '../components/Card'
import ConfettiBtn from '../components/ConfettiBtn'

const Home = ({name}) => {
  return (
    <div>
      <Card name={name} />
      <ConfettiBtn />
    </div>
  )
}

export default Home