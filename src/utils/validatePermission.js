export const validatePermission =  (req, rex, next) => {
    // TODO: ADD LOGIC TO VALIDATE PERMISSIONS
    if(req.path) {
        next()
    }
    return false
}