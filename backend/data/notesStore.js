const { v4: uuidv4 } = require("uuid");

let notes = [];

const getAll = () => {
  return notes;
};

const getById = (id) => {
  return notes.find((note) => note.id === id);
};

const create = ({ title, content }) => {
  const now = new Date().toISOString();
  const newNote = {
    id: uuidv4(),
    title,
    content,
    createdAt: now,
    updatedAt: now,
  };
  notes.push(newNote);
  return newNote;
};

const update = (id, { title, content }) => {
  const note = getById(id);
  if (!note) return null;
  if (title !== undefined) note.title = title;
  if (content !== undefined) note.content = content;
  note.updatedAt = new Date().toISOString();
  return note;
};

const remove = (id) => {
  const index = notes.findIndex((note) => note.id === id);
  if (index === -1) return false;
  notes.splice(index, 1);
  return true;
};

module.exports = { getAll, getById, create, update, remove };
