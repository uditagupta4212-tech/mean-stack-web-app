const express = require('express');

const app = express();
const connectDB = require('./config/database');
const dotenv = require('dotenv');
const morgan = require('morgan');
const cors = require('cors')
dotenv.config();

//connect to database
connectDB();

const PORT = process.env.PORT || 3000;

//Middleware
app.use(morgan('dev'));
app.use(cors());
app.use(express.json());

//importing Routes
const contactRoutes = require('./routes/contact.route');
const eventRoutes = require('./routes/event.route');
const galleryRoutes = require('./routes/gallery.route');
const noticeRoutes = require('./routes/notice.route');
const teacherRoutes = require('./routes/teacher.route');
const authRoutes = require('./routes/auth');

//using Routes
app.use('/api/contact', contactRoutes);
app.use('/api/event', eventRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/notice', noticeRoutes);
app.use('/api/teacher', teacherRoutes);
app.use('/api/auth', authRoutes);


app.get('/', (req,res) => {
    res.send('Hello World!')
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})