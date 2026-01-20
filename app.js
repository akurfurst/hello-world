//import the express module
import express from 'express';

//define a port number where the server will listen
const PORT = 3000;

//create an express application
const app = express();

//define root path
app.get('/', (req, res) =>{
    //send message to the client
    res.send('Hello World!');
})

//start the server
app.listen(PORT, () =>{
    console.log(`Server is running at http://localhost:${PORT}`)
})