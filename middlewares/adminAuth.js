import jwt from 'jsonwebtoken';

export default function adminAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    // Expect: "Bearer TOKEN"
    if (!authHeader) {
      return res.status(401).json({ message: 'Authorization token missing' });
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ message: 'Token missing' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach admin info to request
    req.admin = decoded;

    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}
