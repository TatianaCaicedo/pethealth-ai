import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import { useNavigate } from "react-router-dom";
import {
  Camera,
  PawPrint,
  MoreVertical,
  Edit,
  Trash2,
  ArrowLeft,
} from "lucide-react";

// 👇 Aquí agregas la interfaz
interface Mascota {
  id: number;
  nombre: string;
  especie: string;
  raza: string;
  edad: number;
  peso: number;
  sexo: string;
  foto?: string; // opcional
}

export default function Mascotas() {
  const usuarioActivo = localStorage.getItem("usuarioActivo") || "invitado";
  const [mascotas, setMascotas] = useState<Mascota[]>(() => {
  const datos = localStorage.getItem(`mascotas_${usuarioActivo}`);
  return datos ? JSON.parse(datos) : [];
});

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState<number | null>(null);
  const [nuevaMascota, setNuevaMascota] = useState<any>({
    nombre: "",
    especie: "",
    raza: "",   
    edad: "",
    peso: "",
    sexo: "",
    foto: "",
  });
  const [preview, setPreview] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
        setNuevaMascota({ ...nuevaMascota, foto: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGuardar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nuevaMascota.nombre || !nuevaMascota.especie || !nuevaMascota.raza) {
      alert("Por favor completa los campos obligatorios");
      return;
    }

    const nueva = { ...nuevaMascota, id: Date.now() };
    const actualizadas = [...mascotas, nueva];
    setMascotas(actualizadas);
    localStorage.setItem(`mascotas_${usuarioActivo}`, JSON.stringify(actualizadas));

    setNuevaMascota({
      nombre: "",
      especie: "",
      raza: "",
      edad: "",
      peso: "",
      sexo: "",
      foto: "",
    });
    setPreview(null);
    setMostrarFormulario(false);
    alert("🐾 Mascota registrada correctamente");
  };

  const handleEliminar = (id: number) => {
    if (confirm("¿Deseas eliminar esta mascota?")) {
      const filtradas = mascotas.filter((m) => m.id !== id);
      setMascotas(filtradas);
      localStorage.setItem(`mascotas_${usuarioActivo}`, JSON.stringify(filtradas));
    }
  };

  const handleEditar = (id: number) => {
    const mascota = mascotas.find((m) => m.id === id);
    if (mascota) {
      setNuevaMascota(mascota);
      setPreview(mascota?.foto || null);
      setMostrarFormulario(true);
    }
  };

  const handleSeleccionar = (m: any) => {
    localStorage.setItem("mascotaSeleccionada", JSON.stringify(m));
    navigate("/dashboard");
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0f1729", padding: "2rem" }}>
      <div style={{ maxWidth: "700px", margin: "0 auto" }}>
        {/* Botón volver */}
        <Button
          onClick={() => navigate("/")}
          style={{
            background: "transparent",
            border: "1px solid #2d3f5f",
            color: "#e8edf5",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            marginBottom: "1.5rem",
          }}
        >
          <ArrowLeft className="w-4 h-4" /> Cerrar sesión
        </Button>

        <h1
          style={{
            color: "#e8edf5",
            fontSize: "2rem",
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: "1rem",
          }}
        >
          Mis Mascotas
        </h1>

        {/* Sin mascotas */}
        {mascotas.length === 0 && !mostrarFormulario && (
          <div
            style={{
              textAlign: "center",
              color: "#8b95a8",
              marginTop: "3rem",
              marginBottom: "2rem",
            }}
          >
            <PawPrint size={50} style={{ color: "#4CAF50", marginBottom: "1rem" }} />
            <p>No hay mascotas registradas.</p>
            <Button
              onClick={() => setMostrarFormulario(true)}
              style={{
                background: "#4CAF50",
                color: "white",
                fontWeight: "500",
                padding: "0.75rem 1.5rem",
                marginTop: "1rem",
              }}
            >
              ➕ Registrar Mascota
            </Button>
          </div>
        )}

        {/* Formulario */}
        {mostrarFormulario && (
          <Card
            style={{
              background: "#1e2d3f",
              borderColor: "#2d3f5f",
              margin: "0 auto 2rem",
              maxWidth: "500px",
            }}
          >
            <CardHeader>
              <h2
                style={{
                  color: "#e8edf5",
                  fontSize: "1.2rem",
                  fontWeight: "600",
                  marginBottom: "0.5rem",
                  textAlign: "center",
                }}
              >
                Registrar nueva mascota
              </h2>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleGuardar} className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                  {[
                    { label: "Nombre*", field: "nombre", type: "text" },
                    { label: "Raza*", field: "raza", type: "text" },
                    { label: "Edad (años)", field: "edad", type: "number" },
                    { label: "Peso (kg)", field: "peso", type: "number" },
                  ].map((c) => (
                    <div key={c.field}>
                      <Label
                        style={{
                          color: "#e8edf5",
                          marginBottom: "0.3rem",
                          display: "block",
                        }}
                      >
                        {c.label}
                      </Label>
                      <Input
                        type={c.type}
                        value={nuevaMascota[c.field]}
                        onChange={(e) =>
                          setNuevaMascota({
                            ...nuevaMascota,
                            [c.field]: e.target.value,
                          })
                        }
                        style={{
                          background: "#141d2e",
                          borderColor: "#2d3f5f",
                          color: "#e8edf5",
                        }}
                        required={c.label.includes("*")}
                      />
                    </div>
                  ))}

                  {/* Especie */}
                  <div>
                    <Label
                      style={{
                        color: "#e8edf5",
                        marginBottom: "0.3rem",
                        display: "block",
                      }}
                    >
                      Especie*
                    </Label>
                    <select
                      value={nuevaMascota.especie}
                      onChange={(e) =>
                        setNuevaMascota({
                          ...nuevaMascota,
                          especie: e.target.value,
                        })
                      }
                      style={{
                        width: "100%",
                        background: "#141d2e",
                        borderColor: "#2d3f5f",
                        color: "#e8edf5",
                        padding: "0.5rem",
                        borderRadius: "6px",
                      }}
                      required
                    >
                      <option value="">Selecciona</option>
                      <option value="Perro">Perro</option>
                      <option value="Gato">Gato</option>
                    </select>
                  </div>

                  {/* Sexo */}
                  <div>
                    <Label
                      style={{
                        color: "#e8edf5",
                        marginBottom: "0.3rem",
                        display: "block",
                      }}
                    >
                      Sexo
                    </Label>
                    <select
                      value={nuevaMascota.sexo}
                      onChange={(e) =>
                        setNuevaMascota({
                          ...nuevaMascota,
                          sexo: e.target.value,
                        })
                      }
                      style={{
                        width: "100%",
                        background: "#141d2e",
                        borderColor: "#2d3f5f",
                        color: "#e8edf5",
                        padding: "0.5rem",
                        borderRadius: "6px",
                      }}
                    >
                      <option value="">Selecciona</option>
                      <option value="Macho">Macho</option>
                      <option value="Hembra">Hembra</option>
                    </select>
                  </div>
                </div>

                {/* Subir foto */}
                <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
                  <label
                    htmlFor="foto"
                    style={{
                      background: "#4CAF50",
                      color: "white",
                      padding: "0.75rem 1.25rem",
                      borderRadius: "8px",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      cursor: "pointer",
                    }}
                  >
                    <Camera size={18} /> Subir foto
                  </label>
                  <input
                    id="foto"
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={handleImageChange}
                  />
                  {preview && (
                    <div style={{ marginTop: "1rem" }}>
                      <img
                        src={preview}
                        alt="Vista previa"
                        style={{
                          width: "120px",
                          height: "120px",
                          objectFit: "cover",
                          borderRadius: "50%",
                          border: "2px solid #4CAF50",
                        }}
                      />
                    </div>
                  )}
                </div>

                <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
                  <Button
                    type="submit"
                    style={{
                      background: "#4CAF50",
                      color: "white",
                      fontWeight: "500",
                      padding: "0.75rem 2rem",
                    }}
                  >
                    Guardar Mascota
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Lista de mascotas */}
        {mascotas.length > 0 && (
          <div className="flex flex-col items-center gap-6">
            {mascotas.map((m) => (
              <Card
                key={m.id}
                style={{
                  background: "#1e2d3f",
                  borderColor: "#2d3f5f",
                  width: "100%",
                  maxWidth: "500px",
                  padding: "1.5rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                }}
              >
                {/* Imagen mascota */}
                <div
                  style={{
                    position: "relative",
                    width: "200px",
                    height: "200px",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                  onClick={() => handleSeleccionar(m)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.05)";
                    const img = e.currentTarget.querySelector("img");
                    if (img) img.style.border = "3px solid #4CAF50";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    const img = e.currentTarget.querySelector("img");
                    if (img) img.style.border = "3px solid transparent";
                  }}
                >
                  <img
                    src={m.foto || "/dogtor-logo.png"}
                    alt={m.nombre}
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: "3px solid transparent",
                      transition: "all 0.3s ease",
                    }}
                  />
                </div>

                {/* Info mascota */}
                <div style={{ flexGrow: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <h3
                      style={{
                        color: "#e8edf5",
                        fontSize: "1.4rem",
                        fontWeight: "600",
                        marginBottom: "0.25rem",
                      }}
                    >
                      {m.nombre}
                    </h3>
                    {/* Menú de opciones */}
                    <div style={{ position: "relative" }}>
                      <Button
                        variant="ghost"
                        onClick={() =>
                          setMenuAbierto(menuAbierto === m.id ? null : m.id)
                        }
                        style={{
                          background: "transparent",
                          color: "#e8edf5",
                          padding: "0.25rem",
                        }}
                      >
                        <MoreVertical />
                      </Button>

                      {menuAbierto === m.id && (
                        <div
                          style={{
                            position: "absolute",
                            right: 0,
                            top: "1.8rem",
                            background: "#2d3f5f",
                            borderRadius: "8px",
                            overflow: "hidden",
                            boxShadow: "0 4px 10px rgba(0,0,0,0.4)",
                            zIndex: 10,
                          }}
                        >
                          <button
                            onClick={() => handleEditar(m.id)}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "0.5rem",
                              padding: "0.5rem 1rem",
                              color: "white",
                              width: "100%",
                            }}
                          >
                            <Edit size={16} /> Editar
                          </button>
                          <button
                            onClick={() => handleEliminar(m.id)}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "0.5rem",
                              padding: "0.5rem 1rem",
                              color: "#F44336",
                              width: "100%",
                            }}
                          >
                            <Trash2 size={16} /> Eliminar
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <p
                    style={{
                      color: "#8b95a8",
                      fontSize: "1rem",
                      fontStyle: "italic",
                    }}
                  >
                    {m.raza} • {m.edad || "?"} años
                  </p>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Botón para registrar nueva mascota (si ya hay mascotas registradas) */}
        {mascotas.length > 0 && !mostrarFormulario && (
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <Button
            onClick={() => setMostrarFormulario(true)}
            style={{
                background: "#4CAF50",
                color: "white",
                fontWeight: "500",
                padding: "0.75rem 1.5rem",
            }}
            >
            ➕ Registrar nueva mascota
            </Button>
        </div>
        )}
      </div>
    </div>
  );
}





