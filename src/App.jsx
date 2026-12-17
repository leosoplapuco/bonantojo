import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Admin from './admin/Admin'
import Catalogo from './public/Catalogo'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin" element={<Admin />} />
        <Route path="/" element={<Catalogo />} />
      </Routes>
    </BrowserRouter>
  )
}