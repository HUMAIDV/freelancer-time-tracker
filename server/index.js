const express = require('express')
const cors = require('cors');
const { mongoose } = require('mongoose');
require('dotenv').config()

const projectRoutes = require('./routes/projectRoutes');
const timeRoutes = require('./routes/timeRoutes');
const userRoutes = require('./routes/userRoutes');
const reportRoutes = require('./routes/reportRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT

app.use(cors())
app.use(express.json())

app.get('/',(req,res)=>{
    res.send("Welcome...")
})

app.use('/api/projects', projectRoutes)
app.use('/api/time-entries', timeRoutes)
app.use('/api/users', userRoutes);
app.use('/api/report', reportRoutes)

app.use(errorHandler)

mongoose.connect(process.env.MONGODB_URI).then(()=> console.log("MongoDB connected!"))

app.listen(PORT, ()=> console.log(`Server running upd on http://localhost:${PORT}`))

