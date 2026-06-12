const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/product.model.js');
const productRoute = require('./routes/Product.route');


require('dotenv').config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//routes
app.use('/api/products', productRoute);


mongoose.connect(process.env.MONGO_URI)
    .then(() => { 
        console.log('Connected to MongoDB');
        app.listen(4000, () => {
    console.log('Server is running on port 4000');
});

    })
    .catch(() => { 
        console.log('Failed to connect to MongoDB');
    })
