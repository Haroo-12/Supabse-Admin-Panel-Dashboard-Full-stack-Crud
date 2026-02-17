import React, { useContext, useState } from 'react'
import Button from '../Mini_comonents/Button'
import { supabase } from '../SupabaseClient'
import { useNavigate } from 'react-router-dom'
import { MainContextValue } from '../MainContext/MainContext'
import Loader from './Loader'
import images from'../assets/Images/notebook.png'
const Signin = () => {
    const {data ,setdata} = useContext(MainContextValue)
    let [loading , setloading] = useState(false)
    const navigate = useNavigate()
    const [email , setemail] = useState("")
    const [password , setpassword] = useState("")
        const [error ,seterror] = useState("")
  
 async function handleSignin(e) {
  e.preventDefault()
  setloading(true)
  seterror("")

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  })

  // ❌ LOGIN ERROR
  if (error) {
    seterror(error.message)
    setloading(false)
    return
  }

  // ✅ ADMIN CHECK FIRST
  if (email === "admin123@gmail.com") {
    setdata(data.session)
    setloading(false)
    navigate("/admin")
    return
  }

  // ✅ CHECK USER IN TABLE
  const { data: userRow, error: userError } = await supabase
    .from("UserData")
    .select("*")
    .eq("emails", email)
    .single()

  // ❌ If no row OR deleted
  if (userError || !userRow || userRow.is_deleted) {
    alert("Account deleted by admin")
    await supabase.auth.signOut()
    setloading(false)
    return
  }

  
  setdata(data.session)
  setloading(false)
  navigate("/")
}
async function handleSignin(e) {
  e.preventDefault()
  setloading(true)
  seterror("")

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  })

  // ❌ LOGIN ERROR
  if (error) {
    seterror(error.message)
    setloading(false)
    return
  }

  // ✅ ADMIN CHECK FIRST
  if (email === "admin123@gmail.com") {
    setdata(data.session)
    setloading(false)
    navigate("/admin")
    return
  }

  // ✅ CHECK USER IN TABLE
  const { data: userRow, error: userError } = await supabase
    .from("UserData")
    .select("*")
    .eq("emails", email)
    .single()

  // ❌ If no row OR deleted
  if (userError || !userRow || userRow.is_deleted) {
    alert("Account deleted by admin")
    await supabase.auth.signOut()
    setloading(false)
    return
  }

  // ✅ NORMAL USER
  setdata(data.session)
  setloading(false)
  navigate("/")
}



  return (
    <>
    <div className='flex justify-space  flex-col w-[100%] h-[100vh]  sm-flex-col lg:flex-row '>
      {loading ? <>
      <Loader/>
      </> : (
        <>
        <div className='w-[100%]  flex-col flex justify-center items-center sm:w-[100%] bg-white lg:w-[50%] '>
 <div className='w-[75%]  h-[500px] bg-white rounded  p-6 shadow-[0px_2px_8px_0px_rgba(99,99,99,0.2)]'  >
 <h1 className='font-bold px-4 py-4 text-5xl'>Signin</h1>
        <Button/>

    <form action="" onSubmit={handleSignin}>
        
        <input type="email" placeholder='Enter your email' className='m-1 px-4 py-3 border border-2 rounded w-[96%] m-3' onChange={(e)=>setemail(e.target.value)}/> <br/>
        <input type="password" placeholder='Enter your password' className='m-1 px-4 py-3 border border-2 rounded w-[96%] m-3' onChange={(e)=>setpassword(e.target.value)}/> <br />
        <button type='submit' className='bg-blue-700 m-3 cursor-pointer hover:bg-blue-700 text-white font-bold py-3 px-4 rounded w-[96%]'>Signin</button>
       <p className='text-center font-bold'>
  Don,t have an account{" "}
  <button type='button' className='text-blue-500 cursor-pointer font-bold' onClick={() => navigate("/signup")}>
    signup
  </button>
</p>

          {error && <p className='text-center font-bold p-3' style={{color:"black"}}>{error}</p>}

        
   
      </form>
 </div>
  
       </div>
       <div className='w-[100%] h-[100vh] bg-[#0366F2]  flex-col flex justify-center items-center sm:w-[100%] lg:w-[50%]'>
<div className='w-[100%] h-[450px] bg-amber-700'>
  <img src={images} alt="" className='w-[100%] h-[100%] object-cover'/>
</div>
       </div>
        </>
      )}
     
    </div>
    </>

  )
}

export default Signin
