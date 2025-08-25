import jwt from "jsonwebtoken"

export const isAuth = async(req,res,next)=>{
    const token = req.cookies.token
    if(!token){
        return res.status(400).json({
            success:false,
            msg:"token not found"
        })
    }
    const decoded = jwt.verify(token , process.env.JWT_KEY)
    if(decoded){
        req.id= decoded.userId
        next()
    }
    else{
        return res.status(400).json({
            success:false,
            msg:"invalid user "
        })
    }
}