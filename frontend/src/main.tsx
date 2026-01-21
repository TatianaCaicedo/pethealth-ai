import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./pages/App.tsx";           // Login
import Register from "./pages/Register.tsx";     // Registro
import Dashboard from "./pages/Dashboard.tsx";   // Dashboard
import Vacunas from "./pages/Vacunas.tsx";   // 
import Enfermedades from "./pages/Enfermedades.tsx";   // 
import Tratamientos from "./pages/Tratamientos.tsx";   // 
import SugerenciasIA from "./pages/SugerenciasIA.tsx";
import Mascotas from "./pages/Mascotas.tsx";


import "./index.css";


createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Página de inicio = Login */}
        <Route path="/" element={<App />} />

        {/* Página de registro */}
        <Route path="/register" element={<Register />} />

        <Route path="/mascotas" element={<Mascotas />} />

        {/* Dashboard - Historial Médico */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Modulo Vacunas y Desparasitaciones */}
        <Route path="/dashboard/vacunas" element={<Vacunas />} />

        {/* Modulo Enfermedades cronicas */}
        <Route path="/dashboard/enfermedades" element={<Enfermedades />} />

        {/* Modulo Tratamientos y medicamentos */}
        <Route path="/dashboard/tratamientos" element={<Tratamientos />} />
        <Route path="/dashboard/tratamientos/sugerencias" element={<SugerenciasIA />} />

      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

  