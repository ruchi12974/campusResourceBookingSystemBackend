// middleware/validateRole.js

export const validateRole = (allowedRoles = []) => {
    return (req, res, next) => {
        const { role } = req.body;

        // If role is not provided
        if (!role) {
            return res.status(400).json({
                success: false,
                message: "Role is required"
            });
        }

        // If provided role is not in allowed roles
        if (!allowedRoles.includes(role)) {
            return res.status(403).json({
                success: false,
                message: "You are not allowed to register with this role"
            });
        }
        next();
    };
};