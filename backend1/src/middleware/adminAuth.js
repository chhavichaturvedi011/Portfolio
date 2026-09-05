export function requireAdminKey(req, res, next) {
  const configured = process.env.ADMIN_API_KEY;
  const provided = req.header("x-admin-key");
  if (!configured || provided !== configured) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }
  next();
}
