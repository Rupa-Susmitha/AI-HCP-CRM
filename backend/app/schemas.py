from datetime import date
from pydantic import BaseModel


class InteractionCreate(BaseModel):
    hcp_name: str
    hospital: str
    interaction_type: str
    visit_date: date
    notes: str

    # New Fields
    time: str | None = None
    attendees: str | None = None
    materials: str | None = None
    samples: str | None = None
    sentiment: str | None = None
    outcomes: str | None = None
    followup: str | None = None


class InteractionResponse(InteractionCreate):
    id: int

    # AI Fields
    summary: str | None = None
    follow_up: str | None = None

    class Config:
        from_attributes = True


class ChatRequest(BaseModel):
    message: str


class ChatResponse(BaseModel):
    response: str