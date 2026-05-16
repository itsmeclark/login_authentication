import { createUser, findUserbyEmail } from "../model/auth.model.js";
import bcrypt from 'bcrypt'

export const addAcc =  (req, res) =>{
    try {
        const { email, password } = req.body;
        findUserbyEmail(email, async (err, result)=>{
            if(result.length > 0){
                return res.render('register', {
                    message : null,
                    error : 'email already exist'
                })
            }else{
                const hashedPassword = await bcrypt.hash(password, 10);
                createUser(email, hashedPassword, (err, result)=>{
                    res.render('register', {
                        message : 'ACCOUNT CREATED',
                        error : null
                    })

                })
            }
        })
        
    }catch(err){
        console.error(err)
        return res.status(500).json({
            message: "Server error"
        });
    }
}

export const login = (req, res) => {
    const { email, password } = req.body;

    findUserbyEmail(email, async (err, result)=>{
        if (result.length === 0) {
            return res.render('login', {
                error : "email not exist"
            })
        }
        try{
            let user = result[0]
            const isPassValid = await bcrypt.compare(password, user.password)
            if (!isPassValid) {
                return res.render('login', {
                        error : "INVALID PASSWORD"
            })
            }
            const {password : _, ...userNoPass} = user
            req.session.user = userNoPass
            req.session.save(() => {
                res.redirect("/auth/home");
            });
        }catch(err){
            console.error('Password comparison error:')
            res.status(500).json({ 
                message: "Error verifying credentials" 
            })
        }
        
    })
}