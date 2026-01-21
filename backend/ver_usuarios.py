# ver_usuarios.py
from backend.app import db, Usuario, app

with app.app_context():
    usuarios = Usuario.query.all()
    for u in usuarios:
        print(f"ID: {u.id}, Usuario: {u.username}, Contraseña: {u.password}")
