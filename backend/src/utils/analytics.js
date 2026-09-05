import crypto from "crypto";

export function hashIp(ip) {
  const secret = process.env.ANALYTICS_HASH_SECRET || "portfolio-dev-secret";
  return crypto.createHmac("sha256", secret).update(String(ip || "unknown")).digest("hex");
}

export function deviceFromUserAgent(userAgent = "") {
  const ua = userAgent.toLowerCase();
  if (/ipad|tablet|kindle/.test(ua)) return "tablet";
  if (/mobi|android|iphone|ipod/.test(ua)) return "mobile";
  return "desktop";
}
