const rateLimitMap = new Map();

const RATE_LIMIT = 5; // NUMBER OF REQUESTS
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute

function rateLimiter(req, res, next) {
    const ip = req.ip;
    const currentTime = Date.now();
    const userRequests = rateLimitMap.get(ip) || { count: 0, lastRequestTime: currentTime };
    // console.log('ip-',ip);
    // console.log('userReq-',userRequests);
    //reset counter if time window has passed 
    if (currentTime - userRequests.lastRequestTime > RATE_LIMIT_WINDOW) {
        userRequests.count = 0;
        userRequests.lastRequestTime = currentTime;
    }
    userRequests.count++;

    if (userRequests.count > RATE_LIMIT) {
        return res.status(429).json({ error: 'Rate limit exceeded. Please try again later.' });
    }

    rateLimitMap.set(ip, userRequests);
    next();
}

module.exports = rateLimiter;