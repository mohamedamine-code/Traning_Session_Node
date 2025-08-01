const mongoose = require("mongoose");
const Schema =mongoose.Schema;

// definig  the Schema (the structure of the arcticale )
const articalSchema = new Schema({
    tiltle : String,
    Summary: String,
    body:String,
});

// Crete a model base on taht Schema
const Articale = mongoose.model("Model_articale",articalSchema);

// export model
module.exports =Articale; 

