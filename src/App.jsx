import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Land from './pages/Land'


function App() {
  
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Land.jsx />} /> 
      </Routes>
    </BrowserRouter>
  )
}

export default App
