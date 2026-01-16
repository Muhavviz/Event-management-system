const User = require('../model/user-model');
const {userRegisterValidationSchema,userLoginValidationSchema} = require('../validation/user-validation');
const jwt = require('jsonwebtoken');
const bcryptjs = require('bcryptjs');

const usersCtrl = {};

usersCtrl.register = async(req,res) => {
    const body = req.body;
    const {error,value} = userRegisterValidationSchema.validate(body,{abortEarly:false})

    if(error){
        return res.status(400).json({error:error.details});
    }

    try {
        const emailExist = await User.findOne({email:value.email});
        if(emailExist){
            return res.status(400).json({error:'Email already exists.'})
        }
        const salt = await bcryptjs.genSalt();
        const hash = await bcryptjs.hash(value.password,salt);

        const createdUser = await User.create({...value,password:hash});

        const {password,...userWithoutPassword} = createdUser.toObject();

        res.status(201).json({
            message:'User created successfully',
            userWithoutPassword
        })
        
    } catch (err) {
        console.log(err);
        res.status(500).json({error:'Something went wrong!!!'})
    }
}

usersCtrl.login = async(req,res) => {
    const body = req.body;
    const {value,error} = userLoginValidationSchema.validate(body,{abortEarly:false})
    if(error){
        return res.status(400).json({error:error.details});
    }
    try {
        const user = await User.findOne({email:value.email});
        if(!user){
            return res.status(401).json({error:'Invalid email/password.'})
        }
        const passwordMatch = await bcryptjs.compare(value.password,user.password);
        if(!passwordMatch){
            return res.status(401).json({error:'Invalid email/password'})
        }
        const tokenData = {userId:user._id,role:user.role};
        const token = jwt.sign(tokenData,process.env.JWT_SECRET,{expiresIn:'30d'});
        const {password,...userWithoutPassword} = user.toObject();
        res.status(200).json({token,userWithoutPassword});
        
    } catch (err) {
        console.log(err);
        res.status(500).json({error:'Something went wrong!!'})
    }
}

usersCtrl.account = async(req,res) => {
    try {
        const user = await User.findById(req.userId);
        if(!user){
            return res.status(404).json({error:'user not found'})
        }
        res.status(200).json(user);
    } catch (err) {
        console.log(err);
        return res.status(500).json({error:'something went wrong!!!'})
    }
}

module.exports = usersCtrl;


