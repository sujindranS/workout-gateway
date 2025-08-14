import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const verifyToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  console.log(authHeader);
  
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token" });
  }

  const token = authHeader.split(" ")[1];
  console.log(token,process.env.SECRET);
  

  try {
    const decoded = jwt.verify(token, 'TESTING'); // ✅ Same secret
    console.log(decoded);
    
    req.user = decoded;
    next();
  } catch (err) {
    console.log(err);
    
    return res.status(403).json({ message: "Invalid token" });
  }
};
