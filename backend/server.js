const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const cors = require('cors');
const AuthRouter = require('./routes/auth');
const AdminRouter = require('./routes/admin');
const TeacherRouter = require('./routes/teacher');
const StudentRouter = require('./routes/student');

require('dotenv').config();
const connectDB = require('./models/db');
connectDB();
const PORT = process.env.PORT || 8080;

app.get('/ping', (req, res) => {
    res.send('PONG');
});

app.use(bodyParser.json());
app.use(cors());
app.use('/auth', AuthRouter);
app.use('/admin', AdminRouter);
app.use('/teacher', TeacherRouter);
app.use('/student', StudentRouter);


app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)
})
