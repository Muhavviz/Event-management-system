const authorizeUsers = (roles) => {
    return (req,res,next) => {
        if(roles.includes(req.role)){
            next()
        }else{
            return res.status(403).json({error:'You are not authorized.'})
        }
    }
}

module.exports = authorizeUsers;