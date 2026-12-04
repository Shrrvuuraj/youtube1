import React from 'react'

const Trending = ({content}) => {
  return (
    <div  className='px-4 py-1 hover:bg-gray-100 border rounded-2xl active:bg-black active:text-amber-50'>
      <p>{content}</p>
    </div>
  )
}

export default Trending
