import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
const Updatebook = () => {
    const navigate=useNavigate()
    const {id}=useParams()
    // creating the usestate:
    const [alldata, setAlldata] = useState({
        bookname:'',
        author:'',
        price:'',
        publication:'',
        isbn:''
    })
    const [image, setImage] = useState(null)
    
    const handlechange=(e)=>
    {
        const {name,value}=e.target
        setAlldata({
            ...alldata,
            [name]:value
        })
    }
    const handlesubmit=async (e)=>
    {
        e.preventDefault()
        const formdata=new FormData()
        Object.entries(alldata).forEach(([key,value])=>
        {
            if(key==='price'||key==='isbn')
            {
                formdata.append(key,Number(value))
            }
            else{
            formdata.append(key,value)
            }
        })
        formdata.append('image',image)
        const response=await axios.patch(`http://localhost:3000/library/${id}`,formdata)
        if(response.status===200)
        {
            navigate("/")
        }
        else{
            alert("Something went wrong")
        }
        console.log(alldata)
    }
     const fetchbook=async()=>
     {
        const response=await axios.get(`http://localhost:3000/library/${id}`)
        if(response.status===200)
        {
            setAlldata(response.data.data)
        }
     }
     useEffect(()=>
     {
        fetchbook()  
     },[])
  return (
<div>
      <div className="w-screen h-screen items-center justify-center flex flex-col bg-gray-100">
        <h1 className="font-semibold text-3xl text-blue-800 m-2">Add Book</h1>
        <form
        onSubmit={handlesubmit}
         className="flex flex-col bg-white rounded w-100 h-autho p-8 gap-2">
            <div>
                <h4 className="text-2xl">Book Name:</h4>
                <input
                name="bookname"
                value={alldata.bookname}
                onChange={(e)=>
                {
                    handlechange(e)
                }
                }
                className="border border-gray-400 outline-none p-1 w-full rounded" 
                type="text"></input>
            </div>
            <div>
                <h4 className="text-2xl">Author:</h4>
                <input
                name="author"
                value={alldata.author}
                onChange={(e)=>
                {
                    handlechange(e)
                }
                }
                className="border border-gray-400 outline-none p-1 w-full rounded" 
                type="text"></input>
            </div>
            <div>
                <h4 className="text-2xl">Price:</h4>
                <input
                name="price"
                value={alldata.price}
                onChange={(e)=>
                {
                    handlechange(e)
                }
                }
                className="border border-gray-400 outline-none p-1 w-full rounded" 
                type="number"></input>
            </div>
            {/* <div>
                <h4 className="text-2xl">Name:</h4>
                <input
                className="border border-gray-400 outline-none p-1 w-full rounded" 
                type="text"></input>
            </div> */}
            <div>
                <h4 className="text-2xl">Publication:</h4>
                <input
                name="publication"
                value={alldata.publication}
                onChange={(e)=>
                {
                    handlechange(e)
                }
                }
                className="border border-gray-400 outline-none p-1 w-full rounded" 
                type="text"></input>
            </div>
            <div>
                <h4 className="text-2xl">ISBN:</h4>
                <input
                name="isbn"
                value={alldata.isbn}
                onChange={(e)=>
                {
                    handlechange(e)
                }
                }
                className="border border-gray-400 outline-none p-1 w-full rounded" 
                type="number"></input>
            </div>
            <div>
                <h4 className="text-2xl">Image:</h4>
                <input
                name="image"
                onChange={(e)=>
                {
                    setImage(e.target.files[0])
                    console.log(e.target.files[0])
                    e.target.value=null
                }
                }
                type="file"></input>
            </div>
            <button
            className="bg-blue-800 mt-2 p-1 text-white font-semibold text-2xl rounded cursor-pointer active:scale-95"
             type="submit">Submit</button>
        </form>
      </div>
    </div>
  )
}

export default Updatebook
