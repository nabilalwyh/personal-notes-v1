import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getNote, unarchiveNote, deleteNote, archiveNote } from "../utils/local-data";
import { showFormattedDate } from "../utils/index";

function NotesPage() {
  const { id } = useParams(); 
  const navigate = useNavigate(); 
  const note = getNote(id); 

  if (!note) {
    return (
      <div className="detail-page">
        <h2>Catatan tidak ditemukan</h2>
        <button onClick={() => navigate("/")}>Kembali</button>
      </div>
    );
  }

  const { title, body, createdAt, archived } = note;

  const onDeleteHandler = () => {
    deleteNote(id);
    navigate("/"); // balik ke halaman utama setelah hapus
  };

  const onArchiveHandler = () => {
    if (archived) {
      unarchiveNote(id); // aktifkan kembali note
    } else {
      archiveNote(id); // arsipkan note
    }
    navigate("/"); 
  };

  return (
    <div className="detail-page">
      <h1 className="detail-page__title">{title}</h1>
      <p className="detail-page__createdAt">{showFormattedDate(createdAt)}</p>
      <div className="detail-page__body">{body}</div>

      {/* Floating Action Button */}
      <div className="detail-page__action">
        {/* Tombol Hapus */}
        <button
          className="action"
          type="button"
          title="Hapus Catatan"
          onClick={onDeleteHandler}
        >
          <img src="/images/trash.png" alt="Hapus" width="24" height="24" />
        </button>

        {/* Tombol Arsip / Aktifkan */}
        <button
          className="action"
          type="button"
          title={archived ? "Aktifkan Catatan" : "Arsipkan Catatan"}
          onClick={onArchiveHandler}
        >
          <img
            src={archived ? "/images/unarchive.png" : "/images/archive.png"}
            alt={archived ? "Aktifkan" : "Arsipkan"}
            width="24"
            height="24"
          />
        </button>
      </div>
    </div>
  );
}

export default NotesPage;
