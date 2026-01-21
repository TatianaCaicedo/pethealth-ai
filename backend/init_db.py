from app import db, Usuario, app
from werkzeug.security import generate_password_hash

# Lista de usuarios de prueba (ahora con teléfono y dirección opcionales)
usuarios_prueba = [
    {
        "username": "admin", 
        "email": "admin@dogtor.com", 
        "password": "1234",
        "telefono": "+57 300 111 2222",
        "direccion": "Calle 72 #10-34, Bogotá"
    },
    {
        "username": "user1", 
        "email": "user1@dogtor.com", 
        "password": "pass1",
        "telefono": None,  # Sin teléfono
        "direccion": None   # Sin dirección
    },
    {
        "username": "user2", 
        "email": "user2@dogtor.com", 
        "password": "pass2",
        "telefono": "+57 301 555 6666",
        "direccion": None
    },
    {
        "username": "maria", 
        "email": "maria@dogtor.com", 
        "password": "perritos",
        "telefono": "+57 310 987 6543",
        "direccion": "Carrera 15 #85-20, Bogotá"
    },
    {
        "username": "juan", 
        "email": "juan@dogtor.com", 
        "password": "gatitos",
        "telefono": None,
        "direccion": "Avenida 68 #45-12, Bogotá"
    }
]

with app.app_context():
    # Eliminar todas las tablas y recrearlas (opcional, solo si quieres empezar de cero)
    db.drop_all()
    db.create_all()
    print("🗂 Base de datos limpia y tablas creadas.")

    for u in usuarios_prueba:
        # Verificar si el usuario ya existe
        existente = Usuario.query.filter_by(username=u["username"]).first()
        if not existente:
            # Guardar password hasheado por seguridad
            nuevo = Usuario(
                username=u["username"],
                email=u["email"],  # 👈 campo agregado
                password=generate_password_hash(u["password"])
            )
            db.session.add(nuevo)
            print(f"✅ Usuario '{u['username']}' creado con email {u['email']}")
        else:
            print(f"⚠️ Usuario '{u['username']}' ya existe.")

    db.session.commit()
    print("🎉 Todos los usuarios de prueba fueron procesados correctamente.")
    print("\n📋 Puedes usar estas credenciales para probar:")
    print("   - Usuario: admin, Password: 1234")
    print("   - Usuario: maria, Password: perritos")