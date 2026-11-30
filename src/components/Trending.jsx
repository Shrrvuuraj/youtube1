import React from 'react'

const Trending = ({content}) => {
  return (
    <div  className='px-3 py-1 bg-gray-300 border rounded-2xl active:bg-black active:text-amber-50'>
      <p>{content}</p>
    </div>
  )
}

export default Trending
