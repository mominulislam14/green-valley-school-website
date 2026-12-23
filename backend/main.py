import os
from fastapi import FastAPI
from sqlalchemy import text

from fastapi import Depends, FastAPI, HTTPException, status
from sqlalchemy import text
from sqlalchemy.orm import Session

from fastapi.middleware.cors import CORSMiddleware

import models
from auth import create_access_token, get_current_admin, verify_password
from database import Base, engine, get_db
from models import Admin, Notice, Admission, Message
from schemas import (
    AdminResponse,
    LoginRequest,
    NoticeCreate,
    NoticeResponse,
    NoticeUpdate,
    TokenResponse,
    AdmissionCreate,
    AdmissionResponse,
    AdmissionStatusUpdate,
    MessageCreate,
    MessageResponse
)

Base.metadata.create_all(bind=engine)

frontend_url = os.getenv("FRONTEND_URL")
allowed_origins = ["http://localhost:3000"]

if frontend_url:
    allowed_origins.extend(origin.strip() for origin in frontend_url.split(",") if origin.strip())

app = FastAPI(title="Green Valley School API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "Green Valley School backend is running"}


@app.get("/health")
def health():
    with engine.connect() as connection:
        connection.execute(text("SELECT 1"))
    return {"status": "ok", "database": "connected"}


@app.post("/auth/login", response_model=TokenResponse)
def login(data: LoginRequest, db: Session = Depends(get_db)):
    admin = db.query(Admin).filter(Admin.email == data.email).first()
    if admin is None or not verify_password(data.password, admin.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
        )
    token = create_access_token(admin.id)
    return {"access_token": token, "token_type": "bearer"}


@app.get("/auth/me", response_model=AdminResponse)
def me(current_admin: Admin = Depends(get_current_admin)):
    return current_admin


@app.get("/notices", response_model=list[NoticeResponse])
def list_notices(db: Session = Depends(get_db)):
    return (
        db.query(Notice)
        .filter(Notice.is_published.is_(True))
        .order_by(Notice.created_at.desc())
        .all()
    )


@app.post("/admin/notices", response_model=NoticeResponse)
def create_notice(
    data: NoticeCreate,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    notice = Notice(title=data.title, body=data.body, is_published=data.is_published)
    db.add(notice)
    db.commit()
    db.refresh(notice)
    return notice


@app.put("/admin/notices/{notice_id}", response_model=NoticeResponse)
def update_notice(
    notice_id: int,
    data: NoticeUpdate,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    notice = db.query(Notice).filter(Notice.id == notice_id).first()
    if notice is None:
        raise HTTPException(status_code=404, detail="Notice not found")
    notice.title = data.title
    notice.body = data.body
    notice.is_published = data.is_published
    db.commit()
    db.refresh(notice)
    return notice


@app.delete("/admin/notices/{notice_id}")
def delete_notice(
    notice_id: int,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    notice = db.query(Notice).filter(Notice.id == notice_id).first()
    if notice is None:
        raise HTTPException(status_code=404, detail="Notice not found")
    db.delete(notice)
    db.commit()
    return {"message": "Notice deleted"}


@app.post("/admissions", response_model=AdmissionResponse)
def create_admission(data: AdmissionCreate, db: Session = Depends(get_db)):
    admission = Admission(
        student_name=data.student_name,
        guardian_name=data.guardian_name,
        phone=data.phone,
        class_name=data.class_name,
        message=data.message,
    )
    db.add(admission)
    db.commit()
    db.refresh(admission)
    return admission


@app.get("/admin/admissions", response_model=list[AdmissionResponse])
def list_admissions(
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    return db.query(Admission).order_by(Admission.created_at.desc()).all()


@app.patch("/admin/admissions/{admission_id}/status", response_model=AdmissionResponse)
def update_admission_status(
    admission_id: int,
    data: AdmissionStatusUpdate,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    admission = db.query(Admission).filter(Admission.id == admission_id).first()
    if admission is None:
        raise HTTPException(status_code=404, detail="Admission not found")
    admission.status = data.status
    db.commit()
    db.refresh(admission)
    return admission


@app.post("/messages", response_model=MessageResponse)
def create_message(data: MessageCreate, db: Session = Depends(get_db)):
    message = Message(
        name=data.name,
        phone=data.phone,
        email=data.email,
        message=data.message,
    )
    db.add(message)
    db.commit()
    db.refresh(message)
    return message


@app.get("/admin/messages", response_model=list[MessageResponse])
def list_messages(
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    return db.query(Message).order_by(Message.created_at.desc()).all()


@app.patch("/admin/messages/{message_id}/read", response_model=MessageResponse)
def mark_message_read(
    message_id: int,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    message = db.query(Message).filter(Message.id == message_id).first()
    if message is None:
        raise HTTPException(status_code=404, detail="Message not found")
    message.is_read = True
    db.commit()
    db.refresh(message)
    return message


@app.get("/admin/notices", response_model=list[NoticeResponse])
def list_all_notices(
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    return db.query(Notice).order_by(Notice.created_at.desc()).all()

