import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import adminRouter from './routes/admin.route.js';

const app = express();
const PORT = process.env.PORT ;
connectDB();
connectCloudinary();

// middlewares

app.use(express.json());
app.use(cors());

// api endpoint

app.use('/api/admin',adminRouter);


app.get('/',(req,res)=>{
    res.send('API Working');
})

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})