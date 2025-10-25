const ratelimit = require("../config/upstash");

const rateLimiter = async (req, res, next) => {
  try {
    // in future we can use user id 
    const { success } = await ratelimit.limit("my-rate-limit");
    if (!success) {
      return res
        .status(429)
        .json({ message: "Too many requests , please try again later" });
    }

    next();
  } catch (error) {
    console.error("Rate Limiter Error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = rateLimiter;
