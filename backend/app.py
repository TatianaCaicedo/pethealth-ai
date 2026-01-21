from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})

# Configuración BD
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///dogtor.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)

# Modelo de Usuario
class Usuario(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(50), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(255), nullable=False)
    telefono = db.Column(db.String(20), nullable=True)  # 👈 campo opcional
    direccion = db.Column(db.String(200), nullable=True)  # 👈 campo opcional

# 🚀 API de registro
@app.route("/api/register", methods=["POST"])
def api_register():
    try:
        data = request.get_json(force=True)
        username = data.get("username")
        email = data.get("email")
        password = data.get("password")

        if not username or not email or not password:
            return jsonify({"success": False, "message": "Faltan datos"}), 400

        # Verificar si el usuario o email ya existe
        existing_user = Usuario.query.filter(
            (Usuario.username == username) | (Usuario.email == email)
        ).first()
        
        if existing_user:
            return jsonify({"success": False, "message": "El usuario o email ya existe"}), 400

        # Hashear la contraseña antes de guardar
        hashed_password = generate_password_hash(password)
        nuevo_usuario = Usuario(username=username, email=email, password=hashed_password)
        
        db.session.add(nuevo_usuario)
        db.session.commit()

        return jsonify({"success": True, "message": "Usuario registrado exitosamente ✅"}), 201

    except Exception as e:
        import traceback
        traceback.print_exc()
        db.session.rollback()  # 👈 revertir cambios si hay error
        return jsonify({"success": False, "message": f"Error interno: {str(e)}"}), 500


# 🚀 API de login
@app.route("/api/login", methods=["POST"])
def api_login():
    try:
        data = request.get_json()
        username = data.get("username")
        password = data.get("password")

        if not username or not password:
            return jsonify({"success": False, "message": "Faltan credenciales"}), 400

        user = Usuario.query.filter_by(username=username).first()

        # Verificar que el usuario existe y la contraseña es correcta
        if user and check_password_hash(user.password, password):
            return jsonify({
                "success": True, 
                "message": f"Bienvenido, {username} 🐾",
                "user": {"id": user.id, "username": user.username, "email": user.email}
            })
        else:
            return jsonify({"success": False, "message": "Credenciales incorrectas"}), 401

    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({"success": False, "message": f"Error interno: {str(e)}"}), 500


if __name__ == "__main__":
    with app.app_context():
        db.create_all()
        print("✅ Base de datos inicializada")
    app.run(debug=True, port=5000)