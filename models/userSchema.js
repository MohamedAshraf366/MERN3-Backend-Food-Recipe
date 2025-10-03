let mongoose = require('mongoose')
let validator = require('validator')
const userSchema = new mongoose.Schema({
    // userName:{
    //     type:String,
    //     required:true
    // },
    email:{
        type:String,
        required:true,
        unique:true,
        trim:true,
        validate(val){
            if(!validator.isEmail(val)){
                throw new Error("Email is not valid") // the email must contain @.com
            }
        }
    },
    password:{
        type:String,
        required:true,
         validate(value){
                var password = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])");
                if(!password.test(value)){
                    throw new Error('The password must contain at least one uppercase letter, one lowercase letter, one number, and one special character, and be at least 8 characters long.');
                }
            }
    },
    // for add / delete favorte items
    favourates:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Recipe',
    }]
    
})
module.exports = mongoose.model('User', userSchema)