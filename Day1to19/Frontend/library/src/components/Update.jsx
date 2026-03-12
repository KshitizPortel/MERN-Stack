import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
const Update = () => {
    const navigate=useNavigate()
    const {id}=useParams()
    console.log(id)
    const [data, setData] = useState({})
    console.log(data.image)
    const fetchdata=async()=>
    {
        const response=await axios.get(`http://localhost:3000/library/${id}`)
        setData(response.data.data)
        console.log(response)
    }
    useEffect(()=>
    {
        fetchdata()
    },[])
  return (
    <div>
        <div className="w-screen h-screen bg-gray-100">
            <div className="flex items-center justify-center flex-col h-auto p-8">
                <div className="bg-white rounded w-120 h-auto flex flex-col items-center justify-center p-5">
                <h1 className="font-bold text-2xl text-blue-800">Book Details:</h1>
                <div className="w-90  h-80  flex items-center justify-center rounded">
                    <img
                    className="object-contain w-full h-full rounded" 
                    src={`http://localhost:3000/storage/${data.image}`}></img>
                </div>
                <div className="text w-90 h-auto">
                    <h4>Book name: {data.bookname}</h4>
                    <h4>Author name: {data.authorname}</h4>
                    <h4>Price: {data.price}</h4>
                    <h4>Publication: {data.publication}</h4>
                    <h4>ISBN: {data.isbn}</h4>
                </div>
                <div className="button w-90 h-auto">
                    <button
                    className="bg-blue-800 p-2 mr-4 border-none outline-none text-2xl font-semibold text-white rounded cursor-pointer active:scale-95" 
                    type="button"><Link to={`/updatebook/${data._id}`}>Update Book</Link></button>
                    <button
                    className="bg-black p-2 border-none outline-none text-2xl font-semibold text-white rounded cursor-pointer active:scale-95" 
                    type="button"><Link to={`/deletebook/${data._id}`}>Delete book</Link></button>
                </div>
                </div>
            </div>  
        </div>
    </div>
  )
}

export default Update
