import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
const Singlebook = () => {
    const {id}=useParams()
    const [book, setBook] = useState({})
    const fetchdata=async()=>
    {
        const response=await axios.get(`http://localhost:3000/book/${id}`)
        if(response.status==200)
        {
            setBook(response.data.data)
        }
    }
    useEffect(()=>
    {
        fetchdata()
    },[id])
  return (
    <div>
      <h1>Book details:</h1>
      <h2>Book name:{book.bookname}</h2>
      <h2>Book price:{book.bookprice}</h2>
      <h2>Author:{book.author}</h2>
      <h2>Publication:{book.publication}</h2>
      <h1>This is the single book.</h1>
    </div>
  )
}
export default Singlebook
