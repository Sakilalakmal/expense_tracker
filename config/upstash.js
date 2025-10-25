const { Redis } = require("@upstash/redis");
const { Ratelimit } = require("@upstash/ratelimit");
const dotenv = require("dotenv");
dotenv.config();

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(100, "60s"),
});

module.exports = ratelimit;
