const mongoose=require("mongoose")
const schema=mongoose.Schema
const bookschema=new schema({
    bookname:{
        type:String,
        required:true,
        unique:true
    },
    author:{
        type:String
    },
    price:{
        type:Number
    },
    publication:
    {
        type:String
    },
    isbn:{
        type:Number
    },
    image:
    {
        type:String
    }
}
)
// creating the model:
// Book: model name, mongoose will use it to figure out the collection name
    // and by default it will pluralizes, and collection = books
// bookschema: it is the format to store the data,
// Books:name you use to interect with the collection.
const Book=mongoose.model("Book",bookschema)
module.exports=Book