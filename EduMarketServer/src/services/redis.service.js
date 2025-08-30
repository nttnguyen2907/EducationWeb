const redis = require('redis');

const { REDIS_PORT, REDIS_HOST, REDIS_PW } = process.env;

// Chỉ khởi tạo Redis client nếu có đủ thông tin cấu hình
let redisClient = null;
if (REDIS_PORT && REDIS_HOST) {
    redisClient = redis.createClient({
        port: REDIS_PORT,
        host: REDIS_HOST,
        password: REDIS_PW || undefined,
    });

    redisClient.on('error', (err) => {
        console.error('Redis connection error:', err);
    });
}

module.exports = redisClient;
