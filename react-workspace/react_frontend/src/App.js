// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HeaderComponet from './components/HeaderComponent';
import FooterComponent from './components/FooterComponet';
import EmployeeList from './components/EmployeeList';
import CreateEmployeeComponent from './components/CreateEmployeeComponent';
import UpdateEmployeeComponent from './components/UpdateEmployeeComponent';
import './App.css';

function App() { 
  return ( 
    <Router>
      <HeaderComponet />

      <div className="container"> 
        <Routes>
          <Route path="/" element={<EmployeeList />} /> 
          <Route path="/employees" element={<EmployeeList />} />
          <Route path="/add-employee" element={<CreateEmployeeComponent />} />
          <Route path="/update-employee/:id" element={<UpdateEmployeeComponent />} />
        </Routes>  
      </div> 

      <FooterComponent />
    </Router>
  );
} 

export default App;
