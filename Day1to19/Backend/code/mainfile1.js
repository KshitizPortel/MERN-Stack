const express=require("express")
const app=express()
const mongoose=require("mongoose")
const Book=require('./databasemodel')
const upload=require('./multer')
app.use(express.json())
const fs=require("fs")
function connectdb()
{
    const url="mongodb+srv://kshitizportel34_db_user:ki0XNWjs48BdTZQc@cluster0.8xnb3pz.mongodb.net/?appName=Cluster0"
    mongoose.connect(url)
    console.log("Database Connected Sucessfully")
}
connectdb()

// Post request
app.post("/library",upload.single("image"),async(req,res)=>
{
    const {bookname,author,price,publication,isbn}=req.body
    const image=req.file?req.file.filename:null
    await Book.create({
        bookname,
        author,
        price,
        publication,
        isbn,
        image
    })
    res.status(200).json({"message":"Book added sucessfully"})
})

// Get request:
app.get("/library",async(req,res)=>
{
    const book=await Book.find()
    if(book.length===0)
    {
        return res.status(404).json({
            "message":"Book not found"
        })
    }
    res.status(200).json(
        {
            "message":"Book Fetched Sucessfully",
            data:book
        }
    )
})
// requesting single book
app.get("/library/:id",async(req,res)=>
{
    const id=req.params.id
    const book=await Book.findById(id)
    if(!book)
    {
        return res.status(404).json({
            "message":"Book not found"
        })
    }
    res.status(200).json(
        {
            "message":"single book fetched sucessfully",
            data:book
        }
    )
})

// Patch request:
app.patch("/library/:id",upload.single("image"),async(req,res)=>
{
    try{
    const id=req.params.id
    const book=await Book.findById(id)
    if(!book)
    {
        return res.status(404).json({
            "message":"Book not found"
        })
    }
    if(req.file)
    {
        if(book.image)
        {
            const oldurl=book.image
            fs.unlink(`./storage/${oldurl}`,(err)=>
            {
                if(err)
                {
                    console.log("Error while deleting the book",err)
                }
                else{
                    console.log("Book deleted sucessfully")
                }
            })
        }
        const newdata={...req.body}
        if(req.file)
        {
             newdata.image=req.file.filename
        }
        await Book.findByIdAndUpdate(id,newdata)
        res.status(200).json(
            {
                "message":"Book updated sucessfully"
            }
        )
    }
    }
    catch(err)
    {
        console.log(err)
        res.status(404).send("Error while updating the book");
    }
})

// deleting the book
app.delete("/library/:id",async(req,res)=>
{
    try
    {
    const id=req.params.id
    const book=await Book.findById(id)
    if(!book)
    {
        res.status(404).json(
            {
                "message":"Book not found"
            }
        )
    }
    const oldurl=book.image
    fs.unlink(`./storage/${oldurl}`,(err)=>
    {
        if(err)
        {
            console.log("Error while deleting the book",err)
        }
        else{
            console.log("Book deleted sucessfully")
        }
    })
    await Book.findByIdAndUpdate(id)
    res.status(200).json({
        "message":"Book deleted sucessfully"
    })
    }
    catch(err)
    {
        console.log(err)
        res.status(500).json({
            "message":"Error while deleting the book"
        })
    }
})
app.listen(3000,()=>
{
    console.log("hello from port 3000")
})

// ./ -> means the current folder.