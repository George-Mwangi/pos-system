from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from app.api.pos_sales import router as pos_sales_router
from app.api.payment_methods import router as payment_methods_router

# Routers
from app.api.auth_routes import router as auth_router
from app.api.users import router as users_router
from app.api.upload_routes import router as upload_router
from app.api.items import router as items_router  # ✅ single import for items

app = FastAPI(
    title="POS System API",
    description="Backend API for POS System",
    version="1.0.0",
)

# ✅ Serve static files (for uploaded images)
app.mount("/static", StaticFiles(directory="app/static"), name="static")

# ✅ Enable CORS (Frontend access)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Register routers
app.include_router(auth_router, prefix="/auth", tags=["Authentication"])
app.include_router(users_router, prefix="/users", tags=["Users"])
app.include_router(upload_router, tags=["Uploads"])
app.include_router(items_router, tags=["Items"])
app.include_router(pos_sales_router)
app.include_router(payment_methods_router)

# ✅ Root endpoint
@app.get("/")
async def root():
    return {"message": "POS System API is running"}
