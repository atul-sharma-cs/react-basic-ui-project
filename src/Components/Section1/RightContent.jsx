import React from 'react'
import 'remixicon/fonts/remixicon.css'
import RightCard from './RightCard'

const RightContent = (props) => {
  
  return (
    <div id='right' className='h-full p-6 w-2/3 flex flex-nowrap gap-10 overflow-x-auto rounded-4xl'>
      {props.users.map(function(elem, idx){

        return <RightCard color={elem.color} img={elem.img} key={idx} id={idx} tag={elem.tag}/>
      })}
    </div>
  )
}

export default RightContent
