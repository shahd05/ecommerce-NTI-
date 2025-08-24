import jwt from 'jsonwebtoken';

export const verifyAdmin = (req, res, next) => {
 
  if (!req.headers.token)
    return res.status(401).json({ message: "Token required" });

  jwt.verify(req.headers.token, "shahdNTI", (err, decoded) => {
    if (err) return res.status(401).json({ message: "Invalid token", err });

 
    if (decoded.role !== "admin")
      return res.status(403).json({ message: "Access denied, admin only" });

    req.decoded = decoded;
    next();
  });
};
