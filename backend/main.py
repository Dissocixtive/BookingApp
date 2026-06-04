from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from datetime import datetime, timedelta

from models import *
from storage import *

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


@app.get("/")
async def root():
    return {"status": "ok"}


@app.post("/register")
async def register(user: RegisterRequest):

    if user.email in users:
        return {
            "success": False,
            "message": "Пользователь уже существует"
        }

    users[user.email] = user.dict()

    return {
        "success": True
    }


@app.post("/login")
async def login(user: LoginRequest):

    if user.email not in users:
        return {
            "success": False,
            "message": "Пользователь не найден"
        }

    if users[user.email]["password"] != user.password:
        return {
            "success": False,
            "message": "Неверный пароль"
        }

    return {
        "success": True,
        "email": user.email
    }


def generate_dates(start_date, end_date):

    start = datetime.strptime(
        start_date,
        "%Y-%m-%d"
    )

    end = datetime.strptime(
        end_date,
        "%Y-%m-%d"
    )

    dates = []

    while start <= end:

        dates.append(
            start.strftime(
                "%Y-%m-%d"
            )
        )

        start += timedelta(days=1)

    return dates


@app.get("/dates")
async def get_dates():

    booked_dates = []

    for booking in bookings:

        booked_dates.extend(
            generate_dates(
                booking["startDate"],
                booking["endDate"]
            )
        )

    return {
        "bookedDates": booked_dates
    }


@app.get("/my-bookings/{email}")
async def get_my_bookings(email: str):

    return [
        booking
        for booking in bookings
        if booking["email"] == email
    ]


@app.post("/book")
async def book(request: BookingRequest):

    global next_booking_id

    new_dates = generate_dates(
        request.startDate,
        request.endDate
    )

    occupied = []

    for booking in bookings:

        occupied.extend(
            generate_dates(
                booking["startDate"],
                booking["endDate"]
            )
        )

    for date in new_dates:

        if date in occupied:
            return {
                "success": False,
                "message": f"Дата {date} уже занята"
            }

    bookings.append({
        "id": next_booking_id,
        "email": request.email,
        "startDate": request.startDate,
        "endDate": request.endDate
    })

    next_booking_id += 1

    return {
        "success": True,
        "message": "Бронирование успешно"
    }


@app.delete("/booking/{booking_id}")
async def delete_booking(booking_id: int):

    global bookings

    bookings = [
        booking
        for booking in bookings
        if booking["id"] != booking_id
    ]

    return {
        "success": True
    }