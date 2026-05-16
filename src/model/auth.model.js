import db from '../config/db.js'

export const createUser = (email, hashedpassword, callback) => {
    const sql = "INSERT INTO users(email, password) VALUES (?, ?)"
    db.query(sql, [email, hashedpassword], callback)
}
export const findUserbyEmail = (email, callback) => {
    const sql = "SELECT * FROM users where email = ?"
    db.query(sql, [email], callback)
}