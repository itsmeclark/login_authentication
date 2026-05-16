import express from 'express'
import { addAcc, login } from '../controller/auth.controller.js'
import { isAuth } from '../middleware/auth.middleware.js'
const AuthRoutes = express.Router()

AuthRoutes.post('/login', login)
AuthRoutes.post('/register', addAcc)

AuthRoutes.get('/register', (req, res)=>{
    if(req.session.user){
        res.redirect('/auth/home')
    }else{
        res.render('register', {
        error : null,
        message : null
    })
    }
    
})
AuthRoutes.get('/login', (req, res)=>{
    if(req.session.user){
        res.redirect('/auth/home')
    }else{
        res.render('login', {
        error : null,
        message : null
    })
    }
    
})
AuthRoutes.get('/home', isAuth, (req, res)=>{
    res.render('home', {
        user : req.session.user
    })
})
AuthRoutes.get('/logout', (req, res)=>{
    req.session.destroy((err)=>{
        if(err) return res.status(500).json({ message: "Logout failed" });
        res.clearCookie('connect.sid')
        res.redirect('/auth/login')
    })
})

export default AuthRoutes;