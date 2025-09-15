import React from "react";
import PropTypes from "prop-types";
import NotesItemBody from "./NotesItemBody";

function NotesItem({
  id,
  title,
  body,
  createdAt,
}) {
  return (
    <div className="note-item">
      <NotesItemBody id={id} title={title} body={body} createdAt={createdAt} />
    </div>
  );
}

NotesItem.propTypes = {
  title: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
  createdAt: PropTypes.string.isRequired,
};

export default NotesItem;
