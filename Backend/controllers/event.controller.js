const Event = require('../models/event.model');

exports.createEvent = async (req, res) => {
    try{
        const { title, description, shortDescription, date, location } = req.body;
        if(!title || !description || !shortDescription || !date || !location){
            return res.status(400).json({ status: "N", error: 'All fields are required' })
        }
        const newEvent = new Event({
            title,
            description,
            shortDescription,
            date,
            location
        })
        await newEvent.save();
        return res.status(201).json({ status: "Y", message: 'Event Created Successfully'})
    }catch(err){
        return res.status(500).json({ status: "N", error: `Internal server error: ${err}` })
    }
}

exports.getAllEvents = async (req, res) => {
    try{
        const events = await Event.find();
        if(!events || events.length === 0){
            return res.status(400).json({ status: "N", message: 'No events found' })
        }
        return res.status(200).json({ status: "Y", message: 'Success', data: events })
    }catch(err){
        return res.status(500).json({ status: "N", error: `Internal server error: ${err}` })
    } 
}

exports.deleteEvent = async (req, res) => {
    const id = req.params.id;
    try{
        const event = await Event.findByIdAndDelete(id);
        if(!event){
            return res.status(404).json({ status: "N", message: 'Event not found' })
        }
        return res.status(200).json({ status: "Y", message: 'Event Deleted Successfully'} )
    }catch(err){
        return res.status(500).json({ status: "N", error: `Internal server error: ${err}` })
    } 
}

exports.updateEvent = async (req, res) => {
    const id = req.params.id;
    try {
        const { title, description, shortDescription, date, location } = req.body;
        if(!title || !description || !shortDescription || !date || !location){
            return res.status(400).json({ status: "N", error: 'All fields are required' })
        }
        const event = await Event.findById(id);
        if (!event) {
            return res.status(404).json({ status: "N", message: 'Event not found' });
        }

        const updatedEvent = await Event.findByIdAndUpdate(
            id,
            { title, description, shortDescription, date, location }
        );
        if(updatedEvent) {
            return res.status(200).json({ status: "Y", message: 'Event Updated Successfully', data: updatedEvent });
        }
    } catch (err) {
        return res.status(500).json({ status: "N", error: `Internal server error: ${err}` });
    }
};
