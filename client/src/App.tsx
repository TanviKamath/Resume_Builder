import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Layout from './pages/Layout'
import Dashboard from './pages/Dashboard'
import Resume_Builder from './pages/Resume_Builder'
import Preview from './pages/Preview'
import Login from './pages/login'

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='app' element={<Layout />}>
          <Route index element={<Dashboard />}></Route>
          <Route path='builder/:resumeId' element={<Resume_Builder />}></Route>
        </Route>
        <Route path='view/:resumeId' element={<Preview />}></Route>
        <Route path='login' element={<Login />}></Route>
      </Routes>
    </>
  )
}

export default App
