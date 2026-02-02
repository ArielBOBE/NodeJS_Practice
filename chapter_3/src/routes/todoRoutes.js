import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import db from '../db.js'

const router = express.Router()

// get all todos for logged-in uesr
router.get('/', (req, res) => {
    const getTodos = db.prepare(`SELECT * FROM todos WHERE user_id = ?`)
    const todos = getTodos.all(req.userId)
    res.json(todos)
})  

// create new todo
router.post('/', (req, res) => {
    const {task} = req.body
    // prepare the query
    const newTodo = db.prepare(`INSERT INTO todos (user_id, task)
        VALUES (?, ?)`)
    
    // get user id from the middle ware, now in the request
    const result = newTodo.run(req.userId, task)

    res.status(201).json({id: result.lastInsertRowID, task, completed: 0})
})

// update todo 
router.put('/:id', (req, res) => {
    const {completed} = req.body
    const {id} = req.params
    const {page} = req.query

    const getId = db.prepare(`UPDATE todos SET completed = ? WHERE id = ?`)

    const result = getId.run(completed, id)

    res.json({message: "Todo Completed"})
})

// delete a todo
router.delete('/:id', (req, res) => {
    const {id} = req.params
    const userId = req.userId
    const deleteTodo = db.prepare(`DELETE FROM todos WHERE id = ? AND user_id = ?`)
    deleteTodo.run(id, userId)

    res.send({message: "Deleted successful"})
})

export default router 