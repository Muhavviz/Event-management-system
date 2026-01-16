const Rsvp = require('../model/rsvp-model');
const Event = require('../model/event-model')
const {rsvpCreateValidationSchema} = require('../validation/rsvp-validation')

rsvpCtrl = {};

rsvpCtrl.create = async(req,res) => {
    const userId = req.userId;
    const body = req.body;

    const {value,error} = rsvpCreateValidationSchema.validate(body,{abortEarly:false});

    if(error){
        return res.status(400).json({error:error.details})
    }
    const {status,eventId} = value;
    try {
        const event = await Event.findById(eventId);
        if(!event){
            return res.status(404).json({error:'Event not found.'})
        }

        if(event.endDate <= new Date()){
            return res.status(400).json({error:'cannot rsvp to past events'})
        }

        const existingRsvp = await Rsvp.findOne({user:userId,event:eventId});

        if(status === 'going'){
            const goingCount = await Rsvp.countDocuments({event:eventId,status:'going'});
            const alreadyGoing = existingRsvp && existingRsvp.status === 'going';

            if(!alreadyGoing && goingCount >= event.maxCapacity){
                return res.status(400).json({error:'event is already full'})
            }

        }
        let rsvp;

        if(existingRsvp){
            existingRsvp.status = status;
            await existingRsvp.save()
            rsvp = existingRsvp
        }else{
            rsvp = await Rsvp.create({
                user:userId,
                event:eventId,
                status
            })
        }
        res.status(200).json({message:' Rsvp saved successfully..',rsvp});

    } catch (err) {
        console.log(err);
        if(err.code === 11000){
            return res.status(400).json({'error':'rsvp for this event already exists'})
        }
        return res.status(500).json({error:'Something went wrong!!!'})
    }
}

rsvpCtrl.myEvents= async(req,res) => {
    try {
        const rsvps = await Rsvp.find({
            user:req.userId,
            status: {$in:['going','maybe']}
        }).populate({
            path:'event',
            match : {endDate: {$gt: new Date()}},
            select: 'title startDate endDate location category price'
        }).sort({createdAt:-1});

        const filteredRsvps = rsvps.filter( rsvp => rsvp.event );

        res.status(200).json(filteredRsvps);

    } catch (err) {
        console.log(err);
        return res.status(500).json({error:'Something went wrong!!!'})
    }
}

module.exports = rsvpCtrl