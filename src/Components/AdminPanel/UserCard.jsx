import React, {  useContext, useEffect, useState } from 'react'
import { MainContextValue } from '../../MainContext/MainContext'
import { supabase } from '../../SupabaseClient'
import { useNavigate } from 'react-router-dom'
import Loader from '../Loader'
import Button from '../../Mini_comonents/Button'
const UserCard = () => {
let [viewuser , setviewuser] = useState([])
let [loading , setloading] = useState(false)
let navigate = useNavigate()
    let {data , setdata ,viewtask , setviewtask } = useContext(MainContextValue)
    
    let [alluserdata , setalluserdata] = useState([])
    let [filtervalue , setfiltervalue] = useState("")
    async function getuserdata(params) {
      setloading(true)
      let { data:tasks, error } = await supabase.from("UserData").select("*")
      if(!error){

setviewuser(tasks)
setalluserdata(tasks)
setloading(false)       
      }
      else{
        console.log(error.message)
      }
    }
useEffect(()=>{
    getuserdata()
},[])
function FilterData (){
  if(filtervalue.trim() === 0 ){
    setviewuser(alluserdata)
    return
  }
  let taskfilterdata = alluserdata.filter((items)=>{
    return items.emails.toLowerCase().includes(filtervalue.toLowerCase())  
  })
  setviewuser(taskfilterdata)
}

useEffect(()=>{FilterData()},[filtervalue])
async function DeleteUser(UserEmails){
  let newdata = [...viewuser]
  await supabase.from("NewData") .delete().eq("emails" , UserEmails)
  let {data , error} = await supabase.from("UserData").delete().eq("emails" , UserEmails)
if(!error){
    setviewuser(prev => prev.filter(u => u.emails !== UserEmails))
}
else{
  console.log(error)
}
}
  return (
    <div>
      <button className='px-4 py-4 bg-blue-500 m-3 cursor-pointer hover:bg-blue-700 text-white font-bold rounded' onClick={()=>{navigate("/signin")}}>Go To Dashboard</button>
    <div className='w-[100%] flex flex-col items-center'>
        <h1 className='font-bold text-5xl text-center p-3'> <span className='text-[#0057FB] '>Users</span> Emails</h1>
      <input type="text" className='px-4 py-4 border-2 m-2 w-[60%] rounded' placeholder='Search User By Email' value={filtervalue} onChange={(e)=>{setfiltervalue(e.target.value)}}/>
    </div>
      {/* <button className='px-4 py-4 border-2 m-2 rounded' onClick={FilterData}>Search value</button> */}
<div className='w-[100%] flex flex-wrap justify-center'>
{
  loading ? (
<>
<Loader/>
</>
  ) : (
    <>
      {viewuser.length>0 ? (viewuser.map((item , index)=>{
    return(
      <div key={index} className='border p-4 m-4 rounded shadow-md w-[300px] flex flex-col items-left gap-2' >
        <h2 className='font-semibold text-xl'>User {index + 1}</h2>
        <p className='text-gray-700'>Email: {item.emails}</p>
        <button className='bg-blue-500 px-4 py-3 rounded text-white font-bold cursor-pointer' onClick={()=>{navigate(`/admin/viewtask/${item.emails}`)}}> ViewTask</button>
        <button className='bg-blue-500 px-4 py-3 rounded text-white font-bold cursor-pointer' onClick={()=>{DeleteUser(item.emails)}}>Delete</button>
      </div>
    )
  })) : (<h1>Not Found</h1>)}
    </>
  )
}
</div>
    </div>
  )
}

export default UserCard
