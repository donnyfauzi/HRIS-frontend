import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";

import DashboardLayout from "./layouts/DashboardLayout.jsx";
import AdminLayout from "./layouts/AdminLayout.jsx";
import Biodata from "./pages/Biodata.jsx";
import Pendidikan from "./pages/Pendidikan.jsx";
import Pelatihan from "./pages/Pelatihan.jsx";
import Pekerjaan from "./pages/Pekerjaan.jsx";
import AdminCandidates from "./pages/admin/AdminCandidates.jsx";
import AdminCandidateDetail from "./pages/admin/AdminCandidateDetail.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Navigate to="biodata" replace />} />

          <Route path="biodata" element={<Biodata />} />
          <Route path="pendidikan" element={<Pendidikan />} />
          <Route path="pelatihan" element={<Pelatihan />} />
          <Route path="pekerjaan" element={<Pekerjaan />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="candidates" replace />} />
          <Route path="candidates" element={<AdminCandidates />} />
          <Route path="candidates/:id" element={<AdminCandidateDetail />} />
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
