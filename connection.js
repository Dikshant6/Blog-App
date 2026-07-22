const { connect } = require('mongoose');
require('dotenv').config();

async function connectDB(){
    connect(process.env.DB_URL)
    .then(()=> {
        console.log('Database Connected Successfully')
    })
    .catch((err)=> {
        console.log("Error Connecting in DB "+ err);
    })
}

module.exports = connectDB;