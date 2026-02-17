import React, { useState } from 'react'
import Button from '../Mini_comonents/Button'
import { supabase } from '../SupabaseClient'
import { useNavigate } from 'react-router-dom'
import Loader from './Loader'
import images from '../assets/Images/notebook.png'
const Signup = () => {
    const [email , setemail] = useState("")
    const [password , setpassword] = useState("")
    const [name , setname] = useState("")
    const [fathername , setfathername] = useState("")
    const [error ,seterror] = useState("")
    const [loading , setloading] = useState(false)
    let navigate = useNavigate()
    // const [image , setimage] = useState("")
async function handleSignup(e){
    e.preventDefault()
    setloading(true)

 let {data , error} = await supabase.auth.signUp({
    email : email,
    password : password,
    options:{
        data :{
            name : name,
            fathername : fathername
        }
    }

 })

   if(error){
            seterror(error.message)
            setloading(false)
            return
        }
     let { error: tableError } = await supabase
            .from("UserData")
            .insert({
                user_id: data.user.id,   
                name: name,
                fathername: fathername,
                emails: email
            })

        if(tableError){
            console.log(tableError.message)
            setloading(false)
            return
        }
        else{
            console.log(error)
        }
           alert("Signup successful")
        navigate("/signin")
        setloading(false)

}
  return (
    <div>
        {loading ? (<Loader/>) :  
        <>
<div className='w-[100%] flex'>
      <div className='w-[100%] h-[100vh] bg-[#0366F2]  flex-col flex justify-center items-center sm:w-[100%] lg:w-[50%]'>
<div className='w-[100%] h-[450px] '>
  <img src={images} alt="" className='w-[100%] h-[100%] object-cover'/>
</div>
       </div>
  <div className='w-[100%]  flex-col flex justify-center items-center sm:w-[100%] bg-white lg:w-[50%]'>
    <div className='w-[75%]  h-[600px] bg-white rounded  p-6 shadow-[0px_2px_8px_0px_rgba(99,99,99,0.2)]'  >
            <h1 className='text-4xl p-3 font-bold'>Signup page </h1>
            <Button/>
      <form action="" onSubmit={handleSignup}>
         <input type="email" required placeholder='Enter your email' className=' px-4 py-4 border border-2 w-[100%] rounded m-2' onChange={(e)=>{setemail(e.target.value)}}/> <br />
        <input type="password" required placeholder='Enter your password' className=' px-4 py-4 border border-2  w-[100%] rounded m-2' onChange={(e)=>{setpassword(e.target.value)}}/> <br />
        <input type="text" required placeholder='Enter your name' className=' px-4 py-4 border border-2 w-[100%] rounded m-2' onChange={(e)=>{setname(e.target.value)}}/> <br />
        <input type="text" required placeholder='Enter your fathername' className=' px-4 py-4 border border-2 w-[100%] rounded m-2' onChange={(e)=>{setfathername(e.target.value)}}/> <br />
<button className='bg-blue-500 m-3 hover:bg-blue-700 cursor-pointer text-white font-bold py-3 px-4 rounded w-[100%]' type='submit'> Signup</button> <br />
       <p className='text-center font-bold'>
  already have an account{" "}
  <button type='button' className='text-[#0366F2] cursor-pointer' onClick={() => navigate("/signin")}>
    signin
  </button>
</p>

    {error && <div className='text-black'>{error}</div>}
      </form> 
    </div> 
    </div>
   
</div>
        </>
        
        } 
      
            
        
  
    </div>
  )
}   

export default Signup
