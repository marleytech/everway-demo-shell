import { Navigate, Route, Routes } from "react-router-dom";
import AppShell from "./components/AppShell.jsx";
import RequireAuth from "./components/RequireAuth.jsx";
import SpacesPage from "./pages/SpacesPage.jsx";
import GenericPage from "./pages/GenericPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route
        element={
          <RequireAuth>
            <AppShell />
          </RequireAuth>
        }
      >
        <Route path="/" element={<Navigate to="/spaces" replace />} />
        <Route path="/spaces" element={<SpacesPage />} />
        <Route
          path="/assignments"
          element={<GenericPage title="Assignments" icon="bi-journal-text" />}
        />
        <Route
          path="/submitted"
          element={<GenericPage title="Submitted Assignments" icon="bi-inbox" />}
        />
        <Route
          path="/archived"
          element={<GenericPage title="Archived" icon="bi-archive" />}
        />
      </Route>

      <Route path="*" element={<Navigate to="/spaces" replace />} />
    </Routes>
  );
}
