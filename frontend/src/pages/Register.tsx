import { useState } from "react";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import { User, Mail, Lock, Phone, MapPin } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [telefono, setTelefono] = useState("");
  const [direccion, setDireccion] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password, telefono, direccion }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("✅ Registro exitoso, ahora puedes iniciar sesión");
        navigate("/");
      } else {
        alert("❌ Error: " + data.message);
      }
    } catch (error) {
      console.error("Error en el registro:", error);
      alert("Error de conexión con el servidor. Verifica que Flask esté corriendo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#0f1729',
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '2rem' 
    }}>
      <div style={{ width: "100%", maxWidth: "900px" }}>
        {/* Logo */}
        <div className="text-center" style={{ marginBottom: "2rem" }}>
          <div className="flex items-center justify-center" style={{ marginBottom: "1.5rem" }}>
            <img
              src="/dogtor-logo.png"
              alt="Dogtor Logo"
              style={{ width: "130px", height: "130px" }}
              className="object-contain rounded-full"
            />
          </div>
          <h1 className="text-4xl font-bold tracking-tight" style={{ marginBottom: "0.5rem", color: '#e8edf5' }}>
            Dogtor
          </h1>
          <p className="text-lg" style={{ color: '#8b95a8' }}>Crea tu cuenta</p>
        </div>

        {/* Formulario de Registro */}
        <Card style={{ background: '#1e2d3f', borderColor: '#2d3f5f' }} className="shadow-2xl">
          <CardHeader style={{ paddingLeft: "4rem", paddingRight: "4rem", paddingTop: "2.5rem", paddingBottom: "1.5rem" }}>
            <h2 style={{ color: '#e8edf5' }} className="text-center text-2xl font-semibold">
              Registro
            </h2>
          </CardHeader>
          <CardContent style={{ paddingLeft: "4rem", paddingRight: "4rem", paddingBottom: "2.5rem", paddingTop: "0" }}>
            <form onSubmit={handleRegister}>
              {/* Formulario con dos columnas */}
              <div style={{ 
                display: "flex", 
                flexWrap: "wrap", 
                gap: "2rem",
                marginTop: "1.5rem",
                marginBottom: "2rem"
              }}>
                {/* Columna 1 */}
                <div style={{ flex: "1 1 calc(50% - 1rem)", minWidth: "250px" }}>
                  {/* Usuario */}
                  <div style={{ marginBottom: "1.5rem" }}>
                    <Label htmlFor="username" className="flex items-center gap-2" style={{ marginBottom: "0.5rem", color: '#e8edf5' }}>
                      <User className="w-4 h-4" />
                      Usuario
                    </Label>
                    <Input
                      id="username"
                      type="text"
                      placeholder="Elige un usuario"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      style={{ background: '#141d2e', borderColor: '#2d3f5f', color: '#e8edf5' }}
                      className="placeholder:text-muted-foreground"
                      required
                      disabled={loading}
                    />
                  </div>

                  {/* Email */}
                  <div style={{ marginBottom: "1.5rem" }}>
                    <Label htmlFor="email" className="flex items-center gap-2" style={{ marginBottom: "0.5rem", color: '#e8edf5' }}>
                      <Mail className="w-4 h-4" />
                      Correo electrónico
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Tu correo"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={{ background: '#141d2e', borderColor: '#2d3f5f', color: '#e8edf5' }}
                      className="placeholder:text-muted-foreground"
                      required
                      disabled={loading}
                    />
                  </div>

                  {/* Contraseña */}
                  <div>
                    <Label htmlFor="password" className="flex items-center gap-2" style={{ marginBottom: "0.5rem", color: '#e8edf5' }}>
                      <Lock className="w-4 h-4" />
                      Contraseña
                    </Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Crea una contraseña"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      style={{ background: '#141d2e', borderColor: '#2d3f5f', color: '#e8edf5' }}
                      required
                      disabled={loading}
                    />
                  </div>
                </div>

                {/* Columna 2 */}
                <div style={{ flex: "1 1 calc(50% - 1rem)", minWidth: "250px" }}>
                  {/* Teléfono */}
                  <div style={{ marginBottom: "1.5rem" }}>
                    <Label htmlFor="telefono" className="flex items-center gap-2" style={{ marginBottom: "0.5rem", color: '#e8edf5' }}>
                      <Phone className="w-4 h-4" />
                      Teléfono <span style={{ color: '#8b95a8' }} className="text-xs">(opcional)</span>
                    </Label>
                    <Input
                      id="telefono"
                      type="tel"
                      placeholder="+57 300 123 4567"
                      value={telefono}
                      onChange={(e) => setTelefono(e.target.value)}
                      style={{ background: '#141d2e', borderColor: '#2d3f5f', color: '#e8edf5' }}
                      disabled={loading}
                    />
                  </div>

                  {/* Dirección */}
                  <div>
                    <Label htmlFor="direccion" className="flex items-center gap-2" style={{ marginBottom: "0.5rem", color: '#e8edf5' }}>
                      <MapPin className="w-4 h-4" />
                      Dirección <span style={{ color: '#8b95a8' }} className="text-xs">(opcional)</span>
                    </Label>
                    <Input
                      id="direccion"
                      type="text"
                      placeholder="Calle 123 #45-67, Bogotá"
                      value={direccion}
                      onChange={(e) => setDireccion(e.target.value)}
                      style={{ background: '#141d2e', borderColor: '#2d3f5f', color: '#e8edf5' }}
                      disabled={loading}
                    />
                  </div>
                </div>
              </div>

              {/* Botón Registrar */}
              <Button
                type="submit"
                className="w-full font-medium py-3 transition-colors duration-200 shadow-lg disabled:opacity-50"
                style={{ background: '#4CAF50' }}
                disabled={loading}
              >
                {loading ? "Registrando..." : "Registrarse"}
              </Button>

              {/* Enlace a Login */}
              <div className="text-center" style={{ paddingTop: "1rem", marginTop: "1.5rem", borderTop: '1px solid #2d3f5f' }}>
                <p className="text-sm" style={{ color: '#8b95a8' }}>
                  ¿Ya tienes cuenta?{" "}
                  <Link
                    to="/"
                    className="font-medium transition-colors duration-200"
                    style={{ color: '#4CAF50' }}
                  >
                    Inicia sesión
                  </Link>
                </p>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center" style={{ marginTop: "2rem" }}>
          <p className="text-sm" style={{ color: '#8b95a8' }}>
            © 2024 Dogtor. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </div>
  );
}