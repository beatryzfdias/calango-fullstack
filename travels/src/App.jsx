import React, { useState } from 'react';
import { Register } from './components/Register';
import { Login } from './components/Login';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ListaOnibus } from './components/ListaOnibus';
import { UserBookings } from './components/UserBookings';
import Assentos from './components/Assentos';
import { Wrapper } from './components/Wrapper';

const App = () => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [userId, setUserId] = useState(localStorage.getItem('userId'));

  
  const handleLogin = (token, userId) => {
    localStorage.setItem('token', token);   
    localStorage.setItem('userId', userId); 
    setToken(token);  
    setUserId(userId); 
  };

  const handleLogout = ()=>{
    localStorage.removeItem('token')
    localStorage.removeItem('userId')
  }

  return (
    <div>
      <Wrapper handleLogout = {handleLogout} token={token}>
      <Routes>
        <Route
          path="/onibus"
          element={token ? <ListaOnibus /> : <Navigate to="/login" />}
        />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/onibus/:onibusId" element={<Assentos token = {token}/>} />
        <Route path="/my-bookings" element={<UserBookings token = {token} userId = {userId}/>} />
      </Routes>
      </Wrapper>
    </div>
  );
};

export default App;