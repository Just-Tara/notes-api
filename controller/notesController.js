const fs = require('fs');
const path = require('path')

const dataPath = path.join(__dirname, '../data.json');

const getNotes = () => JSON.parse(fs.readFileSync(dataPath, 'utf-8'))
const saveNotes = (notes) => fs.writeFileSync(dataPath, JSON.stringify(notes, null, 2))

const getAllNotes = (req, res) => {
    const notes = getNotes()
    res.json(notes)
};

const getNote = (req, res) => {
    const notes = getNotes()
    const note = notes.find(n => n.id === Number(req.params.id))
    if (!note) return res.status(404).json({"message": "Note not found"});
    res.json(note);
}

const createNote = (req, res) => {
    const notes = getNotes()
    const newNote = { id: Date.now(), ...req.body}
    notes.push(newNote);
    saveNotes(notes);   
    res.status(201).json(newNote)
}

const updateNote = (req, res) => {
    const notes = getNotes()
    const index = notes.findIndex(n => n.id === Number(req.params.id))
    if (index === -1) return res.status(404).json({"message": "Note not found"});
    notes[index] = {...notes[index], ...req.body }
    saveNotes(notes);
    res.json(notes[index])
}

const deleteNote = (req, res) => {
    let notes = getNotes()
    notes = notes.filter(n => n.id !== Number(req.params.id))
    saveNotes(notes)
    res.json({"message": "Note deleted"});
}


module.exports = {
    getAllNotes, 
    getNote, 
    createNote, 
    updateNote, 
    deleteNote
};