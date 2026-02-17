import React, {  useContext, useEffect, useState } from 'react'
import { supabase } from '../SupabaseClient'
import { useNavigate } from 'react-router-dom'
import { MainContextValue } from '../MainContext/MainContext'
import { FaListAlt } from "react-icons/fa";
import { IoIosClose } from "react-icons/io";
import Loader from './Loader'
import Card from '../Mini_comonents/Card'
const Dashboard = () => {

    const [inputvalue ,setinputvalue] = useState()
    const [loading , setloading] = useState(false)
    const [display ,setdisplay] = useState("hidden")
    const [displaytwo , setdisplaytwo] = useState("hidden")
    const [navdisplay ,setnavdisplay] = useState("block")
    const [navdisplaytwo , setnavdisplaytwo] = useState("hidden")
    const [navdisplaythree , setnavdisplaythree] = useState("hidden")
    const [displaythree , setdisplaythree] = useState("block")
    const [editindex , seteditindex] = useState(Number)
        const {data ,setdata , userdata ,setuserdata} = useContext(MainContextValue)
    let navigate = useNavigate();
    async function getdata() {
  if (!data) return; // user login nahi hai

  const userId = data.user.id;

  let { data: tasks, error } = await supabase
    .from("NewData")
    .select("*")
    .eq("user_id", userId);

  if (!error) {
    setuserdata(tasks);
  } else {
    console.log(error.message);
  }
}

    useEffect(() => {
        getdata()
    } , [data])
   async function AddTask() {
    setloading(true)
  if (!inputvalue) {
    alert("please input your task")
    setloading(false)
    return
  }

  if (!data) {
    alert("user not logged in")
    navigate("/signin")
    return
  }

  const userId = data.user.id
console.log(data.user.user_metadata.email)
  let { data: insertedTask, error } = await supabase
    .from("NewData")
    .insert({
      task: inputvalue,
      user_id: userId,
      emails : data.user.user_metadata.email
    })
    .select()
    .single()

  if (!error) {
    setuserdata([...userdata, insertedTask])
    setinputvalue("")
    setloading(false)
  } else {
    console.log(error.message)
  }
}

   async function handleDelete(index){
    const newdata = [...userdata]
    const taskid = newdata[index].id
    let {data , error} = await supabase.from("NewData").delete().eq("id" , taskid)   
    if(!error){
        newdata.splice(index , 1)
        setuserdata(newdata)

    }
    else{
        console.log(error.message)
    }
}
    function handleEdit(index){
        const newdata = [...userdata]
        setinputvalue(newdata[index].task)
        seteditindex(index)
        setdisplaytwo("block")
        setdisplaythree("hidden")
    }
     const users = data
    async function handleUpdate(index){
          if(inputvalue === "" || inputvalue === null){
                alert("please input your task")
                setloading(false)
                return
            }
            else{
                let newdata = [...userdata]
                let taskid = newdata[editindex].id
                let {data , error} = await supabase.from("NewData").update({
                    task : inputvalue,
                     user_id : users.id
                }).eq("id" , taskid)
                .select()
                .single()
if(!error){
    const newdata = [...userdata]
        newdata[editindex].task = inputvalue
        setuserdata(newdata)
        setloading(loading)
        setdisplaytwo("hidden")
        setdisplaythree("block")
        setinputvalue("")
}
else{
    console.log(error.message)
}
            }
    
    }
    async function LogOutData(){
        let {error} = await supabase.auth.signOut()
        if(!error){
            setdata(null)
            navigate("/signin")
    
        }
        else{
            console.log(error.message)
        }
    }
    function Setopen() {
    setnavdisplay("hidden")        
    setnavdisplaythree("block")    
    setnavdisplaytwo("block")      // navbar content show
}

function Setclose(){
    setnavdisplay("block")         
    setnavdisplaythree("hidden")  
    setnavdisplaytwo("hidden")     
}

    useEffect(()=>{
        if(!data){
            setdisplay("hidden")
        }
        else{
            setdisplay("block")
        }
    },[])

  return (
    <div>
      {
        data&& 
      <h1 className='font-bold text-5xl m-2 text-center uppercase '> <span className='text-[#0057FB]'>Welcome</span> {data.user.user_metadata.name}</h1>

      }
        <div className={` flex flex-col lg:flex-row sm:flex-col  justify-between items-center h-[150px] border-b-2 border-b-[#0057FB]
  lg:flex`}>
<div className={`${navdisplaytwo} sm:${navdisplaytwo} lg:block`}>
      {data&& <h1>
            <span className='font-bold p-2'>Name : {data.user.user_metadata.name}</span> <br />
                <span className='font-bold p-2'>Email : {data.user.user_metadata.email}</span>
            </h1>}
</div>
       <div className={`${navdisplaytwo} sm:${navdisplaytwo} lg:block`}>
         <button type='button' className= {`bg-[#0057FB] cursor-pointer px-4 py-4 rounded m-1 `}  onClick={()=>{navigate('/signin')}}>Login</button>
        <button type='button' className= {`border-1 border-[#0057FB] cursor-pointer px-4 py-4 rounded m-1`}  onClick={()=>{navigate('/signup')}}>Signup</button> 
      <button className = {`border-1 border-[#0057FB] px-4 py-4 rounded cursor-pointer ` } onClick={()=>{LogOutData()}} >Logout</button><br />
       </div>
       <div className='flex self-end items-end fixed'>
            <div className={`${navdisplay} sm:${navdisplay} font-bold text-2xl text-[#0057FB] lg:hidden flex justify-end items-end self-end m-3 cursor-pointer`}>

         <button className='cursor-pointer' onClick={()=>{Setopen()}}><FaListAlt/></button>   
        </div>
                   <div className={` ${navdisplaythree} sm:${navdisplaythree} font-bold text-3xl text-[#0057FB] lg:hidden flex justify-end items-end self-end m-3 cursor-pointer`}>

         <button className='cursor-pointer' onClick={()=>{Setclose()}}><IoIosClose/></button>   
        </div>
       </div>
        </div>
      
   <div className='w-[100%] flex justify-center items-center mt-2'>
    <div className='w-[70%] lg:w-[60%] sm:w-[70%] m-1 '>
   <input type="text" placeholder='please input your  ' className='w-[100%] px-4 py-4 rounded border border-1 m-1' value={inputvalue} onChange={(e)=>{setinputvalue(e.target.value)}}/>

    </div>
     <div className=' m-1'>
         <button className= {`bg-[#0057FB] px-4 py-4 cursor-pointer rounded m-1 ${displaythree}`} onClick={()=>{AddTask()}} >Add</button>
      <button className={`border-1 border-[#0057FB] px-4 py-4 rounded cursor-pointer m-1 ${displaytwo}`} onClick={()=>{handleUpdate()}} >Update</button>
     </div>
   </div>

<div className='w-full  flex flex-col items-center gap-3'>


{loading ? <><Loader/></> : <>


{userdata.map((items ,index)=>(
   <Card 
      key={items.id}
      item={items}
      index={index}
      onDelete={handleDelete}
      onEdit={handleEdit}
   />
))}

</>
}

</div>

    
</div>
)}

export default Dashboard