import jwt from 'jsonwebtoken'

export const verifyToken = (req,res,next)=>{

      jwt.verify(req.headers.token, 'shahdNTI', (err,decoded)=>{
                if(err) return res.status(401).json({message:"invalid token",err})
                    req.decoded =decoded
                    next()
                 
            })
}