import { useState } from "react";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import { Lock, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    console.log("Iniciando login...");

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();
      console.log("Respuesta recibida:", data);

      if (response.ok) {
        console.log("Navegando a mascotas...");
        navigate("/mascotas");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error de conexión con el servidor");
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
      padding: '1rem' 
    }}>
      <div className="w-full max-w-md space-y-8">
        {/* Logo */}
        <div className="text-center">
          <div className="flex items-center justify-center mb-6">
            <img
              src="/dogtor-logo.png"
              alt="Dogtor Logo"
              style={{ width: "160px", height: "160px" }}
              className="object-contain rounded-full"
            />
          </div>
          <h1 className="text-4xl font-bold tracking-tight" style={{ marginBottom: "0.5rem", color: '#e8edf5' }}>
            Dogtor
          </h1>
        </div>

        {/* Formulario de Login */}
        <Card style={{ background: '#1e2d3f', borderColor: '#2d3f5f' }} className="shadow-2xl">
          <CardHeader className="pb-4">
            <h2 style={{ color: '#e8edf5' }} className="text-center text-2xl font-semibold">
              Iniciar Sesión
            </h2>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleLogin} className="space-y-6">
              {/* Campo Usuario */}
              <div className="space-y-2">
                <Label htmlFor="username" style={{ color: '#e8edf5' }} className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Usuario
                </Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Ingresa tu usuario"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  style={{ background: '#141d2e', borderColor: '#2d3f5f', color: '#e8edf5' }}
                  className="focus:ring-[#4CAF50] focus:border-[#4CAF50] placeholder:text-muted-foreground"
                  required
                  disabled={loading}
                />
              </div>

              {/* Campo Contraseña */}
              <div className="space-y-2">
                <Label htmlFor="password" style={{ color: '#e8edf5' }} className="flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Contraseña
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Ingresa tu contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ background: '#141d2e', borderColor: '#2d3f5f', color: '#e8edf5' }}
                  className="focus:ring-[#4CAF50] focus:border-[#4CAF50] placeholder:text-muted-foreground"
                  required
                  disabled={loading}
                />
              </div>

              {/* Botón Ingresar */}
              <Button
                type="submit"
                className="w-full font-medium py-3 transition-colors duration-200 shadow-lg disabled:opacity-50"
                style={{ background: '#4CAF50' }}
                disabled={loading}
              >
                {loading ? "Ingresando..." : "Ingresar"}
              </Button>
            </form>

            {/* Enlaces adicionales */}
            <div className="space-y-4 pt-2">
              <div className="text-left">
                <button className="text-sm font-medium transition-colors duration-200" style={{ color: '#4CAF50' }}>
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
              
              <div className="text-center border-t pt-4" style={{ borderColor: '#2d3f5f' }}>
                <p style={{ color: '#8b95a8' }} className="text-sm">
                  ¿No tienes una cuenta?{" "}
                  <Link
                    to="/register"
                    className="font-medium transition-colors duration-200"
                    style={{ color: '#4CAF50' }}
                  >
                    Regístrate aquí
                  </Link>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center">
          <p style={{ color: '#8b95a8' }} className="text-sm">
            © 2024 Dogtor. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </div>
  );
}
