import { useState } from "react";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  ArrowLeft,
  User,
  ChevronDown,
  Plus,
  List,
  Pill,
  Brain,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

type ViewMode = "list" | "form" | "history";

interface Medicamento {
  id: number;
  nombre: string;
  dosis: string;
  frecuencia: string;
  fechaInicio: string;
  fechaFin: string;
}

interface Tratamiento {
  id: number;
  nombre: string;
  motivo: string;
  fechaInicio: string;
  fechaFin: string;
  medicamentos: Medicamento[];
  notas: string;
  estado: "Activo" | "Finalizado";
  veterinario: string;
}

export default function Tratamientos() {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>("form");
  const [activeButton, setActiveButton] = useState<string>("form");
  const [tratamientos, setTratamientos] = useState<Tratamiento[]>([]);
  const [nuevoTratamiento, setNuevoTratamiento] = useState<Tratamiento>({
    id: 0,
    nombre: "",
    motivo: "",
    fechaInicio: "",
    fechaFin: "",
    medicamentos: [],
    notas: "",
    estado: "Activo",
    veterinario: "",
  });
  const [nuevoMedicamento, setNuevoMedicamento] = useState<Medicamento>({
    id: 0,
    nombre: "",
    dosis: "",
    frecuencia: "",
    fechaInicio: "",
    fechaFin: "",
  });

  const navigate = useNavigate();

  const agregarMedicamento = () => {
    if (!nuevoMedicamento.nombre) return;
    setNuevoTratamiento({
      ...nuevoTratamiento,
      medicamentos: [
        ...nuevoTratamiento.medicamentos,
        { ...nuevoMedicamento, id: Date.now() },
      ],
    });
    setNuevoMedicamento({
      id: 0,
      nombre: "",
      dosis: "",
      frecuencia: "",
      fechaInicio: "",
      fechaFin: "",
    });
  };

  const guardarTratamiento = () => {
    const nuevo = { ...nuevoTratamiento, id: Date.now() };
    setTratamientos([...tratamientos, nuevo]);
    setNuevoTratamiento({
      id: 0,
      nombre: "",
      motivo: "",
      fechaInicio: "",
      fechaFin: "",
      medicamentos: [],
      notas: "",
      estado: "Activo",
      veterinario: "",
    });
    setViewMode("history");
    setActiveButton("history");
  };

  const getEstadoColor = (estado: "Activo" | "Finalizado") =>
    estado === "Activo"
      ? { bg: "#4CAF5020", text: "#4CAF50" }
      : { bg: "#F4433620", text: "#F44336" };

  return (
    <div style={{ minHeight: "100vh", background: "#0f1729", padding: "2rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "2rem" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Button
              onClick={() => navigate("/dashboard")}
              style={{
                background: "transparent",
                border: "1px solid #2d3f5f",
                color: "#e8edf5",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                cursor: "pointer",
              }}
            >
              <ArrowLeft className="w-4 h-4" />
              Volver
            </Button>

            <div style={{ position: "relative" }}>
              <div
                onClick={() => setShowUserMenu(!showUserMenu)}
                style={{
                  background: "#1e2d3f",
                  padding: "0.5rem 1rem",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  border: "1px solid #2d3f5f",
                  cursor: "pointer",
                }}
              >
                <User className="w-4 h-4" style={{ color: "#FF9800" }} />
                <span style={{ color: "#e8edf5", fontWeight: "500" }}>admin</span>
                <ChevronDown className="w-4 h-4" style={{ color: "#8b95a8" }} />
              </div>

              {showUserMenu && (
                <div
                  style={{
                    position: "absolute",
                    top: "100%",
                    right: 0,
                    marginTop: "0.5rem",
                    background: "#1e2d3f",
                    border: "1px solid #2d3f5f",
                    borderRadius: "8px",
                    padding: "0.5rem",
                    minWidth: "150px",
                    zIndex: 50,
                  }}
                >
                  <button
                    onClick={() => navigate("/")}
                    style={{
                      width: "100%",
                      padding: "0.5rem 1rem",
                      color: "#e8edf5",
                      background: "transparent",
                      border: "none",
                      textAlign: "left",
                      cursor: "pointer",
                      borderRadius: "4px",
                    }}
                  >
                    Cerrar sesión
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Título */}
          <div style={{ marginTop: "2rem", textAlign: "center" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "1rem",
                marginBottom: "1rem",
              }}
            >
              <Pill style={{ width: "48px", height: "48px", color: "#FF9800" }} />
              <h1
                style={{
                  fontSize: "2.5rem",
                  fontWeight: "bold",
                  color: "#e8edf5",
                }}
              >
                Tratamientos y Medicamentos
              </h1>
            </div>
            <p style={{ color: "#8b95a8", fontSize: "1.1rem" }}>
              Gestiona y registra los tratamientos médicos de tu mascota
            </p>
          </div>
        </div>

        {/* Botones principales */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1rem",
            marginBottom: "2rem",
          }}
        >
          <Button
            onClick={() => {
              setViewMode("form");
              setActiveButton("form");
            }}
            style={{
              background: activeButton === "form" ? "#FF9800" : "#1e2d3f",
              color: "white",
              padding: "1rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
            }}
          >
            <Plus /> Registrar Tratamiento
          </Button>

          <Button
            onClick={() => {
              setViewMode("history");
              setActiveButton("history");
            }}
            style={{
              background: activeButton === "history" ? "#FF9800" : "#1e2d3f",
              color: "white",
              padding: "1rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
            }}
          >
            <List /> Historial
          </Button>

          <Button
            onClick={() => navigate("/dashboard/tratamientos/sugerencias")}
            style={{
              background: activeButton === "ia" ? "#FF9800" : "#1e2d3f",
              color: "white",
              padding: "1rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
            }}
          >
            <Brain /> Sugerencias IA
          </Button>
        </div>

        {/* Formulario */}
        {viewMode === "form" && (
          <Card style={{ background: "#1e2d3f", borderColor: "#2d3f5f" }}>
            <CardHeader>
              <h3
                style={{
                  color: "#e8edf5",
                  fontSize: "1.5rem",
                  fontWeight: "600",
                }}
              >
                Registrar nuevo tratamiento
              </h3>
            </CardHeader>
            <CardContent>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                  gap: "1.5rem",
                }}
              >
                <div>
                  <Label style={{ color: "#e8edf5", marginBottom: "0.5rem", display: "block" }}>
                    Nombre del tratamiento
                  </Label>
                  <Input
                    style={{
                      background: "#141d2e",
                      borderColor: "#2d3f5f",
                      color: "#e8edf5",
                    }}
                  />
                </div>

                <div>
                  <Label style={{ color: "#e8edf5", marginBottom: "0.5rem", display: "block" }}>
                    Motivo o enfermedad relacionada
                  </Label>
                  <Input
                    style={{
                      background: "#141d2e",
                      borderColor: "#2d3f5f",
                      color: "#e8edf5",
                    }}
                  />
                </div>

                <div>
                  <Label style={{ color: "#e8edf5", marginBottom: "0.5rem", display: "block" }}>
                    Fecha inicio
                  </Label>
                  <Input type="date" style={{ background: "#141d2e", borderColor: "#2d3f5f", color: "#e8edf5" }} />
                </div>

                <div>
                  <Label style={{ color: "#e8edf5", marginBottom: "0.5rem", display: "block" }}>
                    Fecha fin
                  </Label>
                  <Input type="date" style={{ background: "#141d2e", borderColor: "#2d3f5f", color: "#e8edf5" }} />
                </div>

                <div style={{ gridColumn: "1 / -1" }}>
                  <Label style={{ color: "#e8edf5", marginBottom: "0.5rem", display: "block" }}>
                    Notas del veterinario
                  </Label>
                  <textarea
                    style={{
                      width: "100%",
                      padding: "0.75rem",
                      background: "#141d2e",
                      border: "1px solid #2d3f5f",
                      borderRadius: "8px",
                      color: "#e8edf5",
                      minHeight: "100px",
                    }}
                  />
                </div>
              </div>

              {/* Medicamentos recetados */}
              <h4 style={{ color: "#FF9800", marginTop: "2rem", marginBottom: "1rem" }}>
                Medicamentos recetados
              </h4>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                  gap: "1rem",
                }}
              >
                <Input placeholder="Nombre" style={{ background: "#141d2e", borderColor: "#2d3f5f", color: "#e8edf5" }} />
                <Input placeholder="Dosis" style={{ background: "#141d2e", borderColor: "#2d3f5f", color: "#e8edf5" }} />
                <Input placeholder="Frecuencia" style={{ background: "#141d2e", borderColor: "#2d3f5f", color: "#e8edf5" }} />
                <Input type="date" placeholder="Inicio" style={{ background: "#141d2e", borderColor: "#2d3f5f", color: "#e8edf5" }} />
                <Input type="date" placeholder="Fin" style={{ background: "#141d2e", borderColor: "#2d3f5f", color: "#e8edf5" }} />
              </div>

              <div style={{ marginTop: "1rem" }}>
                <Button style={{ background: "#FF9800", color: "white" }}>
                  <Plus /> Agregar medicamento
                </Button>
              </div>

              <div
                style={{
                  marginTop: "1.5rem",
                  display: "flex",
                  gap: "1rem",
                  justifyContent: "flex-end",
                }}
              >
                <Button
                  style={{
                    background: "transparent",
                    border: "1px solid #2d3f5f",
                    color: "#e8edf5",
                    padding: "0.75rem 2rem",
                  }}
                >
                  Cancelar
                </Button>
                <Button
                  style={{
                    background: "#FF9800",
                    color: "white",
                    padding: "0.75rem 2rem",
                    border: "none",
                  }}
                >
                  Guardar tratamiento
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Historial */}
        {viewMode === "history" && (
          <div>
            <h2 style={{ color: "#e8edf5", fontSize: "1.5rem", fontWeight: "600", marginBottom: "1rem" }}>
              Historial de tratamientos
            </h2>

            {[ 
              {
                id: 1,
                nombre: "Terapia antibiótica",
                motivo: "Otitis bacteriana",
                fechaInicio: "2024-09-10",
                fechaFin: "2024-09-17",
                estado: "Finalizado",
                veterinario: "Dra. Martínez",
                medicamento: "Amoxicilina – 250 mg (Cada 12 horas)",
              },
              {
                id: 2,
                nombre: "Tratamiento antiinflamatorio",
                motivo: "Dolor articular",
                fechaInicio: "2025-01-03",
                fechaFin: "2025-01-10",
                estado: "Activo",
                veterinario: "Dr. López",
                medicamento: "Carprofeno – 25 mg (Cada 24 horas)",
              },
            ].map((t) => {
              const estadoColor =
                t.estado === "Activo"
                  ? { bg: "#4CAF5020", text: "#4CAF50" }
                  : { bg: "#F4433620", text: "#F44336" };

              return (
                <Card key={t.id} style={{ background: "#1e2d3f", borderColor: "#2d3f5f", marginBottom: "1rem" }}>
                  <CardContent style={{ padding: "1.5rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <div>
                        <h3 style={{ color: "#e8edf5", fontSize: "1.2rem", fontWeight: "600" }}>
                          {t.nombre}
                        </h3>
                        <p style={{ color: "#8b95a8" }}>Motivo: {t.motivo}</p>
                        <p style={{ color: "#8b95a8" }}>
                          Fechas: {t.fechaInicio} – {t.fechaFin}
                        </p>
                        <p style={{ color: "#8b95a8" }}>Veterinario: {t.veterinario}</p>
                        <p style={{ color: "#e8edf5", marginTop: "0.5rem" }}>
                          <Pill style={{ width: "16px", height: "16px", color: "#FF9800", display: "inline", marginRight: "6px" }} />
                          {t.medicamento}
                        </p>
                      </div>
                      <span
                        style={{
                          background: estadoColor.bg,
                          color: estadoColor.text,
                          padding: "0.3rem 0.8rem",
                          borderRadius: "5px",
                          height: "fit-content",
                          fontWeight: "500",
                        }}
                      >
                        {t.estado}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}


