const express = require('express')
const router = express.Router()
const bcrypt = require('bcryptjs')
const User = require('../models/User.Model')
const jwt = require('jsonwebtoken')

//Register Route
router.post('/register', async(req,res) => {
    const { name, email, password } = req.body;
    try{
        if(!name || !email || !password){
            return res.status(400).json({ status: "N", error: 'All fields are required' })
        }
        const userExists = await User.findOne({ email });
        if(userExists){
            return res.status(400).json({ status: "N", error: 'User already exists' });
        } 
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ name, email, password: hashedPassword });
        await newUser.save();

        return res.status(201).json({ status: "Y", message: 'User Registered Successfully' });

    }catch(err){
        return res.status(500).json({ status: "N", error: `Internal server error: ${err}` });
    }
})

router.post('/login', async(req,res) => {
    const { email, password } = req.body;
    try{
        if(!email || !password){
            return res.status(400).json({ status: "N", error: 'All fields are required' })
        }

        const user = await User.findOne({ email });
        if(!user){
            return res.status(400).json({ status: "N", error: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({ status: "N", error: 'Invalid credentials' });
        }

        const token = jwt.sign({ userId: user._id, email: user.email, name: user.name }, process.env.JWT_SECRET, { expiresIn: '3h' });
        return res.status(200).json({ status: "Y", message: 'Login successful', token, user: { id: user._id, name: user.name, email: user.email } });
    }catch(err){
        return res.status(500).json({ status: "N", error: `Internal server error: ${err}` });
    }
})

module.exports= router