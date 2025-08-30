const express = require('express');
const app = express();
const cors = require('cors');
const morgan = require('morgan');
const port = 5000;
const routerCus = require('./routes');
const connectDB = require('./configs/db.config');
const bodyParser = require('body-parser');
const auth = require('./middlewares/auth.middleware');
require('dotenv').config();

// Tăng giới hạn kích thước payload để tránh lỗi 413
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

app.use(cors());

app.use(morgan('dev'));

// Cấu hình Express để phục vụ các file tĩnh từ thư mục `public`
app.use(express.static('public'));

connectDB();

auth.addAttributes(['ADMIN', 'STUDENT', 'TEACHER']);

const createMulter = require('./configs/multer.config');

const multer = createMulter('../public/courses');

app.post('/upload', multer.single('file'), (req, res) => {
    if (!req.file) {
        return res.status(400).send({
            message: 'Vui lòng chọn file'
        });
    }
    res.send({
        message: 'Upload file thành công',
        file: req.file
    });
});

app.use('/api/v1', routerCus);

module.exports = app;