const mongoose = require('mongoose');

const rsvpSchema = new mongoose.Schema({
    user:{type: mongoose.Types.ObjectId, ref:'User',  required:true},
    event:{type: mongoose.Types.ObjectId, ref:'Event', required:true},
    status:{type:String, enum:['going', 'maybe', 'not_going']}
},{timestamps:true});

rsvpSchema.index({user:1,event:1},{unique:true});

const Rsvp = mongoose.model('Rsvp',rsvpSchema)

module.exports = Rsvp;