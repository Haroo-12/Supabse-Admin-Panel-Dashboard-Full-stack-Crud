import React, { createContext, useEffect, useState } from 'react'
import { supabase } from '../SupabaseClient'
export let MainContextValue = createContext()
const MainContext = (props) => {
    const [data ,setdata] = useState(null)
    const [error , seterror] = useState(null)
    const[loading , setloading] = useState(true)
    const [viewtask , setviewtask] = useState([])
        const [userdata , setuserdata] = useState([])
    
 useEffect(() => {
  const getUser = async () => {
    const { data, error } = await supabase.auth.getSession()

    if (error) {
      seterror(error)
    } else {
      setdata(data.session)
    }

    setloading(false) 
  }

  getUser()

  const { data: listener } = supabase.auth.onAuthStateChange(
    (_event, session) => {
      setdata(session)
    }
  )

  return () => listener.subscription.unsubscribe()
}, [])

  return (
    <div>
        <MainContextValue.Provider value={{data , setdata ,viewtask , setviewtask ,loading ,setloading , userdata , setuserdata}}>
       {props.children}
        </MainContextValue.Provider>
    </div>
  )
}

export default MainContext
