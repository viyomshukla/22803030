const axios = require('axios');

const Log = async (stack, level, package, message) => {
    // This matches the "Request Body" in image_47dbf8.png
    const payload = {
        stack: stack.toLowerCase(),
        level: level.toLowerCase(),
        package: package.toLowerCase(),
        message: message
    };

    try {
        await axios.post('http://4.224.186.213/evaluation-service/logs', payload, {
            headers: {
                'Authorization': `Bearer MdprhE` // Use your access code here
            }
        });
    } catch (err) {
        // We log to the console if the logging server itself fails
        console.error('Logging failed:', err.response?.data || err.message);
    }
};

module.exports = Log;