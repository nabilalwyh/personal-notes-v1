import React from "react";
import PropTypes from "prop-types";

class NotesInputForm extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      title: "",
      body: "",
      maxChar: 50,
    };

    this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
    this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
    this.onSubmitChangeEventHandler =
      this.onSubmitChangeEventHandler.bind(this);
  }

  onTitleChangeEventHandler(event) {
    const limitChar = this.state.maxChar;
    const char = event.target.value.length;
    if (char <= limitChar) {
      this.setState(() => {
        return {
          title: event.target.value,
        };
      });
    }
  }

  onBodyChangeEventHandler(event) {
    this.setState(() => {
      return {
        body: event.target.value,
      };
    });
  }

  onSubmitChangeEventHandler(event) {
    event.preventDefault();

    const newNote = {
      id: "notes-" + +new Date(), 
      title: this.state.title,
      body: this.state.body,
      archived: false,
      createdAt: new Date().toISOString(),
    };

    this.props.addNote(newNote);

    this.setState({
      title: "",
      body: "",
    });
  }

  render() {
    return (
      <form className="note-input" onSubmit={this.onSubmitChangeEventHandler}>
        <input
          type="text"
          className="add-new-page__input__title"
          placeholder="Input judul catatan..."
          value={this.state.title}
          onChange={this.onTitleChangeEventHandler}
        />
        <textarea
          className="add-new-page__input__body"
          placeholder="Tulis catatanmu di sini..."
          value={this.state.body}
          onChange={this.onBodyChangeEventHandler}
        ></textarea>

        <div className="add-new-page__action">
          <button className="action" type="submit" title="Tambah Catatan">
            ✓
          </button>
        </div>
      </form>
    );
  }
}

NotesInputForm.propTypes = {
  addNote: PropTypes.func.isRequired,
};

export default NotesInputForm;
