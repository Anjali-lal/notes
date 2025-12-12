import React from 'react'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import Login from './components/Login';
import Register from './components/Register';
import {Toaster} from 'react-hot-toast';
import Dashboard from './pages/Dashboard';
import AddNote from './components/AddNote';
import EditNotes from './components/EditNotes';
import PageNotFound from './components/PageNotFound';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <Toaster position='top-right'/>
      <Routes>
        <Route path="/register" element={<Register/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/" element={<LandingPage/>}/>
        <Route path="/dashboard" element={<ProtectedRoute> <Dashboard /></ProtectedRoute> }/>
        <Route path="/addNote" element={<ProtectedRoute><AddNote/></ProtectedRoute>}/>
        <Route path="/editNote/:id" element={<ProtectedRoute><EditNotes/></ProtectedRoute>} />  
        <Route path="*" element={<PageNotFound/>}/>   
        </Routes>
    </Router>
  )
}

export default App