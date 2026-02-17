import React, {  useContext, useEffect } from 'react'
import { MainContextValue } from '../../MainContext/MainContext'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../../SupabaseClient'
import { useState } from 'react'
import Loader from '../Loader'
import Button from '../../Mini_comonents/Button'
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
const ViewTask = () => {
    const navigate = useNavigate() 
let {email} = useParams()
    let [index , setindex] = useState(null)
    let [loading , setloading] = useState(false)
    let [inputvalue , setinputvalue] = useState("")
    let [displayone , setdisplaone] = useState("block")
    let [displaytwo , setdisplaytwo] = useState("hidden")
    let [ filtervalue , setfiltervalue] = useState("")
    let [alluserdata, setalluserdata] = useState([])
        let {data , setdata ,viewtask , setviewtask ,userdata , setuserdata ,refreshTasks } = useContext(MainContextValue) 
async function gettaskbyemail(email) {
    setloading(true)
  let { data: task, error } = await supabase
//   setloading(true)
    .from("NewData")
    .select("*")
    .eq("emails", email);
    if (!error) {
        setuserdata(task)
        setalluserdata(task)
        setloading(false)
    }
    else{
console.log(error.message)
    }
}
useEffect(()=>{
    gettaskbyemail(email)

},[])
async function handledelete(id){
let {data , error} = await supabase.from("NewData").delete().eq("id" , id)
if(!error){
    alert("Task deleted successfully")
   setuserdata(userdata.filter(item=>item.id !== id))

}
else{
    console.log(error.message)
}
}
async function handleuserdata() {
    setloading(true)
    if(!inputvalue || inputvalue.trim() === "") {
        alert("Please enter a task")
        setloading(false)
        return
    }

   
    if(!userdata || userdata.length === 0){
        alert("User ke liye pehle se koi task nahi")
        return
    }

    const userId = userdata[0].user_id 
    let { data: taskData, error: taskError } = await supabase
        .from("NewData")
        .insert({
            task: inputvalue,
            emails: email,
            user_id: userId   
        })
        .select()
        .single()

    if(!taskError){
        setuserdata([...userdata, taskData])
        setinputvalue("")
        setloading(false)
        // setloading()

   

    } else {
        console.log(taskError.message)
    }
}


async function handleEdit(item){    
setindex(item.id)
console.log(index)
setinputvalue(item.task)
setdisplaone("hidden")
    setdisplaytwo("block") 


}


async function handleuserUpdate(params) {
setdisplaone("block")
    setdisplaytwo("hidden") 
    if(inputvalue=== "" || inputvalue === null) return
    else{
    let {data , error} = await supabase.from("NewData").update({
        task : inputvalue,
        
    }) .eq("id", index)   
    if(!error){
let newmapp = userdata.map((item)=>{
    return item.id === index ? {...item , task:inputvalue} : item
})
setuserdata(newmapp)
setinputvalue("")
    }
    }

}
function filterdata (){
     if(filtervalue.trim() === ""){
        setuserdata(alluserdata)
        return
    }
let tasksfilter = alluserdata.filter((item)=>{
  return item.task.toLowerCase().includes(filtervalue.toLowerCase())  
})
setuserdata(tasksfilter)
//   console.log(tasksfilter)
  if(tasksfilter.length === 0){
console.log("Not Found")
  }



}
useEffect(()=>{
filterdata()
},[filtervalue])
  return (
        <>

<div>
<button className="bg-blue-500 m-3 cursor-pointer hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={()=>{navigate('/admin')}}>
        Go To Admin
      </button>
    <h1 className='font-bold text-4xl text-center '>Users Tasks by <span className='text-[#0057FB]'>{email}</span> </h1>
   <div className='flex items-center justify-center m-3'>

     <input type="text" placeholder='set user data ' className='w-[50%] px-4 py-4 rounded font-bold border borer-1' value={inputvalue} onChange={(e)=>{setinputvalue(e.target.value)}} />
    <button onClick={handleuserdata} className={`bg-[#0057FB] cursor-pointer px-4 py-4 rounded m-2 ${displayone} text-white font-bold`}>AddUserTask</button>
    <button onClick={handleuserUpdate} className={`border-[#0057FB] cursor-pointer px-4 py-3 rounded ${displaytwo} text-white font-bold`}>AddUser update</button>
   </div>
<div className='flex justify-center m-3'>
    <input type="text" placeholder='filter user task  ' className='w-[80%] px-4 py-4 rounded font-bold border borer-2' value={filtervalue} onChange={(e)=>{setfiltervalue(e.target.value)}  }/>

</div>

{
    loading ? (
        <>
        <Loader/>
        </>
    ) : (
        <div className='flex justify-center flex-col items-center'>
        { userdata.length> 0 ? (userdata.map((item , index)=>{
    return(
        <div key={index} className='border p-4 m-4 w-[80%] rounded shadow-md flex flex-col items-left gap-2'>
      <h2 className='font-bold text-xl text-[#0057FB]'>Task {index + 1}</h2>
   <div className='flex justify-between items-center'>
       <div>
      <p className='text-gray-700 font-bold'>Task :{item.task}</p>

      </div>
    <div>
<button onClick={()=>handledelete(item.id)} className='bg-blue-500 m-2 cursor-pointer px-4 py-4 rounded text-white font-bold'><MdDelete/></button>
         <button onClick={()=>{handleEdit(item)}} className='border-1 border-[#0057FB] m-2 cursor-pointer px-4 py-4 rounded text-black font-bold'><CiEdit/></button>
    </div>
   </div>
       
      </div>)})) :  ( <h1>Not Found </h1>)}   
        </div>
    )
}
</div>

    
    </>
  
 )   
}

export default ViewTask
