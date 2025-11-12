# backend/create_super_admin.py
import getpass, sys
from app.database import Base, engine, SessionLocal
from app.models.user import User
from app.auth.auth import hash_password, is_strong_password

def bootstrap():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    print("Create Super Admin (level 9)")
    username = input("Username: ").strip()
    email = input("Email (required): ").strip()
    if not email:
        print("Email is required for Super Admin.")
        sys.exit(1)
    while True:
        pw = getpass.getpass("Password (strong, min12 with upper/lower/digit/special): ")
        if is_strong_password(pw):
            break
        print("Password not strong enough. Try again.")
    if db.query(User).filter(User.username == username).first():
        print("User exists. Exiting.")
        db.close()
        return
    user = User(username=username, email=email, password_hash=hash_password(pw), role_level=9)
    db.add(user)
    db.commit()
    db.close()
    print("Super Admin created.")

if __name__ == "__main__":
    bootstrap()
