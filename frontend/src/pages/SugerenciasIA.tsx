import React, { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardHeader, CardContent } from "../components/ui/card";
import {
  ArrowLeft,
  User,
  ChevronDown,
  Brain,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Tratamiento {
  id: number;
  nombre: string;
  enfermedad: string;
  medicamentos: string[];
}

export default function SugerenciasIA() {
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [tratamientos] = useState<Tratamiento[]>([
    {
      id: 1,
      nombre: "Tratamiento para dermatitis",
      enfermedad: "Dermatitis alérgica",
      medicamentos: ["Cefalexina", "Prednisolona"],
    },
    {
      id: 2,
      nombre: "Tratamiento gastrointestinal",
      enfermedad: "Gastritis crónica",
      medicamentos: ["Omeprazol", "Sucralfato"],
    },
  ]);

  const [selectedTratamiento, setSelectedTratamiento] = useState<Tratamiento | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // 🔹 Texto tipo IA
  const respuestasIA: any = {
    causas: {
      "Dermatitis alérgica": `La dermatitis alérgica suele estar relacionada con alérgenos ambientales o alimentarios. Según los registros, tu mascota presenta episodios estacionales con picazón localizada. Se recomienda mantener el aseo con productos hipoalergénicos y evitar polvo o maleza.`,
      "Gastritis crónica": `Los antecedentes muestran molestias digestivas recurrentes asociadas a estrés o dieta inadecuada. Es recomendable controlar la alimentación, evitar ayunos prolongados y consultar ante vómitos persistentes.`,
    },
    medicamentos: {
      "Dermatitis alérgica": `El tratamiento incluye **Cefalexina** (antibiótico) y **Prednisolona** (antiinflamatorio). La Cefalexina combate infecciones bacterianas, mientras que la Prednisolona reduce la inflamación y la picazón. Observa posibles efectos secundarios como aumento de apetito o sed.`,
      "Gastritis crónica": `Tu mascota recibe **Omeprazol** y **Sucralfato**, que protegen la mucosa gástrica. Es importante no suspenderlos sin orientación veterinaria y mantener una dieta blanda y fraccionada.`,
    },
    recomendaciones: {
      "Dermatitis alérgica": `Basado en el historial y los síntomas:
      • Mantén la piel limpia y seca.
      • Usa champú medicado cada 10-15 días.
      • Evita el contacto con césped húmedo o polvo.
      • Controla la alimentación y evita cambios bruscos.`,
      "Gastritis crónica": `Sugerencias generales:
      • Alimenta varias veces al día en porciones pequeñas.
      • Evita alimentos grasos o con condimentos.
      • Minimiza el estrés y mantén hidratación adecuada.
      • Controla signos de dolor abdominal o vómitos.`,
    },
    alarma: {
      "Dermatitis alérgica": `Consulta urgente si:
      • Aparecen lesiones con pus o mal olor.
      • La picazón es intensa o hay sangrado.
      • Presenta fiebre o pérdida de apetito.`,
      "Gastritis crónica": `Debes acudir al veterinario si:
      • Vomita con sangre o bilis amarilla.
      • Hay pérdida de peso repentina o apatía.
      • Presenta deshidratación visible o diarrea prolongada.`,
    },
  };

  const renderRespuesta = () => {
    if (!selectedTratamiento || !selectedCategory) return null;
    const texto = respuestasIA[selectedCategory][selectedTratamiento.enfermedad];
    return (
      <Card
        style={{
          background: "#1e2d3f",
          border: "1px solid #2d3f5f",
          padding: "1.5rem",
          marginTop: "1rem",
        }}
      >
        <p style={{ color: "#e8edf5", lineHeight: "1.8", whiteSpace: "pre-line" }}>
          {texto}
        </p>
      </Card>
    );
  };

  return (
    <div style={{ background: "#0f1729", minHeight: "100vh", padding: "2rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "2rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Button
              onClick={() => navigate("/dashboard/tratamientos")}
              style={{
                background: "transparent",
                border: "1px solid #2d3f5f",
                color: "#e8edf5",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <ArrowLeft className="w-4 h-4" />
              Volver
            </Button>

            {/* Usuario */}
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
              <Brain style={{ width: "48px", height: "48px", color: "#FF9800" }} />
              <h1 style={{ fontSize: "2.5rem", fontWeight: "bold", color: "#e8edf5" }}>
                Sugerencias Inteligentes de IA
              </h1>
            </div>
            <p style={{ color: "#8b95a8", fontSize: "1.1rem" }}>
              Analiza tratamientos registrados y obtén recomendaciones personalizadas
            </p>
          </div>
        </div>

        {/* Lista de tratamientos */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "2rem" }}>
          {tratamientos.map((t) => (
            <Card
              key={t.id}
              onClick={() => setSelectedTratamiento(t)}
              style={{
                background: selectedTratamiento?.id === t.id ? "#2f4d7f" : "#1e2d3f",
                border: selectedTratamiento?.id === t.id ? "2px solid #FF9800" : "1px solid #2d3f5f",
                color: "white",
                cursor: "pointer",
                transition: "all 0.3s",
              }}
            >
              <CardHeader>
                <h3 style={{ color: "#e8edf5", fontWeight: "bold" }}>{t.nombre}</h3>
                <p style={{ color: "#8b95a8" }}>{t.enfermedad}</p>
              </CardHeader>
            </Card>
          ))}
        </div>

        {/* Botones de categorías */}
        {selectedTratamiento && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
            {[
              { id: "causas", label: "Causas y Síntomas" },
              { id: "medicamentos", label: "Medicamentos y Efectos" },
              { id: "recomendaciones", label: "Recomendaciones" },
              { id: "alarma", label: "Señales de Alarma" },
            ].map((btn) => (
              <Button
                key={btn.id}
                onClick={() => setSelectedCategory(btn.id)}
                style={{
                  background: selectedCategory === btn.id ? "#FF9800" : "#1e2d3f",
                  color: "white",
                  border: "1px solid #2d3f5f",
                  fontWeight: "500",
                  transition: "0.3s",
                }}
              >
                {btn.label}
              </Button>
            ))}
          </div>
        )}

        {renderRespuesta()}
      </div>
    </div>
  );
}
