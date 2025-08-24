
import { userModel } from "../../../db/models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { sendMail } from "../../utilities/sendMail.js";

// ---------------- Get All Users ----------------
const getAllUsers = async (req, res) => {
  const users = await userModel.find();
  res.json({ message: "All Users", users : users });
};

// ---------------- Register ----------------

const register = async(req, res)=>{
    req.body.password = bcrypt.hashSync(req.body.password, 8);
    const addedUser = await userModel.insertOne(req.body);

    const token = jwt.sign({ email: req.body.email }, "shahdNTI");
    console.log("Verification Token:", token);
    sendMail(req.body.email ,token);

    addedUser.password = undefined;
    res.json({message:"registered successfully", addedUser});
}


// ---------------- Login ----------------
const login = async (req, res) => {
  const exist = await userModel.findOne({ email: req.body.email });
  if (!exist)
    return res.json({ message: "user not found, please register" });

  const matched = bcrypt.compareSync(req.body.password, exist.password);
  if (!matched)
    return res.json({ message: "email or password invalid" });

  if (exist.isConfirmed === false)
    return res.json({ message: "Please Confirm Your Email" });

  const token = jwt.sign({ _id: exist._id, role: exist.role }, "shahdNTI");

 res.json({ message: `welcome ${exist.name}`, token });
};

// ---------------- Verify Account ----------------
const verifyAccount = async (req, res) => {
  let { token } = req.params; 
  token = token.trim();

  jwt.verify(token, "shahdNTI", async (err, decoded) => {
    if (err) return res.json({ message: "invalid token", err });

   const Userc = await userModel.findOneAndUpdate(
      { email: decoded.email },
      { isConfirmed: true }
    );

    res.json({ message: "confirmed successfully" , Userc });
  });
};



// ---------------- Update User ----------------
const updateUser = async (req, res) => {
  let { id } = req.params;
  const updatedUser = await userModel.findByIdAndUpdate(
    id,
    { ...req.body },
    { new: true }
  );
  res.json({ message: "updated successfully", updatedUser });
};

// ---------------- Delete User ----------------
const deleteUser = async (req, res) => {
  let { id } = req.params;
  const deletedUser = await userModel.findByIdAndDelete(id);
  res.json({ message: "deleted successfully", deletedUser });
};

// ---------------- Change Role ----------------
const changeRole = async (req, res) => {
  const { email } = req.params;
  const { role } = req.body;

  const updatedUser = await userModel.findOneAndUpdate(
      { email },
    { role },
    { new: true }
  );

  if (!updatedUser) return res.status(404).json({ message: "User not found" });

  res.json({ message: "Role updated", updatedUser });
};


export {
  getAllUsers,
  updateUser,
  deleteUser,
  register,
  login,
  verifyAccount,
  changeRole,
};
