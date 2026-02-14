import React from 'react'
import Section1 from './components/Section1/Section1'

const App = () => {
   const users = [
    {
      img:'https://i.pinimg.com/736x/04/d9/ed/04d9eda58b996262c656b0e98bf6da99.jpg',
      intro:'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Atque, natus.',
      tag:'Satisfied'},
    {
      img:'https://i.pinimg.com/736x/e2/15/bd/e215bde933bf54e2fd062b2979131974.jpg',
      intro:'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Atque, natus.', 
      tag:'underServed'},
    {
      img:'https://i.pinimg.com/736x/20/87/b6/2087b63ad7bf2afa5f0221d875c74a37.jpg', 
      intro: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Atque, natus.', 
      tag:'underBanked '
    },
    {
      img:'https://i.pinimg.com/736x/04/d9/ed/04d9eda58b996262c656b0e98bf6da99.jpg',
      intro:'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Atque, natus.',
      tag:'Satisfied'},
       {
      img:'https://i.pinimg.com/736x/04/d9/ed/04d9eda58b996262c656b0e98bf6da99.jpg',
      intro:'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Atque, natus.',
      tag:'Satisfied'},
    
   ]
  return (
    <div>
      <Section1 users={users}/>
    </div>
  )
}

export default App
