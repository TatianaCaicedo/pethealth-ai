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
  Search,
  Activity,
  Heart,
  Edit,
  Trash2,
  AlertCircle
} from "lucide-react";
import { useNavigate } from "react-router-dom";

type ViewMode = 'list' | 'form' | 'history' | 'search';
type EstadoEnfermedad = 'Activa' | 'Tratada' | 'Controlada' | 'En observación';

export default function EnfermedadesModule() {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEstado, setSelectedEstado] = useState<EstadoEnfermedad | 'all'>('all');
  const navigate = useNavigate();

  // Datos de ejemplo
  const enfermedades = [
    {
      id: 1,
      nombre: "Displasia de cadera",
      fechaDiagnostico: "2023-05-12",
      estado: "Controlada" as EstadoEnfermedad,
      tratamiento: "Condroprotectores y fisioterapia",
      veterinario: "Dr. García",
      notas: "Requiere ejercicio moderado y control de peso"
    },
    {
      id: 2,
      nombre: "Otitis crónica",
      fechaDiagnostico: "2024-02-18",
      estado: "Activa" as EstadoEnfermedad,
      tratamiento: "Limpieza semanal y gotas óticas",
      veterinario: "Dra. Martínez",
      notas: "Evitar agua en los oídos durante el baño"
    },
    {
      id: 3,
      nombre: "Alergias alimentarias",
      fechaDiagnostico: "2023-09-20",
      estado: "Controlada" as EstadoEnfermedad,
      tratamiento: "Dieta hipoalergénica",
      veterinario: "Dr. López",
      notas: "No dar pollo ni cereales"
    },
    {
      id: 4,
      nombre: "Insuficiencia renal crónica",
      fechaDiagnostico: "2024-01-08",
      estado: "En observación" as EstadoEnfermedad,
      tratamiento: "Dieta renal y monitoreo constante",
      veterinario: "Clínica VetCare",
      notas: "Control de laboratorio cada 3 meses"
    }
  ];

  const getEstadoColor = (estado: EstadoEnfermedad) => {
    const colors = {
      'Activa': { bg: '#F4433620', text: '#F44336' },
      'Tratada': { bg: '#4CAF5020', text: '#4CAF50' },
      'Controlada': { bg: '#2196F320', text: '#2196F3' },
      'En observación': { bg: '#FF980020', text: '#FF9800' }
    };
    return colors[estado];
  };

  const filteredEnfermedades = enfermedades.filter(e => {
    const matchesSearch = e.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         e.veterinario.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesEstado = selectedEstado === 'all' || e.estado === selectedEstado;
    return matchesSearch && matchesEstado;
  });

  const enfermedadesActivas = enfermedades.filter(e => e.estado === 'Activa' || e.estado === 'En observación');

  return (
    <div style={{ minHeight: '100vh', background: '#0f1729', padding: '2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Button 
              onClick={() => navigate("/dashboard")}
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
              Volver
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
                    onClick={() => navigate("/")}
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
                  >
                    Cerrar sesión
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Título del módulo */}
          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <Heart style={{ width: '48px', height: '48px', color: '#2196F3' }} />
              <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#e8edf5' }}>
                Enfermedades y condiciones crónicas
              </h1>
            </div>
            <p style={{ color: '#8b95a8', fontSize: '1.1rem' }}>
              Gestiona el historial médico y diagnósticos de tu mascota
            </p>
          </div>
        </div>

        {/* Alerta de enfermedades activas */}
        {enfermedadesActivas.length > 0 && viewMode === 'list' && (
          <Card style={{ background: '#1e2d3f', borderColor: '#F44336', borderLeft: '4px solid #F44336', marginBottom: '2rem' }}>
            <CardContent style={{ padding: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <AlertCircle style={{ width: '24px', height: '24px', color: '#F44336' }} />
                <div>
                  <h3 style={{ color: '#e8edf5', fontSize: '1rem', fontWeight: '600' }}>
                    {enfermedadesActivas.length} condición(es) requieren atención
                  </h3>
                  <p style={{ color: '#8b95a8', fontSize: '0.85rem' }}>
                    Activas o en observación
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Botones de acción */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <Button
            onClick={() => setViewMode('form')}
            style={{
              background: viewMode === 'form' ? '#2196F3' : '#1e2d3f',
              color: 'white',
              padding: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            <Plus className="w-5 h-5" />
            Agregar diagnóstico
          </Button>
          
          <Button
            onClick={() => setViewMode('history')}
            style={{
              background: viewMode === 'history' ? '#2196F3' : '#1e2d3f',
              color: viewMode === 'history' ? 'white' : '#e8edf5',
              padding: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              border: viewMode === 'history' ? 'none' : '1px solid #2d3f5f',
              cursor: 'pointer'
            }}
          >
            <List className="w-5 h-5" />
            Ver historial médico
          </Button>
          
          <Button
            onClick={() => setViewMode('search')}
            style={{
              background: viewMode === 'search' ? '#2196F3' : '#1e2d3f',
              color: viewMode === 'search' ? 'white' : '#e8edf5',
              padding: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              border: viewMode === 'search' ? 'none' : '1px solid #2d3f5f',
              cursor: 'pointer'
            }}
          >
            <Search className="w-5 h-5" />
            Buscar enfermedad
          </Button>
        </div>

        {/* Vista: Formulario */}
        {viewMode === 'form' && (
          <Card style={{ background: '#1e2d3f', borderColor: '#2d3f5f' }}>
            <CardHeader>
              <h3 style={{ color: '#e8edf5', fontSize: '1.5rem', fontWeight: '600' }}>
                Nuevo diagnóstico
              </h3>
            </CardHeader>
            <CardContent>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                <div style={{ gridColumn: '1 / -1' }}>
                  <Label style={{ color: '#e8edf5', marginBottom: '0.5rem', display: 'block' }}>
                    Nombre de la enfermedad
                  </Label>
                  <Input style={{ background: '#141d2e', borderColor: '#2d3f5f', color: '#e8edf5' }} />
                </div>
                
                <div>
                  <Label style={{ color: '#e8edf5', marginBottom: '0.5rem', display: 'block' }}>
                    Fecha del diagnóstico
                  </Label>
                  <Input type="date" style={{ background: '#141d2e', borderColor: '#2d3f5f', color: '#e8edf5' }} />
                </div>
                
                <div>
                  <Label style={{ color: '#e8edf5', marginBottom: '0.5rem', display: 'block' }}>
                    Estado actual
                  </Label>
                  <select style={{
                    width: '100%',
                    padding: '0.75rem',
                    background: '#141d2e',
                    border: '1px solid #2d3f5f',
                    borderRadius: '8px',
                    color: '#e8edf5'
                  }}>
                    <option>Activa</option>
                    <option>Tratada</option>
                    <option>Controlada</option>
                    <option>En observación</option>
                  </select>
                </div>
                
                <div style={{ gridColumn: '1 / -1' }}>
                  <Label style={{ color: '#e8edf5', marginBottom: '0.5rem', display: 'block' }}>
                    Tratamiento sugerido
                  </Label>
                  <Input style={{ background: '#141d2e', borderColor: '#2d3f5f', color: '#e8edf5' }} />
                </div>
                
                <div>
                  <Label style={{ color: '#e8edf5', marginBottom: '0.5rem', display: 'block' }}>
                    Veterinario
                  </Label>
                  <Input style={{ background: '#141d2e', borderColor: '#2d3f5f', color: '#e8edf5' }} />
                </div>
                
                <div style={{ gridColumn: '1 / -1' }}>
                  <Label style={{ color: '#e8edf5', marginBottom: '0.5rem', display: 'block' }}>
                    Notas o recomendaciones
                  </Label>
                  <textarea 
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      background: '#141d2e',
                      border: '1px solid #2d3f5f',
                      borderRadius: '8px',
                      color: '#e8edf5',
                      minHeight: '100px'
                    }}
                  />
                </div>
              </div>
              
              <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <Button
                  onClick={() => setViewMode('list')}
                  style={{
                    background: 'transparent',
                    border: '1px solid #2d3f5f',
                    color: '#e8edf5',
                    padding: '0.75rem 2rem',
                    cursor: 'pointer'
                  }}
                >
                  Cancelar
                </Button>
                <Button
                  style={{
                    background: '#2196F3',
                    color: 'white',
                    padding: '0.75rem 2rem',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  Guardar diagnóstico
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Vista: Historial completo */}
        {viewMode === 'history' && (
          <div>
            <h2 style={{ color: '#e8edf5', fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem' }}>
              Historial médico completo ({enfermedades.length} diagnósticos)
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {enfermedades.map((enfermedad) => {
                const estadoColor = getEstadoColor(enfermedad.estado);
                return (
                  <Card key={enfermedad.id} style={{ background: '#1e2d3f', borderColor: '#2d3f5f' }}>
                    <CardContent style={{ padding: '1.5rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                            <h3 style={{ color: '#e8edf5', fontSize: '1.25rem', fontWeight: '600' }}>
                              {enfermedad.nombre}
                            </h3>
                            <span style={{
                              background: estadoColor.bg,
                              color: estadoColor.text,
                              padding: '0.25rem 0.75rem',
                              borderRadius: '4px',
                              fontSize: '0.85rem',
                              fontWeight: '500'
                            }}>
                              {enfermedad.estado}
                            </span>
                          </div>
                          
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                            <div>
                              <span style={{ color: '#8b95a8', fontSize: '0.85rem' }}>Fecha diagnóstico:</span>
                              <p style={{ color: '#e8edf5', marginTop: '0.25rem' }}>{enfermedad.fechaDiagnostico}</p>
                            </div>
                            <div>
                              <span style={{ color: '#8b95a8', fontSize: '0.85rem' }}>Tratamiento:</span>
                              <p style={{ color: '#e8edf5', marginTop: '0.25rem' }}>{enfermedad.tratamiento}</p>
                            </div>
                            <div>
                              <span style={{ color: '#8b95a8', fontSize: '0.85rem' }}>Veterinario:</span>
                              <p style={{ color: '#e8edf5', marginTop: '0.25rem' }}>{enfermedad.veterinario}</p>
                            </div>
                            <div>
                              <span style={{ color: '#8b95a8', fontSize: '0.85rem' }}>Notas:</span>
                              <p style={{ color: '#e8edf5', marginTop: '0.25rem' }}>{enfermedad.notas}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <Button
                            style={{
                              background: 'transparent',
                              border: '1px solid #2d3f5f',
                              color: '#e8edf5',
                              padding: '0.5rem',
                              cursor: 'pointer'
                            }}
                          >
                            <Activity className="w-4 h-4" />
                          </Button>
                          <Button
                            style={{
                              background: 'transparent',
                              border: '1px solid #2d3f5f',
                              color: '#e8edf5',
                              padding: '0.5rem',
                              cursor: 'pointer'
                            }}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* Vista: Búsqueda */}
        {viewMode === 'search' && (
          <div>
            <Card style={{ background: '#1e2d3f', borderColor: '#2d3f5f', marginBottom: '2rem' }}>
              <CardContent style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <div style={{ flex: 1, minWidth: '250px' }}>
                    <div style={{ position: 'relative' }}>
                      <Search style={{ 
                        position: 'absolute', 
                        left: '12px', 
                        top: '50%', 
                        transform: 'translateY(-50%)', 
                        width: '20px', 
                        height: '20px', 
                        color: '#8b95a8' 
                      }} />
                      <Input 
                        placeholder="Buscar por enfermedad o veterinario..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ 
                          background: '#141d2e', 
                          borderColor: '#2d3f5f', 
                          color: '#e8edf5',
                          paddingLeft: '2.5rem'
                        }} 
                      />
                    </div>
                  </div>
                  
                  <select 
                    value={selectedEstado}
                    onChange={(e) => setSelectedEstado(e.target.value as EstadoEnfermedad | 'all')}
                    style={{
                      padding: '0.75rem 1rem',
                      background: '#141d2e',
                      border: '1px solid #2d3f5f',
                      borderRadius: '8px',
                      color: '#e8edf5'
                    }}
                  >
                    <option value="all">Todos los estados</option>
                    <option value="Activa">Activa</option>
                    <option value="Tratada">Tratada</option>
                    <option value="Controlada">Controlada</option>
                    <option value="En observación">En observación</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            <h2 style={{ color: '#e8edf5', fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem' }}>
              Resultados de búsqueda ({filteredEnfermedades.length})
            </h2>
            
            {filteredEnfermedades.length === 0 ? (
              <Card style={{ background: '#1e2d3f', borderColor: '#2d3f5f' }}>
                <CardContent style={{ padding: '3rem', textAlign: 'center' }}>
                  <Search style={{ width: '48px', height: '48px', color: '#8b95a8', margin: '0 auto 1rem' }} />
                  <p style={{ color: '#8b95a8', fontSize: '1.1rem' }}>
                    No se encontraron resultados
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {filteredEnfermedades.map((enfermedad) => {
                  const estadoColor = getEstadoColor(enfermedad.estado);
                  return (
                    <Card key={enfermedad.id} style={{ background: '#1e2d3f', borderColor: '#2d3f5f' }}>
                      <CardContent style={{ padding: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                              <h3 style={{ color: '#e8edf5', fontSize: '1.25rem', fontWeight: '600' }}>
                                {enfermedad.nombre}
                              </h3>
                              <span style={{
                                background: estadoColor.bg,
                                color: estadoColor.text,
                                padding: '0.25rem 0.75rem',
                                borderRadius: '4px',
                                fontSize: '0.85rem',
                                fontWeight: '500'
                              }}>
                                {enfermedad.estado}
                              </span>
                            </div>
                            
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                              <div>
                                <span style={{ color: '#8b95a8', fontSize: '0.85rem' }}>Veterinario:</span>
                                <p style={{ color: '#e8edf5', marginTop: '0.25rem' }}>{enfermedad.veterinario}</p>
                              </div>
                              <div>
                                <span style={{ color: '#8b95a8', fontSize: '0.85rem' }}>Tratamiento:</span>
                                <p style={{ color: '#e8edf5', marginTop: '0.25rem' }}>{enfermedad.tratamiento}</p>
                              </div>
                            </div>
                          </div>
                          
                          <Button
                            style={{
                              background: 'transparent',
                              border: '1px solid #2d3f5f',
                              color: '#e8edf5',
                              padding: '0.5rem',
                              cursor: 'pointer'
                            }}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Vista por defecto: Lista resumida */}
        {viewMode === 'list' && (
          <div>
            <h2 style={{ color: '#e8edf5', fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem' }}>
              Condiciones recientes
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {enfermedades.slice(0, 3).map((enfermedad) => {
                const estadoColor = getEstadoColor(enfermedad.estado);
                return (
                  <Card key={enfermedad.id} style={{ background: '#1e2d3f', borderColor: '#2d3f5f' }}>
                    <CardContent style={{ padding: '1.5rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                            <h3 style={{ color: '#e8edf5', fontSize: '1.25rem', fontWeight: '600' }}>
                              {enfermedad.nombre}
                            </h3>
                            <span style={{
                              background: estadoColor.bg,
                              color: estadoColor.text,
                              padding: '0.25rem 0.75rem',
                              borderRadius: '4px',
                              fontSize: '0.85rem',
                              fontWeight: '500'
                            }}>
                              {enfermedad.estado}
                            </span>
                          </div>
                          
                          <p style={{ color: '#8b95a8', fontSize: '0.9rem' }}>
                            {enfermedad.tratamiento}
                          </p>
                        </div>
                        
                        <Button
                          style={{
                            background: 'transparent',
                            border: '1px solid #2d3f5f',
                            color: '#e8edf5',
                            padding: '0.5rem',
                            cursor: 'pointer'
                          }}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
            
            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
              <Button
                onClick={() => setViewMode('history')}
                style={{
                  background: 'transparent',
                  border: '1px solid #2196F3',
                  color: '#2196F3',
                  padding: '0.75rem 2rem',
                  cursor: 'pointer'
                }}
              >
                Ver historial completo ({enfermedades.length})
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}