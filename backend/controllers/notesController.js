const notesStore = require("../data/notesStore");

exports.getAllNotes = (req, res) => {
  const notes = notesStore.getAll();
  res.status(200).json({ success: true, notes });
};

exports.getNoteById = (req, res) => {
  const note = notesStore.getById(req.params.id);
  if (!note) {
    return res.status(404).json({ success: false, message: "Note not found" });
  }
  res.status(200).json({ success: true, note });
};

exports.createNote = (req, res) => {
  const { title, content } = req.body;

  if (!title || typeof title !== "string" || title.trim() === "") {
    return res
      .status(400)
      .json({ success: false, message: "Invalid note title" });
  }

  const note = notesStore.create({ title, content });
  res.status(201).json({ success: true, note });
};

exports.updateNote = (req, res) => {
  const { title, content } = req.body;
  const note = notesStore.update(req.params.id, { title, content });
  if (!note) {
    return res.status(404).json({ success: false, message: "Note not found" });
  }
  res.status(200).json({ success: true, note });
};

exports.deleteNote = (req, res) => {
  const isDeleted = notesStore.remove(req.params.id);
  if (!isDeleted) {
    return res.status(404).json({ success: false, message: "Note not found" });
  }
  res.status(200).json({ success: true, message: "Note deleted" });
};
