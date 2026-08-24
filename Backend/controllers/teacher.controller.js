const Teacher = require('../models/Teacher.model');

exports.createteacher = async (req, res) => {
    try{
        const { name, subject, designation, bio, image } = req.body;
        if(!name || !subject || !designation || !bio || !image){
            return res.status(400).json({ status: "N", error: 'All fields are required' })
        }
        const newTeacher = new Teacher({
            name,
            subject,
            designation,
            bio,
            image
        })
        await newTeacher.save();
        return res.status(201).json({ status: "Y", message: 'Teacher Created Successfully'})
    }catch(err){
        return res.status(500).json({ status: "N", error: `Internal server error: ${err}` })
    }
}

exports.getAllteacher = async (req, res) => {
    try{
        const teachers = await Teacher.find();
        if(!teachers || teachers.length === 0){
            return res.status(400).json({ status: "N", message: 'No teachers found' })
        }
        return res.status(200).json({ status: "Y", message: 'Success', data: teachers })
    }catch(err){
        return res.status(500).json({ status: "N", error: `Internal server error: ${err}` })
    } 
}

exports.deleteteacher = async (req, res) => {
    const id = req.params.id;
    try{
        const teacher = await Teacher.findByIdAndDelete(id);
        if(!teacher){
            return res.status(404).json({ status: "N", message: 'Teacher not found' })
        }
        return res.status(200).json({ status: "Y", message: 'Teacher Deleted Successfully'} )
    }catch(err){
        return res.status(500).json({ status: "N", error: `Internal server error: ${err}` })
    } 
}

exports.updateteacher = async (req, res) => {
    const id = req.params.id;
    try {
        const { name, subject, designation, bio, image } = req.body;
        if(!name || !subject || !designation || !bio || !image){
            return res.status(400).json({ status: "N", error: 'All fields are required' })
        }
        const teacher = await Teacher.findById(id);
        if (!teacher) {
            return res.status(404).json({ status: "N", message: 'Teacher not found' });
        }

        const updatedTeacher = await Teacher.findByIdAndUpdate(
            id,
            { name, subject, designation, bio, image }
        );
        if(updatedTeacher) {
            return res.status(200).json({ status: "Y", message: 'Teacher Updated Successfully', data: updatedTeacher });
        }
    } catch (err) {
        return res.status(500).json({ status: "N", error: `Internal server error: ${err}` });
    }
};
