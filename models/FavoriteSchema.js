let mongoose = require('mongoose')

let FavoriteSchema = new mongoose.mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    recipeId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Recipe',
        required:true,
    },
    
},
//That allow to add time of create.time of last update
{timeStamps:true}
)

module.exports = mongoose.model('Favorite', FavoriteSchema)