import React from 'react'
import { CircleUserRound } from 'lucide-react'

const User = () => {
  return (
    <div className="group flex gap-2 bg-gray-700 text-amber-50 px-3 py-2 rounded-2xl hover:bg-gray-200 hover:text-gray-700">
  <CircleUserRound className="text-white group-hover:text-gray-700" />
  <p>Sign In</p>
</div>
  )
}

export default User
