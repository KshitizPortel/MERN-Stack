import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Singlebook from './Singlebook'
import axios from 'axios'
const Home = () => {
    const [book, setBook] = useState({})
    const fetchbook=async()=>
    {
        const response=await axios.get("http://localhost:3000/library")
        if(response.status===200)
        {
            setBook(response.data.data)
        }
    }
    useEffect(()=>
    {
        fetchbook()
    },[])
  return (
    <>
    <div className="w-screen h-screen">
        <div className="w-screen h-12.5 text-2xl bg-gray-200 flex justify-between items-center p-8">
            <h1 className="font-semibold ">Book Logo</h1>
            <div className="flex w-120  justify-between font-semibold ">
                <h4>Home</h4>
                <h4>Books</h4>
                <h4>Author</h4>
                <h4>Publication</h4>
                <h4 className="text-blue-800"><Link to="/bookform">Add Book</Link></h4>
            </div>
        </div>
        <div className=" w-screen h-screen flex flex-wrap justify-between p-10 gap-10">

            {
                book.length>0 &&book.map((book)=>
                {
                    return(
                        <Singlebook book={book} key={book._id}/>
                    )
                })
            }
        </div>
    </div>
    </>
  )
}

export default Home
