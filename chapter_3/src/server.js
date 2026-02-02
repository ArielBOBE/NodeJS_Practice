import express from 'express'
import path, {dirname} from 'path'
import {fileURLToPath} from 'url'
import authRoutes from './routes/authRoutes.js'
import todoRoutes from './routes/todoRoutes.js'
import authMiddleware from './middleware/authMiddleware.js'

const app = express()
const PORT = process.env.PORT || 5000

// Get the file path from the url of the current module
const __filename = fileURLToPath(import.meta.url)
// Get the directory name from the file path --> isolates the project dir 
const __dirname = dirname(__filename)

// Serves the html file from the /public directory
// Tells express to serve all files from the public folder as static assets/files. Any requests for the css fiels will be resolved to the public directory

app.use(express.static(path.join(__dirname, '../public')))
app.use(express.json())

// Serving up the HTML file from the /public directory
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
})


// Routes
app.use('/auth', authRoutes)

app.use('/todos', authMiddleware, todoRoutes)

app.listen(PORT, () => {
    console.log(`Server has started at port: ${PORT}`)
})