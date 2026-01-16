const Event = require('../model/event-model');
const Rsvp = require('../model/rsvp-model')
const {isBefore,isAfter,subMinutes,differenceInMinutes} = require('date-fns')
const {eventCreateValidationSchema,eventUpdateValidationSchema} = require('../validation/event-validation');

const eventCtrl = {};

eventCtrl.create = async(req,res) => {
    const body = req.body
    
    const {value,error} = eventCreateValidationSchema.validate(body,{abortEarly:false});
       
    if(error){
        console.log(error);
        return res.status(400).json({error:error.details});
        
    }
    const startDate= new Date(value.startDate)
    const endDate= new Date(value.endDate)

    if(!isAfter(endDate,startDate)){
        return res.status(400).json({error:'event end date must be after start date'})
    }
    const fiveMinAgo = subMinutes(new Date(),5)
    if( isBefore(startDate,fiveMinAgo) ){
        return res.status(400).json({error:'Event cannot start in the past'})
    }
    try {
        const event = await Event.create({...value,organizer:req.userId})
        res.status(201).json({message:'event created successfully', event})
    } catch (err) {
        console.log(err.details);
        res.status(500).json({error:'Something went wrong!!!'})
    }
}

eventCtrl.list = async(req,res) => {
    try {
        const event = await Event.find({organizer:req.userId}).populate({path:'organizer', select:'email role'});
        res.status(200).json(event);
    } catch (err) {
        console.log(err);
        return res.status(500).json({error:'Something went wrong!!!'})
    }
}

eventCtrl.show = async(req,res) => {
    const id = req.params.id
    try {
        const event = await Event.findOne({_id:id,organizer:req.userId}).populate({path:'organizer', select:'email role'});
        if(!event){
            return res.status(404).json({error:'event not found'})
        }
        res.status(200).json(event);
    } catch (err) {
        console.log(err);
        return res.status(500).json({error:'Something went wrong!!!'})
    }
}

eventCtrl.modify = async(req,res) => {
    const id = req.params.id;
    const body = req.body;
    const {value,error} = eventUpdateValidationSchema.validate(body,{abortEarly:false});
    if(error){
        return res.status(400).json({error:error.details});
    }
    try {
        const eventExist = await Event.findOne({_id:id,organizer:req.userId});
        if(!eventExist){
            return res.status(404).json({error:'event not found.'});
        }

        const newStartDate = value.startDate? new Date(value.startDate) : eventExist.startDate
        const newEndDate = value.endDate?  new Date(value.endDate)  : eventExist.endDate
        if(!isAfter(newEndDate,newStartDate)){
            return res.status(400).json({error:'event end date must be after start date'})
        }
        
        const isDateChanged = Math.abs(differenceInMinutes(new Date(eventExist.startDate),newStartDate)) > 1
        if(isDateChanged && value.startDate){
            const fiveMinAgo = subMinutes(new Date(), 5)
            if(isBefore(newStartDate,fiveMinAgo))
            return res.status(400).json({error:'Event cannot start in the past'})
        }

        const event = await Event.findOneAndUpdate({_id:id,organizer:req.userId},{$set:value},{new:true,runValidators:true});
        res.status(200).json({message:'Event updated successfully',event});
    } catch (err) {
        console.log(err);
        return res.status(500).json({error:'Something went wrong!!!'})
    }

}

eventCtrl.allEvents = async (req,res) => {
    try {
        const events = await Event.find({
            endDate:{$gte: new Date()}
        }).sort({startDate:1}).populate('organizer','email')
        res.status(200).json(events);
    } catch (err) {
        console.log(err);
        res.status(500).json({error:'something went wrong!!!'})
    }
}

eventCtrl.remove = async(req,res) => {
    const id = req.params.id;
    try {
        const event = await Event.findOneAndDelete({_id:id,organizer:req.userId});
        if(!event){
            return res.status(404).json({error:'event not found.'})
        }
        await Rsvp.deleteMany({event:id})
    } catch (err) {
        console.log(err);
        return res.status(500).json({error:'Something went wrong!!!'})
    }
}

eventCtrl.dashboard = async(req,res) =>{
    try {
        const events = await Event.find({organizer:req.userId}).sort({startDate:-1})

        const result = await Promise.all(
            events.map( async(event) => {
                const goingCount = await Rsvp.countDocuments({
                    event: event._id,
                    status:'going'
                })
                return {
                    event,goingCount
                }
            } )
        )

        res.status(200).json(result);
    } catch (err) {
        console.log(err);
        return res.status(500).json({error:'Something went wrong!!!'})
    }
}

module.exports = eventCtrl