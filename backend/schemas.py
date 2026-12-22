from pydantic import BaseModel
from datetime import datetime

from typing import Literal, Optional
from pydantic import BaseModel, Field


class LoginRequest(BaseModel):
    email: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class AdminResponse(BaseModel):
    id: int
    name: str
    email: str


class NoticeCreate(BaseModel):
    title: str
    body: str
    is_published: bool = True


class NoticeUpdate(BaseModel):
    title: str
    body: str
    is_published: bool


class NoticeResponse(BaseModel):
    id: int
    title: str
    body: str
    is_published: bool
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class AdmissionCreate(BaseModel):
    student_name: str = Field(min_length=2, max_length=100)
    guardian_name: str = Field(min_length=2, max_length=100)
    phone: str = Field(min_length=11, max_length=15)
    class_name: str = Field(min_length=1, max_length=50)
    message: Optional[str] = None


class AdmissionResponse(BaseModel):
    id: int
    student_name: str
    guardian_name: str
    phone: str
    class_name: str
    message: Optional[str]
    status: str
    created_at: datetime

    class Config:
        from_attributes = True


class AdmissionStatusUpdate(BaseModel):
    status: Literal["new", "seen", "admitted", "rejected"]



class MessageCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    phone: str = Field(min_length=11, max_length=15)
    email: Optional[str] = None
    message: str = Field(min_length=5, max_length=2000)


class MessageResponse(BaseModel):
    id: int
    name: str
    phone: str
    email: Optional[str]
    message: str
    is_read: bool
    created_at: datetime

    class Config:
        from_attributes = True