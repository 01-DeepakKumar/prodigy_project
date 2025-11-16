import jwt from "jsonwebtoken";

// FUNCTION TO GENERATE A TOKEN FROM USER
export const generateToken = (userId) => {
  // token expires in 7 days (adjust as needed)
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
  return token;
};
