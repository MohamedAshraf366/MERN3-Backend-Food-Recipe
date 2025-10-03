let express = require('express')
let router = express.Router()
let bcryptjs = require('bcryptjs')
let jwt = require('jsonwebtoken')
let User = require('../models/userSchema')


router.post('/register', async(req, resp) => {
    try{
        let {email, password} = req.body
    
    if(!email || !password){
        return resp.status(400).json({status:'fail', data:"All fields are required"})
    }
    let oldUser = await User.findOne({email})
    if(oldUser){
        return resp.status(404).json({status:'fail', data:"Email already exists"})
    }
    let hashedPassword = await bcryptjs.hash(password, 8)
    let user = new User({email, password:hashedPassword})
    
    let token = jwt.sign({id:user._id, email}, process.env.SECRET_KEY,{expiresIn:'4h'})
    await user.save()
    resp.status(200).json({status:'success', data:{user, token}})
    }
    catch(error){
        resp.status(500).json({status:'error', data:error.message})
    }
})

router.post('/signin', async(req, resp) => {
    try{
        let {email, password} = req.body
        if(!email || !password){
            return resp.status(400).json({status:'fail', data:"All fields are required"})
        }
        let user = await User.findOne({email})
        if(!user){
            return resp.status(402).json({status:'fail', data:"Email does not exist"})
        }
        let comparedPasword = await bcryptjs.compare(password, user.password)
        if(!comparedPasword){
            return resp.status(404).json({status:'fail', data:"Password is incorrect"})
        }
        let token = jwt.sign({id:user._id, email}, process.env.SECRET_KEY,{expiresIn:'4h'})
        resp.status(200).json({status:'success', data:{user, token}})
    }
    catch(error){
        resp.status(500).json({status:'error', data:error.message})
    }
})

router.get('/:id', async(req, resp) => {
    try{
        let _id = req.params.id
        let user = await User.findById({_id},{'__v':0})
        if(!user){
            return resp.status(404).json({status:'fail', data:"User not found"})
        }
        resp.status(200).json({status:'success', data:{user}})
    }
    catch(error){
        resp.status(500).json({status:'error', data:error.message})
    }
})

//To add loved items
router.post('/favourites/add', async(req, resp)=>{
    try{
        let{userId, recipeId} = req.body
        let user = await User.findById({_id})
        if(!user){
            return resp.status(404).json({status:'fail', data:"User not found"})
        }
        else if(!user.favourates.includes(recipeId)){
            user.favourates.push(recipeId)
            await user.save()
        }
        resp.status(200).json({status:'success', data:{user}})

    }
    catch(err){
        resp.status(500).json({status:'error', data:err.message})
    }
})

//To delete loved items
router.delete('/favourites/remove', async(req, resp)=>{
    try{
        let{userId, recipeId} = req.query
        
        let user = await User.findById(userId)
        if(!user){
            return resp.status(404).json({status:'fail', data:"User not found"})
        }
        user.favourates = user.favourates.filter(id => id.toString() !== recipeId)
        await user.save()
        resp.status(200).json({status:'success', data:{user}})
    }
    catch(err){
        resp.status(500).json({status:'error', data:err.message})
    }
})

router.get('/favourites/:userId', async(req, resp)=>{
    try{
        let user = await User.findById(req.params.userId).populate('favourates')
        if(!user){
            return resp.status(404).json({status:'fail', data:"User not found"})
        }
        resp.status(200).json({status:'success', data:user.favourates})
    }
    catch(err){
        resp.status(500).json({status:'error', data:err.message})
    }
})

module.exports = router