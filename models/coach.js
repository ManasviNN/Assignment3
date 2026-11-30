//Importing mongoose
const {default: mongoose } = require("mongoose");

//Defining the scheme for a Coach Bag entry
//The fields are model, style number, colour, price and rating
let coachBag = mongoose.Schema({
model: String,
style_number: String,
colour: String,
price: Number,
rating: Number
},

{
    //This is the collection name in MongoDB
    collection: "CoachTrack",
    //This was implemented to get rid of the __v version field
    versionKey: false
});

//This exports the compiled bag model for the CRUD routes
module.exports = mongoose.model('Bag', coachBag);  