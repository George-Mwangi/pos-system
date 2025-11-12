# reset_superadmin_password.py
from app.database import SessionLocal
from app.models.user import User
from app.auth.auth import hash_password

db = SessionLocal()
username = input("Enter the username of the super admin to reset: ").strip()
new_password = input("Enter the new password: ").strip()

user = db.query(User).filter(User.username == username).first()
if not user:
    print("❌ User not found.")
else:
    user.password_hash = hash_password(new_password)
    db.commit()
    print(f"✅ Password for '{username}' has been reset successfully.")
db.close()
