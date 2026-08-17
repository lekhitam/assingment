const authorization = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(401).send({
                message: "You are not authorized to access this data"
            });
        }

        next();
    };
};

module.exports = authorization;
