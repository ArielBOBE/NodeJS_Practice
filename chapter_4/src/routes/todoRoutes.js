import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import prisma from '../prismaClient.js'

const router = express.Router()

// get all todos for logged-in uesr
router.get('/', async (req, res) => {
    const todos = await prisma.todo.findMany({
        where: {
            userId: req.userId
        }
    })

    res.json(todos)
})  

// create new todo
router.post('/', async (req, res) => {
    const {task} = req.body
    // prepare the query

    const todo = await prisma.todo.create({
        data: {
            task, 
            userId: req.userId
        }
    })

    res.status(201).json({id: todo.id, task, completed: 0})
})

// update todo 
router.put('/:id', async (req, res) => {
    const {completed} = req.body
    const {id} = req.params
    const {page} = req.query

    const updatedTodo = await prisma.todo.update({
        where: {
            id: parseInt(id),
            userId: req.userId
        },
        data: {
            completed: !!completed
        }
    })

    res.json(updatedTodo)
})

// delete a todo
router.delete('/:id', async (req, res) => {
    const {id} = req.params
    const userId = req.userId

    const deletedTodo = await prisma.todo.delete({
        where: {
            id: parseInt(id),
            userId
        }
    })

    res.send({message: "Deleted successful"})
})

export default router 