const express = require('express');
const app = express()
const notesRouter = require("./routes/notes");
const errorHandler = require('./middleware/errorHandler')
const PORT = process.env.PORT || 3000


app.use(express.json())

app.use('/notes', notesRouter)

app.all('*splat', (req, res) => {

     res.status(404);
    if (req.accepts('json')) {
        res.json({ "error": "404 Not Found" });
    } else {
        res.type('txt').send("404 Not Found");
    }   
})
app.use(errorHandler);


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));