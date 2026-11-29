const {default: mongoose } = require("mongoose");

let coachBag = mongoose.Schema({
model: String,
style_number: String,
colour: String,
price: Number,
rating: Number
},

{
    collection: "CoachTrack",
    versionKey: false
});

module.exports = mongoose.model('Bag', coachBag);  