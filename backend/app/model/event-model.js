const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    organizer: {type: mongoose.Types.ObjectId, ref:'User', required:true },
    title: {type:String,required:true},
    description:{type:String, required:true},
    startDate:{type:Date, required:true},
    endDate:{type:Date, required:true},
    location:{type:String, required:true},
    category:{type:String,enum:['conference','workshop','meetup','party','sports'],required:true},
    maxCapacity:{type:Number,required:true},
    price:{ type:Number }
},{timestamps:true})

const Event = mongoose.model('Event',eventSchema);

module.exports = Event;