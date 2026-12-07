
const jwt = require('jsonwebtoken');

// Verify the user's authentication token
function requireAuth(req, res, next) {

    // Retrieve the authorization header
    const authHeader = req.headers.authorization;

    // Reject requests without an authentication token
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            message: 'You must be logged in.'
        });
    }

    // Extract the token from the authorization header
    const token = authHeader.split(' ')[1];

    try {
        // Verify the token using the private JWT secret
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ['HS256'] }
        );

        // Store the authenticated user's information
        req.user = decoded;

        // Continue to the requested route
        next();

    } catch (error) {
        res.status(401).json({
            message: 'Invalid or expired authentication token.'
        });
    }
}

module.exports = requireAuth;
