const express=require("express")
const app=express()
const mongoose=require("mongoose")
const Book = require("./databasemodel")
const upload=require("./multer")
const multer=require("multer")
const fs=require("fs")
const path = require("path")
const cors=require("cors")
function connectdb()
{
    const url="mongodb+srv://kshitizportel34_db_user:ki0XNWjs48BdTZQc@cluster0.8xnb3pz.mongodb.net/?appName=Cluster0"
    mongoose.connect(url)
    console.log("Database Connected Sucessfully")
}
connectdb()
app.use(express.json())

// makes the storage folder public, so that it can be acessed.
app.use("/storage",express.static(path.join(__dirname,'../storage')))
app.use(cors({
    origin:"http://localhost:5173"
    // methods:['GET','POST','PATCH','DELETE']
}))
// Post request:
app.post("/library",upload.single("image"),async (req,res)=>
{
    const {bookname,author,price,publication,isbn}=req.body
    const image=req.file?req.file.filename:null
    await Book.create(
        {
            bookname:bookname,
            author:author,
            price:price,
            publication:publication,
            isbn:isbn,
            image:image
        })
    res.status(200).json({
        "message":"Book added sucessfully"
    }
    )
})
// Get request
app.get("/library",async(req,res)=>
{
    const book=await Book.find()
    if(book.length===0)
    {
        return res.status(404).json(
            {
                'message':'Book not found'
            }
        )
    }
    else{
            res.status(200).json(
        {
            'message':'Book fetched sucessfully',
            data:book
        }
    )
    }
})
// requesting the single book:
app.get("/library/:id",async(req,res)=>
{
    const id=req.params.id
    const book=await Book.findById(id)
    if(!book)
    {
        return res.status(404).json({
            'message':'Book not found'
        })
    }
    res.status(200).json({
        'message':'Single book',
        data:book
    })
})



// Patch request:
app.patch("/library/:id",upload.single("image"),async(req,res)=>
{
    try
    {
        const id=req.params.id
    // updating locally:
    const data=await Book.findById(id)
    if(!data)
    {
        return res.status(404).send("Book not found")
    }
    if(req.file)
    {
        if(data.image)
        {
            const oldurl=data.image
            console.log(oldurl)
            // const oldlength="http://localhost:3000".length
            // const newurl=oldurl.slice(oldlength)
            fs.unlink(
                path.join(__dirname,`../storage/${oldurl}`),(err)=>
            {
                if(err)
                {
                    console.log("Error while deleting the image",err)
                }
                else{
                    console.log("Book deleted sucessfully")
                }
            })
        }
        // updating the database
        const newdata={...req.body}
        // console.log(newdata)
        if(req.file){
            newdata.image=req.file.filename
        }
        await Book.findByIdAndUpdate(id,newdata)
        res.status(200).send("Book Updated Sucessfully")
    }
    }
    catch(err)
    {
        console.log(err)
        res.status(500).send("Error while updating the book")
    }
})

// // Deleting the book
app.delete("/library/:id",async(req,res)=>
{
    try
    {
        const id=req.params.id
        const book=await Book.findById(id)
        if(!book)
        {
            res.status(404).send("Book not found")
        }
        const oldurl=book.image
        // const oldlength="http://localhost:3000".length
        // const newurl=oldurl.slice(oldlength)
        fs.unlink(
            path.join(__dirname,`../storage/${oldurl}`),(err)=>
        {
            if(err)
            {
                console.log("Error while deleting book",err)
            }
            else{
                console.log("Book deleted sucessfully")
            }
        })
        await Book.findByIdAndDelete(id)
        res.status(200).send("book deleted sucessfully")
    }
    catch(err)
    {
        console.log(err)
        res.status(500).send("Error while deleting the book")
    }
})

// app.delete("/library/:id",async(req,res)=>
// {
//     const id=req.params.id
//     await Book.findByIdAndDelete(id)
//     res.status(200).send("book deleted sucessfully")
// })
// starts the development server at port 3000, and it responds the incoming requests.
app.listen(3000,()=>
{
    console.log("Hello form port 3000")
})