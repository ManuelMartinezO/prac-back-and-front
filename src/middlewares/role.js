function checkRole(requiredRole) {
    return (req, res, next) => {
        console.log('User in checkRole:', req);
        if (!req.user) {
            return res.status(401).json({ error: 'Acceso denegado' });
        }

        if (!requiredRole.includes(req.user)) {
            return res.status(403).json({ error: 'No tienes permisos para realizar esta acción' });
        }

        next();
    };
}

export default checkRole;