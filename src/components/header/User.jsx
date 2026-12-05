import React from 'react'
import { CircleUserRound } from 'lucide-react'
import { Link } from 'react-router'

const User = () => {
  return (
    <Link
      to="/signin"
      className="group flex gap-2 bg-gray-700 text-amber-50 px-3 py-2 rounded-2xl hover:bg-gray-200 hover:text-gray-700"
    >
      <CircleUserRound className="text-white group-hover:text-gray-700" />
      <p>Sign In</p>
    </Link>
  )
}

export default User
