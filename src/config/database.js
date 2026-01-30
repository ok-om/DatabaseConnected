const mongoose = require('mongoose');
function mongodb() {
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("database is conneted");
    })
}

module.exports = mongodb