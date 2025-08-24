import { Cart } from "../../../db/models/cart.model.js";
import { Order } from "../../../db/models/order.model.js";
import { Product } from "../../../db/models/product.model.js";

// ---------------- Create Order ----------------
const createOrder = async (req, res) => {
    const cart = await Cart.findOne({ userId: req.decoded._id }).populate("items.productId");
    
    if (!cart || cart.items.length === 0) {
        return res.status(400).json({ message: "Cart is empty" });
    }

    let total = 0;
    let orderItems = [];

    for (let i = 0; i < cart.items.length; i++) {
        const item = cart.items[i];
        if (item.productId.stock < item.quantity) {
            return res.status(400).json({ message: `Not enough stock for ${item.productId.name}` });
        }
        total += item.quantity * item.productId.price;
        await Product.findByIdAndUpdate(item.productId._id, { $inc: { stock: -item.quantity } });
        orderItems.push({
            productId: item.productId._id,
            quantity: item.quantity,
            priceAtOrder: item.productId.price
        });
    }

    const order = await Order.insertOne({
        userId: req.decoded._id,
        items: orderItems,
        totalPrice: total,
        status: "pending"
    });

    cart.items = [];
    await cart.save();

    res.status(201).json(order);
};





// ---------------- Get Order ----------------

const myOrders = async (req, res) => {
    const orders = await Order.find({ userId: req.decoded._id }).populate("items.productId", "name price");
    
    if (!orders) {
        return res.status(404).json({ message: "No orders found for this user." });
    }

    res.status(200).json({ message: "User orders successfully", orders });
};



// ---------------- Get All Orders ----------------

 const allOrders = async (req, res) => {
  const orders = await Order.find().populate("userId").populate("items.productId");
  res.json(orders);
};

// ---------------- Update Orders Status ----------------

const updateOrderStatus = async (req, res) => {
  const ord = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  if (!ord) return res.status(404).json({ message: "Not found" });
  res.json(ord);
};

// ---------------- Delete Orders ----------------

const deleteOrder = async (req, res) => {
  const ord = await Order.findByIdAndDelete(req.params.id);
  if (!ord) return res.status(404).json({ message: "Not found" });
  res.json({ message: "Deleted" });
};

export{
    createOrder,
    myOrders,
    deleteOrder,
    updateOrderStatus,
    allOrders

}