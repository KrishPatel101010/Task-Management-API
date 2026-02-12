import jwt from "jsonwebtoken";

export const generateToken = (payload: { email: string }) => {
  if (!process.env.JWT_SECRETKEY) throw new Error("Secret key not found");

  const token = jwt.sign(payload, process.env.JWT_SECRETKEY, {
    expiresIn: "1h",
  });
  return token;
};
