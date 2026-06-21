const mongoose = require('mongoose');

async function connectDB() {
    
        await mongoose.connect("mongodb+srv://yt:ooRVhubbzEND4Kqw@complete-backend.wa6uwmt.mongodb.net/halley");

        console.log("Connected to DB");
    
}

module.exports = connectDB;