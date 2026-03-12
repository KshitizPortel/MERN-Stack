import React from 'react'
import Home from './components/Home'
import Bookform from './components/Form'
import Update from './components/Update'
import { Route, Routes } from 'react-router-dom'
import Updatebook from './components/Updatebook'
import Delete from './components/Delete'


const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/bookform" element={<Bookform/>}></Route>
        <Route path="/bookdetails/:id" element={<Update/>}></Route>
        <Route path="/updatebook/:id" element={<Updatebook/>}></Route>
        {/* <Route path="/deletebook/:id" element={<Delete/>}></Route> */}
      </Routes>
    </div>
  )
}

export default App
