let Favorite = require('../models/FavoriteSchema')
let express = require('express')
let router = express.Router()

//1- to post or add to favorite Recipe
router.post('/', async(req, resp)=>{
    try{
        let {userId, recipeId} = req.body
        let favorites = new Favorite({userId, recipeId})
        await favorites.save()
        resp.status(200).json({status:'success', data:favorites})
    }
    catch(error){
        resp.status(500).json({status:'error', data:error.message})
    }
})

//2- delete recipe from favorites
router.delete('/:userId/:recipeId', async(req, resp)=>{
    try{
        let {userId, recipeId} = req.params
        let favorite = await Favorite.findOneAndDelete({userId, recipeId})
        if(!favorite){
            resp.status(400).json({status:'fail', data:'The recipe not favourate recipes'})
        }
        resp.status(200).json({status:'success', data:'The recipe deleted from favourate recipes'})
    }
    catch(error){
        resp.status(500).json({status:'error', data:error.message})
    }

})

//3- to get the recipe and check if it is in favorites
router.get('/:userId/:recipeId', async(req, resp)=>{
    try{
        let {userId, recipeId} = req.params
        let favorite = await Favorite.findOne({userId, recipeId})
        if(!favorite){
            resp.status(400).json({status:'fail', data:'The recipe not favourate recipes'})
        }
        resp.status(200).json({status:'success', data:'the recipe alraedy in the favorites'})
    }
    catch(error){
        resp.status(500).json({status:'error', data:error.message})
    }

})

//4- to get all favorite recipe for the user
router.get('/:userId', async(req, resp)=>{
    try{
        let {userId} = req.params
        let favorites = await Favorite.find({userId}).populate('recipeId')
        if(!favorites.length === 0){
            resp.status(400).json({status:'fail', data:'No favorite recipes'})
        }
        resp.status(200).json({status:'success', data:favorites})
    }
    catch(error){
        resp.status(500).json({status:'error', data:error.message})
    }
})


module.exports = router