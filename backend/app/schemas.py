"""Request bodies + validation rules (Pydantic). FastAPI returns 422 with details when a rule fails."""
import re
from datetime import date
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator

PHONE_RE = re.compile(r"^\+?[0-9][0-9 \-]{6,18}[0-9]$")
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


class RouteChoice(BaseModel):
    route_code: str = Field(min_length=1, max_length=120)
    trip_type: Literal["drop", "return"] = "return"
    quantity: int = Field(default=1, ge=1, le=10)


class QuoteRequest(BaseModel):
    vehicle_type: str = Field(min_length=1, max_length=40, examples=["innova"])
    package_code: str | None = Field(default=None, max_length=120, examples=["classic-leh-nubra-pangong"])
    routes: list[RouteChoice] = Field(default_factory=list, max_length=20)
    adults: int = Field(default=1, ge=1, le=50)
    children: int = Field(default=0, ge=0, le=50)
    vehicles_count: int | None = Field(default=None, ge=1, le=20)

    @model_validator(mode="after")
    def need_something_to_price(self):
        if not self.package_code and not self.routes:
            raise ValueError("Choose a package or at least one route")
        return self


class InquiryCreate(BaseModel):
    model_config = ConfigDict(validate_default=True)  # run validators on missing fields too (vehicle_type rule)

    # customer
    full_name: str = Field(min_length=2, max_length=120)
    phone: str = Field(min_length=7, max_length=20, examples=["+91 98765 43210"])
    email: str | None = Field(default=None, max_length=200)
    # trip
    travel_date: date
    adults: int = Field(ge=1, le=50)
    children: int = Field(default=0, ge=0, le=50)
    package_code: str | None = Field(default=None, max_length=120)
    routes: list[RouteChoice] = Field(default_factory=list, max_length=20)
    vehicle_type: str | None = Field(default=None, max_length=40)
    vehicles_count: int | None = Field(default=None, ge=1, le=20)
    pickup_location: str | None = Field(default=None, max_length=200)
    hotel_preference: str | None = Field(default=None, max_length=100)
    message: str | None = Field(default=None, max_length=2000)
    source_page: str | None = Field(default=None, max_length=200)
    website: str | None = Field(default=None, description="Honeypot - leave empty. Bots fill it.")

    @field_validator("full_name", "pickup_location", "hotel_preference", "message", "email", mode="before")
    @classmethod
    def strip(cls, v):
        return v.strip() or None if isinstance(v, str) else v

    @field_validator("phone")
    @classmethod
    def valid_phone(cls, v: str) -> str:
        v = v.strip()
        if not PHONE_RE.match(v):
            raise ValueError("Enter a valid phone number (digits, spaces, dashes, optional +)")
        return v

    @field_validator("email")
    @classmethod
    def valid_email(cls, v):
        if v and not EMAIL_RE.match(v):
            raise ValueError("Enter a valid email address")
        return v

    @field_validator("travel_date")
    @classmethod
    def not_in_past(cls, v: date) -> date:
        if v < date.today():
            raise ValueError("Travel date cannot be in the past")
        return v

    @field_validator("vehicle_type")
    @classmethod
    def vehicle_needed_for_price(cls, v, info):
        if (info.data.get("package_code") or info.data.get("routes")) and not v:
            raise ValueError("Choose a vehicle type so we can calculate the price")
        return v


# ------------------------------------------------------------------ admin panel
class InquiryStatusUpdate(BaseModel):
    status: Literal["new", "accepted", "rejected", "contacted", "quoted", "confirmed", "cancelled"]
    admin_note: str | None = Field(default=None, max_length=2000)
    notify_customer: bool = True


class RateIn(BaseModel):
    drop: int | None = Field(default=None, ge=1)
    return_: int | None = Field(default=None, ge=1, alias="return")
    model_config = ConfigDict(populate_by_name=True)


class RouteIn(BaseModel):
    name: str = Field(min_length=2, max_length=300)
    category_code: str
    duration_days: int = Field(default=1, ge=1, le=30)
    adjustment: Literal["add", "deduct"] | None = None
    is_active: bool = True
    rates: dict[str, RateIn] = Field(default_factory=dict, description="{vehicle_code: {drop, return}}")


class ItineraryDayIn(BaseModel):
    day: int = Field(ge=1, le=60)
    title: str = Field(min_length=1, max_length=200)
    activities: list[str] = Field(default_factory=list)
    overnight_at: str | None = Field(default=None, max_length=100)


class TransportLineIn(BaseModel):
    route_code: str
    trip_type: Literal["drop", "return"] = "return"
    day: int | None = Field(default=None, ge=1, le=60)
    quantity: int = Field(default=1, ge=1, le=20)
    sign: Literal[1, -1] = 1
    note: str | None = Field(default=None, max_length=300)


class PackageIn(BaseModel):
    name: str = Field(min_length=2, max_length=200)
    nights: int = Field(ge=0, le=60)
    days: int = Field(ge=1, le=60)
    tagline: str | None = Field(default=None, max_length=200)
    start_point: str = Field(default="Leh", min_length=1, max_length=100)
    end_point: str = Field(default="Leh", min_length=1, max_length=100)
    highlights: list[str] = Field(default_factory=list)
    notes: list[str] = Field(default_factory=list)
    images: list[str] = Field(default_factory=list, max_length=12)
    is_active: bool = True
    itinerary: list[ItineraryDayIn] = Field(default_factory=list)
    transport: list[TransportLineIn] = Field(default_factory=list)


class VehicleIn(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    seats: int = Field(ge=1, le=60)
