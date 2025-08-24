import { Cart } from "../../../db/models/cart.model.js";
import { Product } from "../../../db/models/product.model.js";

// ---------------- Get Cart ----------------
const getCart = async (req, res) => {
    const cart = await Cart.findOne({ userId: req.decoded._id }).populate("items.productId", "name price");
    if (cart && cart.items) {
        res.json({ message: "User cart", items: cart.items });
    } else {
        res.json({ message: "User cart", items: [] });
    }
};

// ---------------- Add to Cart ----------------
const addToCart = async (req, res) => {
    const { productId, quantity = 1 } = req.body;
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    let cart = await Cart.findOne({ userId: req.decoded._id });
    if (!cart) {
        await Cart.collection.insertOne({ userId: req.decoded._id, items: [] });
        cart = await Cart.findOne({ userId: req.decoded._id });
    }

    const itemIndex = cart.items.findIndex(i => i.productId.toString() === productId);

    if (itemIndex > -1) {
        await Cart.updateOne(
            { userId: req.decoded._id, "items.productId": productId },
            { $inc: { "items.$.quantity": quantity } }
        );
    } else {
        await Cart.updateOne(
            { userId: req.decoded._id },
            { $push: { items: { productId, quantity } } }
        );
    }
   
    const updatedCart = await Cart.findOne({ userId: req.decoded._id }).populate("items.productId", "name price");
    res.json({ message: "Cart updated", items: updatedCart.items });
};

// ---------------- Update Cart Item ----------------
const updateCartItem = async (req, res) => {
    const { productId, quantity } = req.body;
    const cart = await Cart.findOne({ userId: req.decoded._id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const itemIndex = cart.items.findIndex(i => i.productId.toString() === productId);
    if (itemIndex === -1) return res.status(404).json({ message: "Item not found" });

    await Cart.updateOne(
        { userId: req.decoded._id, "items.productId": productId },
        { $set: { "items.$.quantity": quantity } }
    );

    const updatedCart = await Cart.findOne({ userId: req.decoded._id }).populate("items.productId", "name price");
    res.json({ message: "Item updated", items: updatedCart.items });
};

// ---------------- Remove from Cart ----------------
const removeFromCart = async (req, res) => {
    const { productId } = req.body;

    await Cart.updateOne(
        { userId: req.decoded._id },
        { $pull: { items: { productId } } }
    );

    const updatedCart = await Cart.findOne({ userId: req.decoded._id }).populate("items.productId", "name price");
    res.json({ message: "Item removed", items: updatedCart.items });
};

// ---------------- Clear Cart ----------------
const clearCart = async (req, res) => {
    await Cart.updateOne(
        { userId: req.decoded._id },
        { $set: { items: [] } },
        { upsert: true }
    );
    res.json({ message: "Cart cleared" });
};

export {
    getCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart
};
