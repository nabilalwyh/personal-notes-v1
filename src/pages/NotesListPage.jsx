import React from "react";
import { Link } from "react-router-dom";
import NotesList from "../components/NotesList";
import { getActiveNotes } from "../utils/local-data";

class NotesListPage extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      notes: [],
      searchValue: "",
    };

    this.onSearchHandler = this.onSearchHandler.bind(this);
  }

  componentDidMount() {
    this.setState({ notes: getActiveNotes() });
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.notes.length !== getActiveNotes().length) {
      this.setState({ notes: getActiveNotes() });
    }
  }

  onSearchHandler(event) {
    this.setState({ searchValue: event.target.value });
  }

  render() {
    const filteredNotes = this.state.notes.filter((note) =>
      note.title.toLowerCase().includes(this.state.searchValue.toLowerCase())
    );

    return (
      <>
        <div className="note-app__body">
          <h2>Catatan Aktif</h2>

          {/* Search bar */}
          <div className="search-bar">
            <input
              type="text"
              placeholder="Cari catatan..."
              value={this.state.searchValue}
              onChange={this.onSearchHandler}
            />
          </div>

          {filteredNotes.length > 0 ? (
            <NotesList
              notes={filteredNotes}
              onDelete={this.onDeleteHandler}
              onArchive={this.onArchiveHandler}
            />
          ) : (
            <div className="notes-list-empty">
              <p>Tidak ada catatan aktif</p>
            </div>
          )}
        </div>

        {/* Floating Add Button */}
        <div className="homepage__action">
          <Link to="/add">
            <button className="action" type="button" title="Tambah Catatan">
              +
            </button>
          </Link>
        </div>
      </>
    );
  }
}

export default NotesListPage;
