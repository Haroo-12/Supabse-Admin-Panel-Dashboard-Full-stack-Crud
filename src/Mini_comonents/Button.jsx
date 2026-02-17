import React from 'react'
import { useNavigate } from 'react-router-dom'

const Button = () => {
    let navigate = useNavigate()
  return (
    <div>
      <button className="bg-blue-500 m-3 cursor-pointer hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={()=>{navigate('/')}}>
        Go To Dashboard
      </button>
    </div>
  )
}

export default Button
