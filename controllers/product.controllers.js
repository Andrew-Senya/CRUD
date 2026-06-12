const products = require('../controllers/product.controllers.js');
const Product = require('../models/product.model.js');




// Get all products
const getAllProducts = async (req, res) => { 
      try {
            const products = await Product.find();
            res.json(products);
        } catch (error) {
            res.status(500).json({ message: 'Failed to fetch products' });
        }
}

//Get a single product by ID
const getProductById = async (req, res) => { 
     try {
        const { id } = req.params;
        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch product' });
    }
}

// Create a new product
const createProduct = async (req, res) => { 
     try {
        const { id } = req.body;
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (error) { 
        res.status(500).json({ message: 'Failed to create product' });
    }
   
}

// Update a product by ID
const updateProduct = async (req, res) => { 
    try {
            const { id } = req.params;
            const product = await Product.findByIdAndUpdate(id, req.body);
            if(!product) {
                return res.status(404).json({ message: 'Product not found' });
            }
            const productUpdate = await product.findById(id);
            res.status(200).json(productUpdate);
    
        } catch (error) { 
                res.status(500).json({ message: 'Failed to update product' });
        }
}

// Delete a product by ID
const deleteProduct = async (req, res) => { 
     try {
            const { id } = req.params;
    
            const product = await Product.findByIdAndDelete(id);
    
            if (!product) {
                return res.status(404).json({ message: 'Product not found' });
            }
            
            res.status(200).json({ message: 'Product deleted successfully' });
            
        } catch (error) {
            res.status(500).json({ message: 'Failed to delete product' });
        }
}


module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};