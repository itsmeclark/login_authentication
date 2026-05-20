import express from "express";
import AuthRoutes from "./src/routes/auth.routes.js";
import session from "express-session";
import dotenv from 'dotenv';

dotenv.config()

const app = express()
app.use(express.json())
app.use(express.urlencoded({extended: false}))
app.use(session({
    secret : process.env.SECRET_SESSION_KEY,
    resave : false,
    saveUninitialized : false,
    cookie : {
        maxAge : 1000 * 60 * 60,
        httpOnly: true
    }
}))

app.set('views', './src/view')
app.set('view engine', 'ejs')

app.use('/auth', AuthRoutes)

app.listen(3000, ()=>{
    console.log('http://localhost:3000/')
})