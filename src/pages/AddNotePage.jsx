import React from "react";
import NotesInputForm from "../components/NotesInputForm";
import { addNote } from "../utils/local-data";
import { useNavigate } from "react-router-dom";

function AddNotePage() {
  const navigate = useNavigate();

  function onAddNoteHandler(note) {
    addNote(note); 
    navigate("/"); 
  }

  return (
    <section className="add-new-page__input">
      <NotesInputForm addNote={onAddNoteHandler} />
    </section>
  );
}

export default AddNotePage;
