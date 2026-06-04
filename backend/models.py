from pydantic import BaseModel


class LoginRequest(BaseModel):
    email: str
    password: str


class RegisterRequest(BaseModel):
    email: str
    name: str
    surname: str
    patronymic: str
    password: str


class BookingRequest(BaseModel):
    email: str
    startDate: str
    endDate: str