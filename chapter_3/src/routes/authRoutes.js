import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import db from '../db.js'

const router = express.Router()

// register a new user endpoint /auth/register
router.post('/register', (req, res) => {
    const {username, password} = req.body
    // save the username and an irrevetsibly encrypted password
    // save test@gmail.com | asdasdadgag..asda..asds..sdsd.sdsds.sd

    // encrypt the password
    const hashedPassword = bcrypt.hashSync(password, 8)

    // save the new user and hashed password to the db
    try {
        // prepare allows us to inject values into SQL queries 
        const insertUser = db.prepare(`INSERT INTO users (username, password)
            VALUES (?, ?)`)
        const result = insertUser.run(username, hashedPassword)

        // create their first todo for them
        const defaultTodo = `Hello :) Add your first todo!`
        const insertTodo = db.prepare(`INSERT INTO todos (user_id, task)
            VALUES (?, ?)`)
        insertTodo.run(result.lastInsertRowid, defaultTodo)

        // create a token
        const token = jwt.sign({id: result.lastInsertRowid}, process.env.JWT_SECRET, {expiresIn: '24h'})
        res.json({token})
    } catch (err) {
        console.log(err.message)
        res.sendStatus(503) // server is broken 
    }
})

router.post('/login', (req, res) => {
    // get their email, and we look up the password associated with that email in the database
    // we get it back encrypted; cannot compare it to string from request
    // one way encrypt the input again and then match it to the database

    const {username, password} = req.body

    // database actions
    try{
        const getUser = db.prepare('SELECT * FROM users WHERE username = ?')
        const user = getUser.get(username)

        // guard clause 1: username, filter out non-existing users
        if (!user) {return res.status(404).send({message:"User not found"})}

        const passwordIsValid = bcrypt.compareSync(password, user.password)
        // guard clause 2: password, non-matching password 
        if (!passwordIsValid) {return res.status(401).send({message:"Invalid password"})}
        
        // then we have a successful authentication
        const token = jwt.sign({id: user.id}, process.env.JWT_SECRET, {expiresIn: '24h'})

        res.json({token})
    } catch(err) {
        console.log(err.message)
        res.sendStatus(503)
    }
    
}) 


export default router