import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { 
  Syringe, 
  Heart, 
  Pill, 
  FileText, 
  Apple,
  ArrowLeft,
  User,
  ChevronDown,
  PawPrint
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [mascotaSeleccionada, setMascotaSeleccionada] = useState<any>(null);
  const navigate = useNavigate();

  const modules = [
    {
      id: 1,
      title: "Vacunas y desparasitaciones",
      description: "",
      icon: Syringe,
      color: "#4CAF50",
      route: "/dashboard/vacunas"
    },
    {
      id: 2,
      title: "Enfermedades y condiciones crónicas",
      icon: Heart,
      color: "#2196F3",
      route: "/dashboard/enfermedades"
    },
    {
      id: 3,
      title: "Tratamientos y medicamentos",
      icon: Pill,
      color: "#FF9800",
      route: "/dashboard/tratamientos"
    },
    {
      id: 4,
      title: "Resultados de laboratorio",
      icon: FileText,
      color: "#9C27B0",
      route: "/dashboard/laboratorio"
    },
    {
      id: 5,
      title: "Alimentación y hábitos",
      icon: Apple,
      color: "#F44336",
      route: "/dashboard/alimentacion"
    }
  ];

  const handleLogout = () => {
    navigate("/");
  };

  // Cargar mascota seleccionada
  useEffect(() => {
    const storedPet = localStorage.getItem("mascotaSeleccionada");
    if (storedPet) {
      setMascotaSeleccionada(JSON.parse(storedPet));
    }
  }, []);

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#0f1729',
      padding: '2rem' 
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <Button 
              onClick={() => navigate("/mascotas")}
              style={{ 
                background: 'transparent', 
                border: '1px solid #2d3f5f',
                color: '#e8edf5',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                cursor: 'pointer'
              }}
            >
              <ArrowLeft className="w-4 h-4" />
              Cambiar mascota
            </Button>
            
            <div style={{ position: 'relative' }}>
              <div 
                onClick={() => setShowUserMenu(!showUserMenu)}
                style={{ 
                  background: '#1e2d3f', 
                  padding: '0.5rem 1rem', 
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  border: '1px solid #2d3f5f',
                  cursor: 'pointer'
                }}
              >
                <User className="w-4 h-4" style={{ color: '#4CAF50' }} />
                <span style={{ color: '#e8edf5', fontWeight: '500' }}>admin</span>
                <ChevronDown className="w-4 h-4" style={{ color: '#8b95a8' }} />
              </div>
              
              {showUserMenu && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  marginTop: '0.5rem',
                  background: '#1e2d3f',
                  border: '1px solid #2d3f5f',
                  borderRadius: '8px',
                  padding: '0.5rem',
                  minWidth: '150px',
                  zIndex: 50
                }}>
                  <button
                    onClick={handleLogout}
                    style={{
                      width: '100%',
                      padding: '0.5rem 1rem',
                      color: '#e8edf5',
                      background: 'transparent',
                      border: 'none',
                      textAlign: 'left',
                      cursor: 'pointer',
                      borderRadius: '4px'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = '#2d3f5f'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    Cerrar sesión
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Info de la mascota seleccionada */}
          {mascotaSeleccionada && (
            <div className="text-center" style={{ marginTop: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                {mascotaSeleccionada.foto ? (
                  <img
                    src={mascotaSeleccionada.foto}
                    alt={mascotaSeleccionada.nombre}
                    style={{
                      width: "120px",
                      height: "120px",
                      objectFit: "cover",
                      borderRadius: "50%",
                      border: "3px solid #4CAF50"
                    }}
                  />
                ) : (
                  <div
                    style={{
                      background: "#1e2d3f",
                      padding: "1.5rem",
                      borderRadius: "50%",
                      border: "3px solid #4CAF50",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      width: "120px",
                      height: "120px"
                    }}
                  >
                    <PawPrint style={{ color: "#4CAF50", width: "48px", height: "48px" }} />
                  </div>
                )}
              </div>
              <h1 style={{ 
                fontSize: '2.2rem', 
                fontWeight: 'bold', 
                color: '#e8edf5',
                marginBottom: '0.5rem'
              }}>
                {mascotaSeleccionada.nombre}
              </h1>
              <p style={{ color: '#8b95a8', fontSize: '1.1rem' }}>
                {mascotaSeleccionada.raza} • {mascotaSeleccionada.edad} años
              </p>
              <p style={{ color: '#4CAF50', fontWeight: "500", marginTop: "0.5rem" }}>
                Historial Médico
              </p>
            </div>
          )}
        </div>

        {/* Grid de módulos */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <Card 
                key={module.id}
                style={{ 
                  background: '#1e2d3f', 
                  borderColor: '#2d3f5f',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  height: '100%'
                }}
                className="shadow-2xl"
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = module.color;
                  e.currentTarget.style.transform = 'scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#2d3f5f';
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                <CardHeader style={{ paddingBottom: '1rem' }}>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'flex-start', 
                    gap: '1rem'
                  }}>
                    <div style={{ 
                      background: `${module.color}20`,
                      padding: '1rem',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Icon 
                        style={{ 
                          width: '32px', 
                          height: '32px', 
                          color: module.color 
                        }} 
                      />
                    </div>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ 
                        color: '#e8edf5',
                        fontSize: '1.25rem',
                        fontWeight: '600',
                        marginBottom: '0.5rem',
                        lineHeight: '1.3'
                      }}>
                        {module.title}
                      </h3>
                      <p style={{ 
                        color: '#8b95a8',
                        fontSize: '0.9rem',
                        lineHeight: '1.5'
                      }}>
                        {module.description}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button
                    onClick={() => navigate(module.route)}
                    style={{ 
                      width: '100%',
                      background: module.color,
                      color: 'white',
                      fontWeight: '500',
                      padding: '0.75rem',
                      border: 'none',
                      cursor: 'pointer'
                    }}
                    className="hover:opacity-90 transition-opacity"
                  >
                    Abrir módulo
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Footer */}
        <div className="text-center" style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #2d3f5f' }}>
          <p style={{ color: '#8b95a8', fontSize: '0.9rem' }}>
            © 2024 Dogtor. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </div>
  );
}
