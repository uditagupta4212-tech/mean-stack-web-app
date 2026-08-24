const Gallery = require('../models/Gallery.model');

exports.createGallery = async (req, res) => {
    try{
        const { title, imageUrl, date } = req.body;
        if(!title || !imageUrl || !date){
            return res.status(400).json({ status: "N", error: 'All fields are required' })
        }
        const newGallery = new Gallery({
            title,
            imageUrl,
            date
        })
        await newGallery.save();
        return res.status(201).json({ status: "Y", message: 'Gallery Created Successfully'})
    }catch(err){
        return res.status(500).json({ status: "N", error: `Internal server error: ${err}` })
    }
}

exports.getAllGallery = async (req, res) => {
    try{
        const gallery = await Gallery.find();
        if(!gallery || gallery.length === 0){
            return res.status(400).json({ status: "N", message: 'No gallery items found' })
        }
        return res.status(200).json({ status: "Y", message: 'Success', data: gallery })
    }catch(err){
        return res.status(500).json({ status: "N", error: `Internal server error: ${err}` })
    } 
}

exports.deleteGallery = async (req, res) => {
    const id = req.params.id;
    try{
        const gallery = await Gallery.findByIdAndDelete(id);
        if(!gallery){
            return res.status(404).json({ status: "N", message: 'Gallery item not found' })
        }
        return res.status(200).json({ status: "Y", message: 'Gallery item Deleted Successfully'} )
    }catch(err){
        return res.status(500).json({ status: "N", error: `Internal server error: ${err}` })
    } 
}

exports.updateGallery = async (req, res) => {
    const id = req.params.id;
    try {
        const { title, imageUrl, date } = req.body;
        if(!title || !imageUrl || !date){
            return res.status(400).json({ status: "N", error: 'All fields are required' })
        }
        const gallery = await Gallery.findById(id);
        if (!gallery) {
            return res.status(404).json({ status: "N", message: 'Gallery item not found' });
        }

        const updatedGallery = await Gallery.findByIdAndUpdate(
            id,
            { title, imageUrl, date }
        );
        if(updatedGallery) {
            return res.status(200).json({ status: "Y", message: 'Gallery item Updated Successfully', data: updatedGallery });
        }
    } catch (err) {
        return res.status(500).json({ status: "N", error: `Internal server error: ${err}` });
    }
};
