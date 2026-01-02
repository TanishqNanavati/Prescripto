import jwt from 'jsonwebtoken'


// admin authentication middleware

const authAdmin = async(req,res,next)=>{
    try{

        const {atoken} = req.headers;
        if(!atoken){
            res.json({success:false,message:'Not Authorized login again'});
        }

        const decode_token = jwt.verify(atoken,process.env.JWT_SECRET);

        if(decode_token !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD){
            res.json({success:false,message:'Not Authorized login again'});
        }

        next();

    }catch(err){
        console.log(err);
        res.json({success:true,message:err.message})
    }
}

export default authAdmin;