import React from "react";
import PropTypes from "prop-types";
import ArchiveButton from "./ArchiveButton";
import DeleteButton from "./DeleteButton";

function ActionButton({ id, onDelete, onArchive, archived }){
    return (
      <div className="detail-page__action">
        <DeleteButton id={id} onDelete={onDelete} />
        <ArchiveButton id={id} onArchive={onArchive} archived={archived} />
      </div>
    );
}

ActionButton.propTypes = {
  id: PropTypes.string.isRequired,
  archived: PropTypes.bool.isRequired,
  onDelete: PropTypes.func.isRequired,
  onArchive: PropTypes.func.isRequired,
};

export default ActionButton;