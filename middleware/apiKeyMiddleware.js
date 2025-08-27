// middleware/apiKeyMiddleware.js
export const checkApiKey = (req, res, next) => {
  const clientKey = req.header("x-api-key");
  const serverKey = process.env.API_KEY;

  if (!clientKey) {
    return res.status(401).json({ message: "Unauthorized: API key required" });
  }

  if (clientKey !== serverKey) {
    return res.status(403).json({ message: "Forbidden: Invalid API key" });
  }

  next();
};
