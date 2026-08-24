const Contact = require('../models/Contact.Models')

exports.createContact = async (req, res) => {
    try{
        const { name, email, phone, subject, message } = req.body;
        if(!name || !email || !phone || !subject || !message){
            return res.status(400).json({ status: "N", error: 'All fields are required' })
        }
        const newContact = new Contact({
            name,
            email,
            phone,
            subject,
            message
        })
        await newContact.save();
        return res.status(201).json({ status: "Y", message: 'Thank You! we will contact you ASAP'})
    }catch(err){
        return res.status(500).json({ status: "N", error: `Internal server error: ${err}` })
    }
}

exports.getAllContacts = async (req, res) => {
    try{
        const contacts = await Contact.find();
        if(!contacts || contacts.length === 0){
            return res.status(400).json({ status: "N", message: 'No contacts found' })
        }
        return res.status(200).json({ status: "Y", message: 'Success', data: contacts })
    }catch(err){
        return res.status(500).json({ status: "N", error: `Internal server error: ${err}` })
    } 
}

exports.deleteContact = async (req, res) => {
    const id = req.params.id;
    try{
        const contact = await Contact.findByIdAndDelete(id);
        if(!contact){
            return res.status(400).json({ status: "N", message: 'Contact not found' })
        }
        return res.status(200).json({ status: "Y", message: 'Contact Deleted Successfully'})
    }catch(err){
        return res.status(500).json({ status: "N", error: `Internal server error: ${err}` })
    } 
}