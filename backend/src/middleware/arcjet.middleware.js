import aj from "../lib/arcjet.js";

const arcjectMiddleware = async (req, res, next) => {
  try {
    const decision = await aj.protect(req, {
      requested: 1,
    });
    if (decision.isDenied()) {
      if (decision.reason.isRateLimit()) {
        res
          .status(429)
          .json({ error: "Too Many Requests - Rate limit exceeded" });
      } else if (decision.reason.isBot()) {
        res.status(403).json({ error: "Bot access denied" });
      } else {
        res.status(403).json({ error: "Forbidden - Access denied" });
      }
      return;
    }

    //check for spoofed bots
    if(decision.results.some((r)=> r.reason.isBot() && r.reason.isSpoofed())){
      res.status(403).json({ error: "Spoofed Bot access denied" });
      return;
    }

    next();
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Arcjet Error",
      error: err.message,
    });
  }
}
export default arcjectMiddleware;