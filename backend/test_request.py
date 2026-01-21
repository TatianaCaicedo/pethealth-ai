import requests

url = "http://127.0.0.1:5000/api/register"
data = {
    "username": "tatiana",
    "email": "tatiana@mail.com",
    "password": "1234"
}

response = requests.post(url, json=data)
print("Status:", response.status_code)
print("Respuesta:", response.json())
