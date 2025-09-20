import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';  
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import ViewForm from './ViewForm';
import Student from './Student';



function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
       <BrowserRouter>
      <Routes>
        <Route path="/" element={<Student/>} />
        <Route path="/books" element={<ViewForm />} />
      </Routes>
    </BrowserRouter>
   

    </>
  )
}

export default App
