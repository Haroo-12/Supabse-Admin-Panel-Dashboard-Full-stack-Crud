import React from 'react'
import { supabase } from './SupabaseClient'
import Dashboard from './Components/Dashboard'
import { Routes , Route } from 'react-router-dom'
import Signin from './Components/Signin'
import Signup from './Components/Signup'
import AdminDashboard from './Components/AdminPanel/AdminDashboard'
import ProtectedRoute from './ProtectedRoute'
import ViewTask from './Components/AdminPanel/ViewTask'
console.log(supabase)
const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Dashboard />} />
        <Route path='/signin' element={<Signin />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/admin/viewtask' element={<ViewTask/>} />
        <Route path='/admin/viewtask/:email' element={<ProtectedRoute><ViewTask/></ProtectedRoute>} />
        <Route path='/admin' element={ <ProtectedRoute><AdminDashboard /></ProtectedRoute> } />
      </Routes>
    </div>
  )
}

export default App
