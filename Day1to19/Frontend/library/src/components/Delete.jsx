import axios from 'axios'
import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const Delete = async() => {
    const {id}=useParams()
    console.log(id)
    const navigate=useNavigate()
    const response=await axios.delete(`http://localhost:3000/${id}`)
    if(response.status===200)
    {
        navigate('/')
    }
  return (
    <div>
      ...Deleting book.
    </div>
  )
}

export default Delete
