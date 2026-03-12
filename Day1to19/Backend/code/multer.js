const multer=require("multer")
const path=require("path")
storage=multer.diskStorage(
    {
        destination:(req,file,cb)=>
        {
            // cb(null,path.join(__dirname,"storage"))
            cb(null,path.join(__dirname,"../storage/"))
        },
        filename:(req,file,cb)=>
        {
            cb(null,"img"+file.originalname)
        }
    }
)
upload=multer(
    {
        storage:storage,
        limits:{fileSize:200*1024},
        fileFilter:(req,file,cb)=>
        {
            const allowedtypes=['image/jpg','image/png','image/jpeg']
            if(!allowedtypes.includes(file.mimetype))
            {
                return cb(new Error("This file is not suported"))
            }
            cb(null,true)
        }
    }
)
console.log(path.join(__dirname,"storage"))
module.exports=upload