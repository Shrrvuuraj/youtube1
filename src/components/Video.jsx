import React from 'react'

const Video = ({link,timeStamp,title,view,timeAfterPosted,channelName,channelIcon}) => {
  return (
    <div>
      <img src={link} alt="" className='w-102' />
      <span className=''>{timeStamp}</span>
      <h4>{title}</h4>
      <div>{channelIcon} {channelName}</div>
      <div>{view} {timeAfterPosted}</div>
    </div>
  )
}

export default Video
