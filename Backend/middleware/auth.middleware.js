import jwt from "jsonwebtoken";
import Employee from "../model/Employee.js";
export const requireAuth = (req, res, next) => {
  const authorization = req.headers.authorization || "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";

  if (!token || !process.env.JWT_SECRET) {
    return res.status(401).json({ status: false, message: "Authentication required." });
  }

  try {
    req.auth = jwt.verify(token, process.env.JWT_SECRET);
    return next();
  } catch {
    return res.status(401).json({ status: false, message: "Your session has expired. Please sign in again." });
  }
};

export const requireAdmin = (req, res, next) => {
  if (req.auth?.role !== "admin") {
    return res.status(403).json({ status: false, message: "Administrator access required." });
  }
  return next();
};

export const requireAssociate = (req, res, next) => {
  if (req.auth?.role !== "associate") {
    return res.status(403).json({ status: false, message: "Associate access required." });
  }
  return next();
};


// Guard for Employee accounts: requireEmployee(1) = Admin, (3) = Manager, (4) = Staff
export const requireEmployee = (...allowedTypes) => async (req, res, next) => {
  try {
    const authorization = req.headers.authorization || "";
    const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
    if (!token || !process.env.JWT_SECRET) {
      return res.status(401).json({ status: false, message: "Authentication required." });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);


    // role comes from the database, so a demoted or terminated employee loses access at once
    const emp = await Employee.findById(decoded.id).select("empCode empName type status").lean();
    if (!emp || emp.status !== "Active") {
      return res.status(401).json({ status: false, message: "Account is not active." });
    }
    if (!allowedTypes.includes(emp.type)) {
      return res.status(403).json({ status: false, message: "Access denied." });
    }

    req.employee = { id: emp._id, empCode: emp.empCode, empName: emp.empName, type: emp.type };
    return next();
  } catch {
    return res.status(401).json({ status: false, message: "Your session has expired. Please sign in again." });
  }
};
