import React from "react";
import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="page-not-found">
      <h1>404</h1>
      <h2>Halaman Tidak Ditemukan</h2>
      <p>Maaf, halaman yang Anda cari tidak ada.</p>
      <Link to="/">
        <button className="back-button">Kembali ke Halaman Utama</button>
      </Link>
    </div>
  );
}

export default NotFoundPage;
