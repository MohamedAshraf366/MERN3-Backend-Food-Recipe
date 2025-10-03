const express = require('express')
let router = express.Router()
let Recipe = require('../models/RecipeSchema')
let path = require('path')
let multer = require('multer')
const auth = require('../middleWare/Auth')
//for image upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    //create folder public>>images
    cb(null,  path.join(__dirname,'../public/images'))
  },
  filename: function (req, file, cb) {
    const fieldname = Date.now() + '-' +file.fieldname
    cb(null,fieldname )
  }
})

const upload = multer({ storage: storage })

router.post('/', auth, upload.single('coverImage'), async (req, res) => {
    try {
        let ingredients = []
        if (req.body.ingredients) {
            ingredients = JSON.parse(req.body.ingredients)  // هنا هنفكها من String لـ Array
        }

        let recipe = new Recipe({
            title: req.body.title,
            ingredients: ingredients,
            instructions: req.body.instructions,
            coverImage: req.file ? req.file.filename : undefined,
            createdBy: req.user.id
        })
        await recipe.save()
        res.status(201).json({message:"Recipe created", data:recipe})
    }
    catch(e){
        res.status(500).json({message:"Error", data:e.message})
    }
})

router.get('/', async(req, resp)=>{
    try{
        let recipe = await Recipe.find({}, {'__v':0})
        if(!recipe){
            return resp.status(400).json({staus:'fail', data:'Recipe not found'})
        }
        resp.status(200).json({status:"success", data:recipe})
    }
    catch(err){
        resp.status(500).json({status:"error", data:err.message})
    }
})

router.get('/:id', async(req, resp)=>{
    try{
        let _id = req.params.id
        let recipe = await Recipe.findById({_id}, {'__v':0})
        if(!recipe){
            return resp.status(400).json({staus:'fail', data:'Recipe not found'})
        }
    
    resp.status(200).json({status:"success", data:recipe})
    }
    catch(err){
        resp.status(500).json({status:"error", data:err.message})
    }
})

router.patch('/:id', upload.single('coverImage'), async(req, resp)=>{
    try{
        let _id = req.params.id
        let{title, ingredients, instructions} = req.body
        let recipe = await Recipe.findByIdAndUpdate({_id}, 
            {title, ingredients, instructions, 
                coverImage:req.file ? req.file.filename : undefined,
            },
            {new:true, runValidators:true }
        )
        if(!recipe){
            return resp.status(400).json({staus:'fail', data:'Recipe not found'})
        }

    resp.status(200).json({status:"success", data:recipe})
    }
    catch(err){
        resp.status(500).json({status:"error", data:err.message})
    }
})

router.delete('/:id', async(req, resp)=>{
    try{
        let _id = req.params.id
        let recipe = await Recipe.findByIdAndDelete({_id})
        if(!recipe){
            return resp.status(400).json({staus:'fail', data:'Recipe not found'})
        }

    resp.status(200).json({status:"success", data:"Recipe deleted Successfully"})
    }
    catch(err){
        resp.status(500).json({status:"error", data:err.message})
    }
})

module.exports = router