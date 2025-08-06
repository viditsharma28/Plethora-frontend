import React from 'react'
import { Route, Routes } from 'react-router-dom'
import StudentHome from './StudentHome'

const StudentRoutes = () => {
  return (
    <Routes>
        <Route path={"/student"} element={<StudentHome/>}/>
    </Routes>
  )
}

export default StudentRoutes;
