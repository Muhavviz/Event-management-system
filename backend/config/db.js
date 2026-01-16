const mongoose = require('mongoose');

async function configureDB(){
    try {
        await mongoose.connect(process.env.DB_URL);
        console.log('successfully connected to db');
    } catch (err) {
        console.log(err.message);
    }
}

module.exports =  configureDB;