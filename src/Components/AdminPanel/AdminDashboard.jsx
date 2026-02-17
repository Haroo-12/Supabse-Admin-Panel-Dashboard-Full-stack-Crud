import React from 'react'
import UserCard from './UserCard'

const AdminDashboard = () => {
  return (
    <div>
      <h1 className='text-center text-5xl font-extrabold p-3'>welcome <span className='text-[#0057FB]'>Admin Dashboard</span></h1>
      <UserCard/>
    </div>
  )
}

export default AdminDashboard
