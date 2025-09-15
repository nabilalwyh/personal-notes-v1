import React from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navigation from "./components/Navigation";
import NotesListPage from "./pages/NotesListPage";
import AddNotesPage from "./pages/AddNotePage";
import ArchivePage from "./pages/ArchivePage";
import NotesPage from "./pages/NotesPage";
import NotFoundPage from "./pages/NotFoundPage";
import Footer from "./components/Footer";

function App() {
  const location = useLocation();

  const showFooterOn = ["/", "/archives"];
  const shouldShowFooter = showFooterOn.includes(location.pathname);

  return (
    <div className="app-container">
      <header className="header">
        <h1>NotesToNoted</h1>
        <Navigation />
      </header>

      <main>
        <Routes>
          <Route path="/" element={<NotesListPage />} />
          <Route path="/add" element={<AddNotesPage />} />
          <Route path="/archives" element={<ArchivePage />} />
          <Route path="/notes/:id" element={<NotesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {/* Footer hanya muncul di "/" dan "/archives" */}
      {shouldShowFooter && <Footer />}
    </div>
  );
}

export default App;
