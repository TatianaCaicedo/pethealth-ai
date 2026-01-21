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
  Calendar,
  Edit,
  Syringe,
  Bell,
  Clock,
  Trash2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function VacunasModule() {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [activeTab, setActiveTab] = useState("registrar");
  const [showForm, setShowForm] = useState(false);
  const navigate = useNavigate();

  // Datos de ejemplo
  const vacunas = [
    {
      id: 1,
      tipo: "Vacuna",
      nombre: "Rabia",
      fecha: "2024-03-15",
      proximaDosis: "2025-03-15",
      veterinario: "Dr. García",
      observaciones: "Sin reacciones adversas",
    },
    {
      id: 2,
      tipo: "Desparasitación",
      nombre: "Drontal Plus",
      fecha: "2024-06-10",
      proximaDosis: "2024-09-10",
      veterinario: "Clínica VetCare",
      observaciones: "Aplicar con el estómago vacío",
    },
  ];

  const recordatoriosSimulados = [
    {
      id: 1,
      tipo: "Vacuna",
      nombre: "Refuerzo Rabia",
      fecha: "2025-03-15",
      hora: "09:00 AM",
      metodo: "WhatsApp",
      frecuencia: "Una vez",
    },
    {
      id: 2,
      tipo: "Desparasitación",
      nombre: "Drontal Plus",
      fecha: "2024-12-10",
      hora: "08:30 AM",
      metodo: "SMS",
      frecuencia: "Cada 3 meses",
    },
  ];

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
                <User className="w-4 h-4" style={{ color: "#4CAF50" }} />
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
              <Syringe style={{ width: "48px", height: "48px", color: "#4CAF50" }} />
              <h1
                style={{
                  fontSize: "2.5rem",
                  fontWeight: "bold",
                  color: "#e8edf5",
                }}
              >
                Vacunas y desparasitaciones
              </h1>
            </div>
            <p style={{ color: "#8b95a8", fontSize: "1.1rem" }}>
              Gestiona las vacunas, desparasitaciones y recordatorios de tu
              mascota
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
          {[
            { id: "registrar", label: "Registrar nueva", icon: <Plus /> },
            { id: "historial", label: "Ver historial", icon: <List /> },
            { id: "recordatorios", label: "Recordatorios", icon: <Calendar /> },
          ].map((btn) => (
            <Button
              key={btn.id}
              onClick={() => {
                setActiveTab(btn.id);
                setShowForm(false);
              }}
              style={{
                background:
                  activeTab === btn.id ? "#4CAF50" : "#1e2d3f",
                color: "#e8edf5",
                border: "1px solid #2d3f5f",
                padding: "1rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
                cursor: "pointer",
                transition: "0.3s",
              }}
            >
              {btn.icon}
              {btn.label}
            </Button>
          ))}
        </div>

        {/* TAB: REGISTRAR NUEVA */}
        {activeTab === "registrar" && (
          <Card
            style={{
              background: "#1e2d3f",
              borderColor: "#2d3f5f",
              marginBottom: "2rem",
            }}
          >
            <CardHeader>
              <h3
                style={{
                  color: "#e8edf5",
                  fontSize: "1.5rem",
                  fontWeight: "600",
                }}
              >
                Nueva vacuna o desparasitación
              </h3>
            </CardHeader>
            <CardContent>
              <form>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit, minmax(250px, 1fr))",
                    gap: "1.5rem",
                  }}
                >
                  <div>
                    <Label
                      style={{
                        color: "#e8edf5",
                        marginBottom: "0.5rem",
                        display: "block",
                      }}
                    >
                      Tipo
                    </Label>
                    <select
                      style={{
                        width: "100%",
                        padding: "0.75rem",
                        background: "#141d2e",
                        border: "1px solid #2d3f5f",
                        borderRadius: "8px",
                        color: "#e8edf5",
                      }}
                    >
                      <option>Vacuna</option>
                      <option>Desparasitación</option>
                    </select>
                  </div>

                  <div>
                    <Label
                      style={{
                        color: "#e8edf5",
                        marginBottom: "0.5rem",
                        display: "block",
                      }}
                    >
                      Nombre del producto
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
                    <Label
                      style={{
                        color: "#e8edf5",
                        marginBottom: "0.5rem",
                        display: "block",
                      }}
                    >
                      Fecha de aplicación
                    </Label>
                    <Input
                      type="date"
                      style={{
                        background: "#141d2e",
                        borderColor: "#2d3f5f",
                        color: "#e8edf5",
                      }}
                    />
                  </div>

                  <div>
                    <Label
                      style={{
                        color: "#e8edf5",
                        marginBottom: "0.5rem",
                        display: "block",
                      }}
                    >
                      Próxima dosis
                    </Label>
                    <Input
                      type="date"
                      style={{
                        background: "#141d2e",
                        borderColor: "#2d3f5f",
                        color: "#e8edf5",
                      }}
                    />
                  </div>

                  <div>
                    <Label
                      style={{
                        color: "#e8edf5",
                        marginBottom: "0.5rem",
                        display: "block",
                      }}
                    >
                      Veterinario / Clínica
                    </Label>
                    <Input
                      style={{
                        background: "#141d2e",
                        borderColor: "#2d3f5f",
                        color: "#e8edf5",
                      }}
                    />
                  </div>

                  <div style={{ gridColumn: "1 / -1" }}>
                    <Label
                      style={{
                        color: "#e8edf5",
                        marginBottom: "0.5rem",
                        display: "block",
                      }}
                    >
                      Observaciones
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

                <div
                  style={{
                    marginTop: "1.5rem",
                    display: "flex",
                    gap: "1rem",
                    justifyContent: "flex-end",
                  }}
                >
                  <Button
                    type="button"
                    style={{
                      background: "transparent",
                      border: "1px solid #2d3f5f",
                      color: "#e8edf5",
                      padding: "0.75rem 2rem",
                      cursor: "pointer",
                    }}
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    style={{
                      background: "#4CAF50",
                      color: "white",
                      padding: "0.75rem 2rem",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    Guardar
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* TAB: HISTORIAL */}
        {activeTab === "historial" && (
          <>
            <h2
              style={{
                color: "#e8edf5",
                fontSize: "1.5rem",
                fontWeight: "600",
                marginBottom: "1rem",
              }}
            >
              Historial completo ({vacunas.length} registros)
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {vacunas.map((v) => (
                <Card key={v.id} style={{ background: "#1e2d3f", borderColor: "#2d3f5f" }}>
                  <CardContent style={{ padding: "1.5rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <div>
                        <h3 style={{ color: "#e8edf5", fontSize: "1.25rem" }}>
                          {v.nombre}{" "}
                          <span
                            style={{
                              background: "#4CAF5020",
                              color: "#4CAF50",
                              padding: "0.25rem 0.75rem",
                              borderRadius: "4px",
                              fontSize: "0.85rem",
                            }}
                          >
                            {v.tipo}
                          </span>
                        </h3>
                        <p style={{ color: "#8b95a8", marginTop: "0.5rem" }}>
                          Veterinario: {v.veterinario}
                        </p>
                        <p style={{ color: "#8b95a8" }}>Fecha: {v.fecha}</p>
                        <p style={{ color: "#8b95a8" }}>
                          Próxima dosis: {v.proximaDosis}
                        </p>
                      </div>
                      <Edit style={{ color: "#8b95a8", cursor: "pointer" }} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}

        {/* TAB: RECORDATORIOS */}
        {activeTab === "recordatorios" && (
          <>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1rem",
              }}
            >
              <h2
                style={{
                  color: "#e8edf5",
                  fontSize: "1.5rem",
                  fontWeight: "600",
                }}
              >
                Recordatorios activos
              </h2>
              <Button
                onClick={() => setShowForm(!showForm)}
                style={{
                  background: "#4CAF50",
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <Plus className="w-4 h-4" /> Agregar recordatorio
              </Button>
            </div>

            {/* Formulario de registro de recordatorio */}
            {showForm && (
              <Card
                style={{
                  background: "#1e2d3f",
                  borderColor: "#2d3f5f",
                  marginBottom: "2rem",
                  padding: "1.5rem",
                }}
              >
                <CardContent>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                      gap: "1.5rem",
                      marginBottom: "1.5rem",
                    }}
                  >
                    {/* Tipo */}
                    <div>
                      <Label
                        style={{
                          color: "#e8edf5",
                          fontWeight: "500",
                          marginBottom: "0.6rem",
                          display: "block",
                          fontSize: "0.95rem",
                        }}
                      >
                        Tipo
                      </Label>
                      <select
                        style={{
                          width: "100%",
                          padding: "0.8rem",
                          background: "#141d2e",
                          border: "1px solid #2d3f5f",
                          borderRadius: "8px",
                          color: "#e8edf5",
                          fontSize: "0.95rem",
                        }}
                      >
                        <option>Vacuna</option>
                        <option>Desparasitación</option>
                        <option>Medicamento</option>
                        <option>Control veterinario</option>
                        <option>Otros</option>
                      </select>
                    </div>

                    {/* Nombre personalizado */}
                    <div>
                      <Label
                        style={{
                          color: "#e8edf5",
                          fontWeight: "500",
                          marginBottom: "0.6rem",
                          display: "block",
                          fontSize: "0.95rem",
                        }}
                      >
                        Nombre personalizado
                      </Label>
                      <Input
                        placeholder="Ej: Vacuna de refuerzo"
                        style={{
                          background: "#141d2e",
                          borderColor: "#2d3f5f",
                          color: "#e8edf5",
                          padding: "0.8rem",
                        }}
                      />
                    </div>

                    {/* Fecha */}
                    <div>
                      <Label
                        style={{
                          color: "#e8edf5",
                          fontWeight: "500",
                          marginBottom: "0.6rem",
                          display: "block",
                          fontSize: "0.95rem",
                        }}
                      >
                        Fecha
                      </Label>
                      <Input
                        type="date"
                        style={{
                          background: "#141d2e",
                          borderColor: "#2d3f5f",
                          color: "#e8edf5",
                          padding: "0.8rem",
                        }}
                      />
                    </div>

                    {/* Hora */}
                    <div>
                      <Label
                        style={{
                          color: "#e8edf5",
                          fontWeight: "500",
                          marginBottom: "0.6rem",
                          display: "block",
                          fontSize: "0.95rem",
                        }}
                      >
                        Hora
                      </Label>
                      <Input
                        type="time"
                        style={{
                          background: "#141d2e",
                          borderColor: "#2d3f5f",
                          color: "#e8edf5",
                          padding: "0.8rem",
                        }}
                      />
                    </div>

                    {/* Método */}
                    <div>
                      <Label
                        style={{
                          color: "#e8edf5",
                          fontWeight: "500",
                          marginBottom: "0.6rem",
                          display: "block",
                          fontSize: "0.95rem",
                        }}
                      >
                        Método
                      </Label>
                      <select
                        style={{
                          width: "100%",
                          padding: "0.8rem",
                          background: "#141d2e",
                          border: "1px solid #2d3f5f",
                          borderRadius: "8px",
                          color: "#e8edf5",
                          fontSize: "0.95rem",
                        }}
                      >
                        <option>WhatsApp</option>
                        <option>SMS</option>
                      </select>
                    </div>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      gap: "1rem",
                      marginTop: "1rem",
                    }}
                  >
                    <Button
                      onClick={() => setShowForm(false)}
                      style={{
                        background: "transparent",
                        border: "1px solid #2d3f5f",
                        color: "#e8edf5",
                        padding: "0.75rem 1.5rem",
                      }}
                    >
                      Cancelar
                    </Button>
                    <Button
                      style={{
                        background: "#4CAF50",
                        color: "white",
                        padding: "0.75rem 1.5rem",
                      }}
                    >
                      Guardar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}


            {/* Lista de recordatorios */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              {recordatoriosSimulados.map((r) => (
                <Card
                  key={r.id}
                  style={{
                    background: "#1e2d3f",
                    borderColor: "#2d3f5f",
                    padding: "1rem",
                  }}
                >
                  <CardContent
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div>
                      <h3 style={{ color: "#e8edf5", fontWeight: "600" }}>
                        {r.nombre}{" "}
                        <span
                          style={{
                            background: "#4CAF5020",
                            color: "#4CAF50",
                            padding: "0.25rem 0.75rem",
                            borderRadius: "4px",
                            fontSize: "0.85rem",
                          }}
                        >
                          {r.tipo}
                        </span>
                      </h3>
                      <p style={{ color: "#8b95a8", marginTop: "0.25rem" }}>
                        Fecha: {r.fecha} — Hora: {r.hora}
                      </p>
                      <p style={{ color: "#8b95a8" }}>
                        Envío por {r.metodo} | {r.frecuencia}
                      </p>
                    </div>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <Edit style={{ color: "#8b95a8", cursor: "pointer" }} />
                      <Trash2 style={{ color: "#f44336", cursor: "pointer" }} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

