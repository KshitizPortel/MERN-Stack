import React from 'react'
import { Link } from 'react-router-dom'

const Singlebook = ({book}) => {
  return (
    <div>
            <div className="w-80 h-112.5 bg-gray-100 rounded p-4 shrink-0">
                <div className="w-full h-70 mb-2  ">
                    <img src={`http://localhost:3000/storage/${book.image}`} className="w-full h-full object-contain"></img>
                </div>
                <h4 className="font-bold text-3xl">{book.bookname}</h4>
                <p className="font-semibold text-2xl mb-1">{book.author}</p>
                <button
                className="bg-gray-800 p-2 text-white rounded font-semibold text-2xl cursor-pointer active:scale(95)" 
                type="button"><Link to={`/bookdetails/${book._id}`}>See More</Link></button>
            </div>
    </div>
  )
}

export default Singlebook
