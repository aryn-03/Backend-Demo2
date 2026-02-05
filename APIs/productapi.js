import exp from "express"
import { ProductModel } from "../module/productmodule.js" // Ensure path is correct
export const productApp = exp.Router()

// 1. Get Products (With optional Category Filter)
// Usage: GET /product-api/products?category=electronics
productApp.get('/products', async (req, res) => {
    try {
        // Check if user sent a category query (e.g., ?category=fashion)
        const categoryQuery = req.query.category;
        
        let productList;
        if (categoryQuery) {
            // If query exists, find ONLY products in that category
            productList = await ProductModel.find({ category: categoryQuery });
        } else {
            // Otherwise, find EVERYTHING
            productList = await ProductModel.find();
        }

        res.status(200).json({ message: "Products fetched", payload: productList });
    } catch (err) {
        res.status(500).json({ message: "Error fetching products", error: err.message });
    }
});

// 2. Create Product (Now validates all new fields)
productApp.post('/products', async (req, res) => {
    try {
        let newProduct = req.body;
        // The Model will now automatically check for 'category', 'stock', etc.
        let productDoc = new ProductModel(newProduct); 
        await productDoc.save();
        res.status(201).json({ message: "Product created", payload: productDoc });
    } catch (err) {
        res.status(400).json({ message: "Validation Error", error: err.message });
    }
});

// 3. Update Product (e.g., reduce stock after purchase)
productApp.put('/products/:id', async (req, res) => {
    try {
        let updatedProduct = await ProductModel.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true, runValidators: true } // runValidators ensures updates follow schema rules
        );
        res.status(200).json({ message: "Product updated", payload: updatedProduct });
    } catch (err) {
        res.status(400).json({ message: "Update Failed", error: err.message });
    }
});

// 4. Delete Product
productApp.delete('/products/:id', async (req, res) => {
    try {
        let deletedProduct = await ProductModel.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Product deleted", payload: deletedProduct });
    } catch (err) {
        res.status(400).json({ message: "Delete Failed", error: err.message });
    }
});