import { Product } from "../../../db/models/product.model.js";



// -------- Get All Products --------
 const listProducts = async (req, res) => {
    const products = await Product.find().populate("createdBy", "name ");
    res.json({ message: "All Products", products });
};

// -------- Get Single Product --------
 const getProduct = async (req, res) => {
    const { id } = req.params;
    const product = await Product.findById(id).populate("createdBy", "name ");
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product found", product });
};

// -------- Create Product (Admin only) --------
const createProduct = async (req, res) => {
    req.body.createdBy = req.decoded._id; 
    const product = await Product.insertOne(req.body);
    res.status(201).json({ message: "Product added", product });
};

// -------- Update Product (Admin only) --------
 const updateProduct = async (req, res) => {
    const { id } = req.params;
    const product = await Product.findByIdAndUpdate(id, req.body, { new: true });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product updated", product });
};

// -------- Delete Product (Admin only) --------
 const deleteProduct = async (req, res) => {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted", product });
};

export{
listProducts,
getProduct ,
createProduct ,
updateProduct ,
deleteProduct

}