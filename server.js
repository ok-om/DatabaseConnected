const app = require('./src/app');
const mongodb = require('./src/config/database');
require('dotenv').config();


mongodb();
app.listen(3000,()=>{
    console.log("server is started ")
})