import React, { useContext } from 'react'
import { MainContextValue } from './MainContext/MainContext'
import { Navigate, useNavigate } from 'react-router-dom'

const ProtectedRoute = ({children}) => {
    // let navigate = useNavigate()
    const {data , setdata , loading} = useContext(MainContextValue)
 if(loading){
  return <h1>Loading...</h1>
 }
 if(!data || data.user.email !== "admin123@gmail.com"){
  return  <Navigate  to="/signin" replace />
}
  return children
}

export default ProtectedRoute
