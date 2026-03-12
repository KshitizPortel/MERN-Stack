import axios from 'axios'
import React from 'react'
import { useState,useEffect } from 'react'
import { useParams } from 'react-router-dom'
const editbook = () => {
    const {id}=useparams()
    const [alldata, setalldata] = useState(
        {
            bookname:'',
            bookprice:null,
            author:'',
            publication:''
        }
    )
    const [image, setimage] = useState(null)
    const handlechange=(e)=>
    {
        const {name,value}=e.target
        setalldata({
            ...alldata,
            [name]:value
        })
    }
    const handlesubmit=(e)=>
    {
        e.preventDefault()
        const formdata=new FormData()
        const data=Object.entries(alldata)
        data.forEach((key,value)=>
        {
            formdata.append(key,value)
        })
        formdata.append(image)
        const response=axios.patch("http://localhost:3000/librarybook")
    }
    const fetchbook=()=>
    {
        const response=axios.get("http//localhost:3000/librarybook")
        if(response.status==200)
        {
            setalldata(response.data.data)
        }
    }
    useEffect(()=>
    {
        fetchbook()
    },[])
  return (
    <div>
    <div className="h-auto w-100 bg-gray-100 rounded p-6 m-3">
        <form onSubmit={addbook}>
            <h1 className="text-3xl text-blue-800 font-semibold p-1.5 text-center">Edit Book:</h1>
            <div className="flex flex-col gap-5">
                <div>
            <h4 className="text-blue-500 text-2xl font-semibold">Bookname:</h4>
                <input
                value={alldata.bookname}
                className="border rounded-2xl w-full border-gray-400 outline-0 p-2"
                id="bookname"  name="bookname"
                onChange={()=>
                {
                    handlechange()
                }
                }
                type="text" placeholder="Enter bookname"></input>
                </div>
                <div>
                    <h4 className="text-blue-500 text-2xl font-semibold">Book price:</h4>
                    <input
                    className="border rounded-2xl w-full border-gray-400 outline-0 p-2" 
                    id="bookprice" name="bookprice"
                    onChange={()=>
                    {
                        handlechange
                    }
                    }
                    type="number" placeholder="Enter book price"></input>
                </div>
                <div>
                    <h4 className="text-blue-500 text-2xl font-semibold">Author Name:</h4>
                    <input
                    className="border w-full rounded-2xl  border-gray-400 outline-0 p-2" 
                    id="author" name="author"
                    onChange={()=>
                    {
                        handlechange
                    }
                    }
                    type="text" placeholder="Enter Author name"></input>
                </div>
                <div>
                    <h4 className="text-blue-500 text-2xl font-semibold">Publication:</h4>
                    <input
                    className="border w-full rounded-2xl  border-gray-400 outline-0 p-2" 
                    id="publication" name="publication"
                    onChange={()=>
                    {
                        handlechange
                    }
                    }
                    type="text" placeholder="Enter Publication"></input>
                </div>
                <div>
                    <h4 className="text-blue-500 text-2xl font-semibold">Image:</h4>
                    <input
                    id="image" name="image"
                    onChange={(e)=>
                    {
                        setimage(e.target.files[0])
                         console.log(e.target.files[0])
                    }
                }
                    type="file"></input>
                </div>
                <button 
                className="w-full  bg-blue-500 text-white text-2xl font-semibold p-2 rounded cursor-pointer active:scale-95"
                type="submit">Sign up</button>
            </div>
        </form>
      </div>
    </div>
  )
}

export default editbook
