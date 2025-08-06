import React from 'react';
import { Route, Routes } from 'react-router-dom';
import TpoHome from './TpoHome';

const TpoRoutes = () => {
  return (
    <Routes>
        <Route path={"/tpo"} element={<TpoHome/>}/>
    </Routes>
  )
}

export default TpoRoutes;
