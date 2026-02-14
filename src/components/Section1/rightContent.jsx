import React from 'react'
import RightCard from './RightCard';

const rightContent = (props) =>  {
    
  return (
     <div id='right' className=' h-100vh flex  overflow-x-auto flex-nowrap gap-10   p-6 w-2/3 '>
        {props.users.map((function(elem, idx){

            return <RightCard key={idx} id={idx} img={elem.img} intro={elem.intro} tag={elem.tag} />
        }))
        }
    </div>
  )
}

export default rightContent
