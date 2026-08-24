const Notice = require('../models/Notice.model');

exports.createNotice = async (req, res) => {
    try{
        const { title, description, date, category } = req.body;
        if(!title || !description || !date || !category){
            return res.status(400).json({ status: "N", error: 'All fields are required' })
        }
        const newNotice = new Notice({
            title,
            description,
            date,
            category
        })
        await newNotice.save();
        return res.status(201).json({ status: "Y", message: 'Notice Created Successfully'})
    }catch(err){
        return res.status(500).json({ status: "N", error: `Internal server error: ${err}` })
    }
}

exports.getAllNotice = async (req, res) => {
    try{
        const notices = await Notice.find();
        if(!notices || notices.length === 0){
            return res.status(400).json({ status: "N", message: 'No notices found' })
        }
        return res.status(200).json({ status: "Y", message: 'Success', data: notices })
    }catch(err){
        return res.status(500).json({ status: "N", error: `Internal server error: ${err}` })
    } 
}

exports.deleteNotice = async (req, res) => {
    const id = req.params.id;
    try{
        const notice = await Notice.findByIdAndDelete(id);
        if(!notice){
            return res.status(404).json({ status: "N", message: 'Notice not found' })
        }
        return res.status(200).json({ status: "Y", message: 'Notice Deleted Successfully'} )
    }catch(err){
        return res.status(500).json({ status: "N", error: `Internal server error: ${err}` })
    } 
}

exports.updateNotice = async (req, res) => {
    const id = req.params.id;
    try {
        const { title, description, date, category } = req.body;
        if(!title || !description || !date || !category){
            return res.status(400).json({ status: "N", error: 'All fields are required' })
        }
        const notice = await Notice.findById(id);
        if (!notice) {
            return res.status(404).json({ status: "N", message: 'Notice not found' });
        }

        const updatedNotice = await Notice.findByIdAndUpdate(
            id,
            { title, description, date, category }
        );
        if(updatedNotice) {
            return res.status(200).json({ status: "Y", message: 'Notice Updated Successfully', data: updatedNotice });
        }
    } catch (err) {
        return res.status(500).json({ status: "N", error: `Internal server error: ${err}` });
    }
};
