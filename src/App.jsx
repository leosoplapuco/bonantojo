import { BrowserRouter, Routes, Route } from 'react-router-dom'

import './App.css'

import Admin from './admin/Admin'
import Layout from './public/Components/Layout'
import Catalogo from './public/Catalogo'

export default function App(){
    return(
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<Catalogo />} />
                </Route>

                <Route path="/admin" element={<Admin />} />
            </Routes>
        </BrowserRouter>
    )
}