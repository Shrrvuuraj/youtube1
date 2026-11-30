import React from 'react'

const Bars = ({icon,text}) => {
  return (
    <div className='flex border-2 rounded-2xl border-transparent gap-2 p-1 hover:border-black '>
      {icon} <p>{text}</p>
    </div>
  )
}

export default Bars
