from getpass import getpass

from auth import hash_password
from database import SessionLocal
from models import Admin

db = SessionLocal()

name = input("Admin name: ")
email = input("Admin email: ")
password = getpass("Admin password: ")

existing = db.query(Admin).filter(Admin.email == email).first()
if existing:
    print("This email already exists.")
else:
    admin = Admin(name=name, email=email, password_hash=hash_password(password))
    db.add(admin)
    db.commit()
    print("Admin created successfully.")

db.close()