
import sendResponse from "../utils/sendResponse.js";

export const adminMiddleware = (req, res, next) => {
  if (!req.user) {
    return sendResponse(
      res,
      401,
      false,
      "Please authenticate first",
      null
    );
  }

  if (req.user.role !== "admin") {
    return sendResponse(
      res,
      403,
      false,
      "Access denied. Admin only.",
      null
    );
  }

  next();
};
