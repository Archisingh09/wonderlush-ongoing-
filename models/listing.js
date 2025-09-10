const mongoose= require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    price: Number,
    description: String,
    title:{
        type: String, 
        required: true,
    },
    image: {
        type:String,
        default: "c:\Users\archi\OneDrive\Pictures\earth.jpg",
        set: (v) => v === "" ? "c:\Users\archi\OneDrive\Pictures\earth.jpg" : v,
    },

    location: String, 
    country: String,   
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
