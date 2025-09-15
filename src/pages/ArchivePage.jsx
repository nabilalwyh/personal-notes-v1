import React from "react";
import NotesList from "../components/NotesList";
import { getArchivedNotes } from "../utils/local-data";

class ArchivePage extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      notes: getArchivedNotes(),
      searchValue: "",
    };

    this.onSearchHandler = this.onSearchHandler.bind(this);
  }

  onSearchHandler(event) {
    this.setState({ searchValue: event.target.value });
  }

  onArchiveHandler = (id) => {
    unarchiveNote(id); 
    this.setState({ notes: getArchivedNotes() }); 
  };

  render() {
    const filteredNotes = this.state.notes.filter((note) =>
      note.title.toLowerCase().includes(this.state.searchValue.toLowerCase())
    );

    return (
      <div>
        {/* Konten utama */}
        <main className="note-app__body">
          <h2>Arsip</h2>

          {/* Search bar */}
          <div className="search-bar">
            <input
              type="text"
              placeholder="Cari catatan arsip..."
              value={this.state.searchValue}
              onChange={this.onSearchHandler}
            />
          </div>

          {filteredNotes.length > 0 ? (
            <NotesList notes={filteredNotes} />
          ) : (
            <div className="notes-list-empty">
              <p>Tidak ada arsip catatan</p>
            </div>
          )}
        </main>
      </div>
    );
  }
}

export default ArchivePage;
