import axios from 'axios'
import React, { useState } from 'react'

const AddBooks = () => {
    const [bookname, setbookname] = useState('')
    const [bookprice, setbookprice] = useState(0)
    const [author, setauthor] = useState('')
    const [publication, setpublication] = useState('')
    const [image, setimage] = useState(null) 
    console.log(bookname)
    const addbook=async(evt)=>
    {
        // const formdata=new FormData()
        // formdata.append('bookname',bookname)
        evt.preventDefault()
        const response=await axios.post("http://localhost:3000/librarybook",{
            bookname:bookname,
            bookprice:bookprice,
            author:author,
            publication:publication,
            image:image
        },
    {
        headers:{
            'Content-Type':'multipart/form-data'
        }
    })
    }

    // creating the single use state:
    const [all, setall] = useState({
        bookname:'',
        bookprice:'',
        author:'',
        publication:''
    })
    // creating the another usestate for the image:
    const [Image, setImage] = useState(null)

    // defining the function:
    const handlechange=(e)=>
    {
        const {name,value}=e.target
        setall(
            {
                ...all,
                [name]:value
            }
        )
    }
    const handlesubmit=(e)=>
    {
        e.preventDefault()
        const formdata=new FormData()
        Object.entries(all).forEach((key,value)=>
        {
            formdata.append(key,value)
        })
        formdata.append('image',image)
        const response=axios.post("http://localhost:3000/librarybook",formdata)
        if(response.status==200)
        {
            navigate('/')
        }
        else{
            alert("Something went wrong")
        }
    }
  return (
    <>
    <div className="h-auto w-100 bg-gray-100 rounded p-6 m-3">
        <form onSubmit={addbook}>
            <h1 className="text-3xl text-blue-800 font-semibold p-1.5 text-center">Add Book:</h1>
            <div className="flex flex-col gap-5">
                <div>
            <h4 className="text-blue-500 text-2xl font-semibold">Bookname:</h4>
                <input
                className="border rounded-2xl w-full border-gray-400 outline-0 p-2"
                id="bookname"  name="bookname"
                onChange={(e)=>
                {
                    setbookname(e.target.value)
                }
                }
                type="text" placeholder="Enter bookname"></input>
                </div>
                <div>
                    <h4 className="text-blue-500 text-2xl font-semibold">Book price:</h4>
                    <input
                    className="border rounded-2xl w-full border-gray-400 outline-0 p-2" 
                    id="bookprice" name="bookprice"
                    onChange={(e)=>
                    {
                        setbookprice(Number(e.target.value))
                    }
                }
                    type="number" placeholder="Enter book price"></input>
                </div>
                <div>
                    <h4 className="text-blue-500 text-2xl font-semibold">Author Name:</h4>
                    <input
                    className="border w-full rounded-2xl  border-gray-400 outline-0 p-2" 
                    id="author" name="author"
                    onChange={(e)=>
                    {
                        setauthor(e.target.value)
                    }
                }
                    type="text" placeholder="Enter Author name"></input>
                </div>
                <div>
                    <h4 className="text-blue-500 text-2xl font-semibold">Publication:</h4>
                    <input
                    className="border w-full rounded-2xl  border-gray-400 outline-0 p-2" 
                    id="publication" name="publication"
                    onChange={(e)=>
                    {
                        setpublication(e.target.value)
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
    </>
  )
  
}

export default AddBooks
