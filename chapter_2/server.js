// The address of this server connected to the network is: http://localhost:8383
// URL -> https://localhost:8383
// IP -> 127.0.0.1:8383
const express = require('express')
const app = express() // ip -> address of the device
const PORT = 8383  // port -> location within that device

// ENDPOINT - HTTP VERBS && Routes (or paths)
let data = ['james']

// Middleware
app.use(express.json())

// Website endpoints (these endpoints are for sending back HTML and they typicaly come when a user enters a url in a browser)
app.get('/', (req, res) => { // get(ROUTE, callback)  
    // this is endpoint number 1 - / 
    console.log("User requested the home page website")
    res.send(
        `
        <body
        style="background:pink;
        color:blue;">
        <h1>DATA:</h1>
            <p>
                ${JSON.stringify(data)}
            </p>
            <a href="/dashboard">Dashboard</a>
        </body>
        <script>console.log("This is my script")</script>
        `
    )
}) 

app.get('/dashboard', (req, res) => {
    console.log('At dashboard', req.method)
    res.send(`
        <body>
        <h1>This is the a dashboard</h1>
        <a href="/">home</a>
        </body>
        `
    )
})

// API endpoints (what happens when you submit requests)
app.get('/api/data', (req, res) => {
    console.log("This one is for data")
    res.status(599).send(data)
})

app.post('/api/data', (req, res) => {
    // create a new user (for example when they click sign up)

    // user clicks the sign up button after entering their credentials, and their browser is wired up tosend a network request to the server to handle that action
    const newEntry = req.body
    
    // add data, add newEntry at name field --> database functions 
    data.push(newEntry.name)

    res.sendStatus(201)
})

app.delete('/api/data', (req, res) => {
    data.pop()
    console.log('We deleted the element off the end of the array')

    res.sendStatus(203)
})

// listen to incoming requests to this IP address at PORT
app.listen(PORT, () => console.log(`Server has started on: ${PORT}`)) 