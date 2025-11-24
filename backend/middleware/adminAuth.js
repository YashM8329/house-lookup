// middleware/adminAuth.js
export default function adminAuth(req, res, next) {
    const password = req.headers["x-admin-password"];
  
    if (!password) {
      return res.status(401).json({ message: "Admin password required" });
    }
  
    if (password !== process.env.ADMIN_PASSWORD) {
      return res.status(403).json({ message: "Invalid admin password" });
    }
  
    next();
  }
  