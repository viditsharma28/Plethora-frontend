import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import StudentRoutes from './student/StudentRoutes';
import reportWebVitals from './reportWebVitals';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import TpoRoutes from './tpo/TpoRoutes';
import {ConfigProvider} from 'antd';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <ConfigProvider
          theme={{
          token: {
              colorPrimary: '#5d70fa',
          },
          }}
      > */}
      <Router>
        <Routes>
            <Route exact path={"/"} element={<App/>}/>
        </Routes>
        <StudentRoutes/>
        <TpoRoutes/>
      </Router>
    {/* </ConfigProvider> */}
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
